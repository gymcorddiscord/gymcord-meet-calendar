// Reads the public Gymcord Google Calendar feed and writes events.json, which the page loads.
// Runs on a schedule in GitHub Actions, so visitors' browsers never contact Google.
// Usage: node scripts/update-events.mjs [local-feed.ics]
import { readFile, writeFile } from "node:fs/promises";

const FEED = "https://calendar.google.com/calendar/ical/gymcorddiscord%40gmail.com/public/basic.ics";
const OUT = new URL("../events.json", import.meta.url);

// The 2027 NCAA schedule was imported on 2026-12-05 with Eastern times read as Central European
// times, so those meets sit 5 or 6 hours early. Only events untouched since that import are
// corrected: once an event is edited in Google Calendar, its time there is used as is.
const IMPORT_2027 = /^20261205T07/;
const IMPORTED_AS = "Europe/Paris";
const MEANT_AS = "America/New_York";

const DAY = 86400000;

function wallClock(ms, timeZone) {
  const p = {};
  for (const { type, value } of new Intl.DateTimeFormat("en-US", {
    timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  }).formatToParts(ms)) p[type] = value;
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
}

function zonedToUtc(wall, timeZone) {
  let guess = wall - (wallClock(wall, timeZone) - wall);
  return guess - (wallClock(guess, timeZone) - wall);
}

const unescape = (s) => s.replace(/\\([nN,;\\])/g, (_, c) => (c === "n" || c === "N" ? "\n" : c));

function clean(s) {
  return unescape(s || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseTime({ params, value }) {
  const [, y, mo, d, h, mi, s, z] = value.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)(Z)?)?$/);
  if (h === undefined) return { allDay: true, ms: Date.UTC(y, mo - 1, d) };
  const wall = Date.UTC(y, mo - 1, d, h, mi, s);
  return { allDay: false, ms: z || !params.TZID ? wall : zonedToUtc(wall, params.TZID) };
}

function parseFeed(text) {
  const events = [];
  let cur = null;
  let nested = 0; // reminders (VALARM) have their own DESCRIPTION
  for (const line of text.replace(/\r\n?/g, "\n").replace(/\n[ \t]/g, "").split("\n")) {
    if (line === "BEGIN:VEVENT") { cur = { EXDATE: [] }; nested = 0; continue; }
    if (!cur) continue;
    if (line === "END:VEVENT") { events.push(cur); cur = null; continue; }
    if (line.startsWith("BEGIN:")) { nested++; continue; }
    if (line.startsWith("END:")) { nested--; continue; }
    if (nested) continue;
    const m = line.match(/^([A-Z-]+)((?:;[^=]+=(?:"[^"]*"|[^;:]*))*):(.*)$/);
    if (!m) continue;
    const params = Object.fromEntries(m[2].split(";").slice(1).map((p) => p.replace(/"/g, "").split("=")));
    const entry = { params, value: m[3] };
    if (m[1] === "EXDATE") m[3].split(",").forEach((value) => cur.EXDATE.push({ params, value }));
    else cur[m[1]] = entry;
  }
  return events;
}

// Repeating events: daily and weekly rules, which is all the calendar has used so far.
function startsOf(ev, start, overridden) {
  if (!ev.RRULE) return [start.ms];
  const rule = Object.fromEntries(ev.RRULE.value.split(";").map((p) => p.split("=")));
  const step = { DAILY: DAY, WEEKLY: 7 * DAY }[rule.FREQ];
  if (!step || rule.BYDAY?.includes(",")) {
    console.warn(`Unsupported repeat rule, first date only: ${ev.SUMMARY?.value} (${ev.RRULE.value})`);
    return [start.ms];
  }
  const skip = new Set([...ev.EXDATE.map((x) => parseTime(x).ms), ...overridden]);
  const untilTime = rule.UNTIL ? parseTime({ params: {}, value: rule.UNTIL }) : null;
  const until = untilTime ? untilTime.ms + (untilTime.allDay ? DAY - 1 : 0) : start.ms + 730 * DAY;
  const count = Number(rule.COUNT || 1000);
  const zone = !start.allDay && ev.DTSTART.params.TZID;
  const base = zone ? wallClock(start.ms, zone) : start.ms;
  const out = [];
  for (let i = 0; i < count; i++) {
    const wall = base + i * step * Number(rule.INTERVAL || 1);
    const ms = zone ? zonedToUtc(wall, zone) : wall;
    if (ms > until) break;
    if (!skip.has(ms)) out.push(ms);
  }
  return out;
}

function toEvents(raw) {
  const overrides = {};
  for (const ev of raw) {
    if (ev["RECURRENCE-ID"]) (overrides[ev.UID.value] ||= []).push(parseTime(ev["RECURRENCE-ID"]).ms);
  }
  const out = [];
  for (const ev of raw) {
    if (!ev.DTSTART || ev.STATUS?.value === "CANCELLED") continue;
    const start = parseTime(ev.DTSTART);
    const end = ev.DTEND ? parseTime(ev.DTEND) : { ms: start.ms + (start.allDay ? DAY : 0) };
    const length = end.ms - start.ms;
    const uid = ev.UID?.value || "";
    const imported2027 = uid.startsWith("CSVConvert") && IMPORT_2027.test(ev.CREATED?.value || "");
    const untouched = imported2027 && IMPORT_2027.test(ev["LAST-MODIFIED"]?.value || "");
    const starts = startsOf(ev, start, ev["RECURRENCE-ID"] ? [] : overrides[uid] || []);
    for (let ms of starts) {
      if (untouched && !start.allDay) ms = zonedToUtc(wallClock(ms, IMPORTED_AS), MEANT_AS);
      const iso = (t) => new Date(t).toISOString().slice(0, start.allDay ? 10 : 16) + (start.allDay ? "" : "Z");
      out.push({
        uid: starts.length > 1 || ev["RECURRENCE-ID"] ? `${uid}-${iso(ms)}` : uid,
        summary: clean(ev.SUMMARY?.value) || "(untitled)",
        ...(clean(ev.LOCATION?.value) && { location: clean(ev.LOCATION.value) }),
        ...(clean(ev.DESCRIPTION?.value) && { description: clean(ev.DESCRIPTION.value) }),
        ...(imported2027 && { ncaa: true }),
        start: iso(ms),
        end: iso(ms + length)
      });
    }
  }
  return out.sort((a, b) => (a.start + a.uid < b.start + b.uid ? -1 : 1));
}

async function loadFeed() {
  if (process.argv[2]) return readFile(process.argv[2], "utf8");
  const res = await fetch(FEED);
  if (!res.ok) throw new Error(`Google Calendar feed returned ${res.status}`);
  return res.text();
}

const events = toEvents(parseFeed(await loadFeed()));
const previous = JSON.parse(await readFile(OUT, "utf8").catch(() => '{"events":[]}')).events.length;
if (!events.length || events.length < previous / 2) {
  throw new Error(`Feed has ${events.length} events, was ${previous}. Keeping the old file.`);
}
await writeFile(OUT, '{"events":[\n' + events.map((e) => JSON.stringify(e)).join(",\n") + "\n]}\n");
console.log(`Wrote ${events.length} events (was ${previous}).`);
