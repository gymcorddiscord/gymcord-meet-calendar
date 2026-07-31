(function () {
  "use strict";

  var LOADING_PHRASES = [
    "Warming up", "Throwing timers", "Podium training", "Chalking up", "Saluting the judges",
    "Sticking the landing", "Spotting the vault", "Taping up the grips", "Rosin on the bars", "Checking the springboard"
  ];
  function randomLoadingPhrase(exclude) {
    var pool = exclude ? LOADING_PHRASES.filter(function (p) { return p !== exclude; }) : LOADING_PHRASES;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  (function () {
    var mainText = document.getElementById("agendaLoadingText");
    var pillText = document.getElementById("loadingPillText");
    if (mainText) {
      var chosen = randomLoadingPhrase();
      mainText.textContent = chosen + "…";
      if (pillText) pillText.textContent = randomLoadingPhrase(chosen) + "…";
    }
  })();

  /* Icon paths from Simple Icons (CC0), used unmodified: https://simpleicons.org */
  var ICON_GOOGLE_CAL = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z"/></svg>';
  var ICON_APPLE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';

  /* Pulls colors from our own page's CSS variables (which shadow DOM inherits), so the widget stays in sync with the theme toggle automatically. */
  var ATCB_THEME_VARS =
    "--font: 'M PLUS 1p', Arial, Helvetica, sans-serif;" +
    "--accent-color: var(--accent);" +
    "--btn-background: var(--surface-2); --btn-hover-background: var(--surface); --btn-border: var(--border); --btn-hover-border: var(--accent);" +
    "--btn-text: var(--text); --btn-hover-text: var(--accent); --btn-shadow: transparent; --btn-font-weight: 700;" +
    "--btn-padding-x: 13px; --btn-padding-y: 7px;" +
    "--list-background: var(--surface); --list-hover-background: var(--surface-2); --list-border: var(--border);" +
    "--list-text: var(--text); --list-hover-text: var(--accent); --list-font-weight: 600; --list-padding: .7em;" +
    "--list-close-background: var(--surface-2); --list-close-text: var(--text-muted); --list-close-text-hover: var(--text);" +
    "--modal-background: var(--bg-elevated); --modal-text: var(--text); --modal-btn-bar: var(--border);" +
    "--modal-btn-background: var(--surface-2); --modal-btn-secondary-background: var(--surface-2); --modal-btn-hover-background: var(--surface);" +
    "--modal-btn-border: var(--border); --modal-btn-text: var(--text); --modal-btn-secondary-text: var(--text-muted); --modal-btn-hover-text: var(--accent);" +
    "--overlay-background: rgba(0,0,0,0.55);";

  function setBtnContent(el, icon, text) {
    el.innerHTML = "";
    if (icon) {
      var i = document.createElement("span");
      i.className = "btn-icon";
      i.innerHTML = icon;
      el.appendChild(i);
    }
    var t = document.createElement("span");
    t.textContent = text;
    el.appendChild(t);
  }

  var PUBLIC_ICS_URL = "https://calendar.google.com/calendar/ical/gymcorddiscord%40gmail.com/public/basic.ics";
  var CORS_PROXY = "https://api.allorigins.win/raw?url=" + encodeURIComponent(PUBLIC_ICS_URL);
  var FETCH_TIMEOUT_MS = 9000;

  /* ================= Theme toggle ================= */
  (function () {
    var KEY = "gymcordCalendarTheme";
    var root = document.documentElement;
    var toggle = document.getElementById("themeToggle");

    function apply(theme) {
      root.setAttribute("data-theme", theme);
      toggle.textContent = theme === "light" ? "☀️" : "🌙";
      try { window.localStorage.setItem(KEY, theme); } catch (e) {}
    }

    var stored = null;
    try { stored = window.localStorage.getItem(KEY); } catch (e) {}
    if (!stored) {
      stored = (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) ? "light" : "dark";
    }
    apply(stored === "light" ? "light" : "dark");

    toggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme");
      apply(current === "dark" ? "light" : "dark");
    });
  })();

  /* ================= Toast ================= */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }

  /* ================= Continent classification ================= */
  var COUNTRY_CONTINENT = {
    "Egypt": "Africa", "Senegal": "Africa", "Cameroon": "Africa", "Morocco": "Africa", "South Africa": "Africa",
    "Algeria": "Africa", "Tunisia": "Africa", "Nigeria": "Africa", "Kenya": "Africa", "Ghana": "Africa", "Ethiopia": "Africa",
    "Ivory Coast": "Africa", "Zimbabwe": "Africa", "Uganda": "Africa",

    "Japan": "Asia", "China": "Asia", "South Korea": "Asia", "North Korea": "Asia", "Uzbekistan": "Asia", "Kazakhstan": "Asia",
    "India": "Asia", "Azerbaijan": "Asia", "Turkey": "Asia", "Thailand": "Asia", "Vietnam": "Asia", "Philippines": "Asia",
    "Indonesia": "Asia", "Malaysia": "Asia", "Singapore": "Asia", "Mongolia": "Asia", "Taiwan": "Asia", "Hong Kong": "Asia",
    "Israel": "Asia", "United Arab Emirates": "Asia", "Qatar": "Asia", "Saudi Arabia": "Asia", "Kyrgyzstan": "Asia",
    "Tajikistan": "Asia", "Turkmenistan": "Asia", "Sri Lanka": "Asia",

    "Denmark": "Europe", "Czechia": "Europe", "Czech Republic": "Europe", "Switzerland": "Europe", "France": "Europe",
    "Germany": "Europe", "Poland": "Europe", "Netherlands": "Europe", "England": "Europe", "United Kingdom": "Europe", "UK": "Europe",
    "Scotland": "Europe", "Wales": "Europe", "Northern Ireland": "Europe", "Hungary": "Europe", "Latvia": "Europe", "Lithuania": "Europe",
    "Estonia": "Europe", "Norway": "Europe", "Italy": "Europe", "Croatia": "Europe", "Russia": "Europe", "Belgium": "Europe",
    "Spain": "Europe", "Portugal": "Europe", "Austria": "Europe", "Sweden": "Europe", "Finland": "Europe", "Iceland": "Europe",
    "Ireland": "Europe", "Greece": "Europe", "Romania": "Europe", "Bulgaria": "Europe", "Slovakia": "Europe", "Slovenia": "Europe",
    "Serbia": "Europe", "Ukraine": "Europe", "Belarus": "Europe", "Moldova": "Europe", "Luxembourg": "Europe", "Malta": "Europe",
    "Cyprus": "Europe", "Bosnia and Herzegovina": "Europe", "North Macedonia": "Europe", "Montenegro": "Europe", "Albania": "Europe",
    "Georgia": "Europe", "Armenia": "Europe", "Monaco": "Europe",

    "United States": "North America", "USA": "North America", "Canada": "North America", "Mexico": "North America",
    "Panama": "North America", "Costa Rica": "North America", "Dominican Republic": "North America", "Cuba": "North America",
    "Jamaica": "North America", "Puerto Rico": "North America", "Guatemala": "North America", "Honduras": "North America",
    "El Salvador": "North America", "Bahamas": "North America", "Bermuda": "North America", "Trinidad and Tobago": "North America",
    "Nicaragua": "North America", "Belize": "North America",

    "Brazil": "South America", "Argentina": "South America", "Peru": "South America", "Chile": "South America",
    "Colombia": "South America", "Venezuela": "South America", "Ecuador": "South America", "Bolivia": "South America",
    "Uruguay": "South America", "Paraguay": "South America",

    "Australia": "Oceania", "New Zealand": "Oceania", "Fiji": "Oceania", "Papua New Guinea": "Oceania"
  };

  var IOC_CODE_CONTINENT = {
    TUR: "Asia", AZE: "Asia", CZE: "Europe", GER: "Europe", SLO: "Europe", PER: "South America", FRA: "Europe",
    NED: "Europe", HUN: "Europe", SEN: "Africa", BUL: "Europe", CMR: "Africa", BEL: "Europe", CRO: "Europe", SUI: "Europe",
    ITA: "Europe", ESP: "Europe", POR: "Europe", GBR: "Europe", USA: "North America", CAN: "North America", MEX: "North America",
    BRA: "South America", ARG: "South America", JPN: "Asia", CHN: "Asia", KOR: "Asia", PRK: "Asia", UZB: "Asia", KAZ: "Asia",
    IND: "Asia", THA: "Asia", VIE: "Asia", PHI: "Asia", INA: "Asia", MAS: "Asia", SGP: "Asia", MGL: "Asia", TPE: "Asia",
    ISR: "Asia", UAE: "Asia", QAT: "Asia", KSA: "Asia", RUS: "Europe", POL: "Europe", NOR: "Europe", DEN: "Europe",
    SWE: "Europe", FIN: "Europe", ISL: "Europe", IRL: "Europe", GRE: "Europe", ROU: "Europe", SVK: "Europe", SRB: "Europe",
    UKR: "Europe", BLR: "Europe", LUX: "Europe", GEO: "Europe", ARM: "Europe", LAT: "Europe", LTU: "Europe", EST: "Europe",
    AUT: "Europe", AUS: "Oceania", NZL: "Oceania", EGY: "Africa", RSA: "Africa", MAR: "Africa", ALG: "Africa", NGR: "Africa",
    KEN: "Africa", GHA: "Africa", ETH: "Africa", DOM: "North America", CRC: "North America", PAN: "North America",
    CUB: "North America", JAM: "North America", PUR: "North America", GUA: "North America", HON: "North America",
    ESA: "North America", BAH: "North America", TRI: "North America", CHI: "South America", COL: "South America",
    VEN: "South America", ECU: "South America", BOL: "South America", URU: "South America", PAR: "South America"
  };

  var CITY_FALLBACK = {
    "crossville": "North America", "dakar": "Africa", "rotterdam": "Europe", "antalya": "Asia", "jesolo": "Europe",
    "las vegas": "North America", "houston": "North America", "louisville": "North America", "montreal": "North America",
    "rochester": "North America", "seattle": "North America", "osijek": "Europe", "tokyo": "Asia",
    "combs la ville": "Europe", "combs-la-ville": "Europe"
  };

  var US_STATES = {};
  [
    "ALABAMA", "AL", "ALASKA", "AK", "ARIZONA", "AZ", "ARKANSAS", "AR", "CALIFORNIA", "CA", "COLORADO", "CO",
    "CONNECTICUT", "CT", "DELAWARE", "DE", "FLORIDA", "FL", "GEORGIA", "GA", "HAWAII", "HI", "IDAHO", "ID",
    "ILLINOIS", "IL", "INDIANA", "IN", "IOWA", "IA", "KANSAS", "KS", "KENTUCKY", "KY", "LOUISIANA", "LA",
    "MAINE", "ME", "MARYLAND", "MD", "MASSACHUSETTS", "MA", "MICHIGAN", "MI", "MINNESOTA", "MN", "MISSISSIPPI", "MS",
    "MISSOURI", "MO", "MONTANA", "MT", "NEBRASKA", "NE", "NEVADA", "NV", "NEW HAMPSHIRE", "NH", "NEW JERSEY", "NJ",
    "NEW MEXICO", "NM", "NEW YORK", "NY", "NORTH CAROLINA", "NC", "NORTH DAKOTA", "ND", "OHIO", "OH", "OKLAHOMA", "OK",
    "OREGON", "OR", "PENNSYLVANIA", "PA", "RHODE ISLAND", "RI", "SOUTH CAROLINA", "SC", "SOUTH DAKOTA", "SD",
    "TENNESSEE", "TN", "TEXAS", "TX", "UTAH", "UT", "VERMONT", "VT", "VIRGINIA", "VA", "WASHINGTON", "WA",
    "WEST VIRGINIA", "WV", "WISCONSIN", "WI", "WYOMING", "WY", "DISTRICT OF COLUMBIA", "DC"
  ].forEach(function (s) { US_STATES[s] = true; });

  function getContinent(rawLocation, summary) {
    var loc = (rawLocation || "").trim();
    var locationUsable = loc && !/^tbd$/i.test(loc) && !/^online$/i.test(loc);

    if (locationUsable) {
      var codeMatch = loc.match(/\(([A-Z]{3})\)\s*$/);
      if (codeMatch && IOC_CODE_CONTINENT[codeMatch[1]]) return IOC_CODE_CONTINENT[codeMatch[1]];

      if (COUNTRY_CONTINENT[loc]) return COUNTRY_CONTINENT[loc];

      var parts = loc.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      if (parts.length > 1) {
        var last = parts[parts.length - 1];
        if (COUNTRY_CONTINENT[last]) return COUNTRY_CONTINENT[last];
        if (US_STATES[last.toUpperCase()]) return "North America";
      }

      var first = parts[0] || loc;
      if (CITY_FALLBACK[first.toLowerCase()]) return CITY_FALLBACK[first.toLowerCase()];
      if (CITY_FALLBACK[loc.toLowerCase()]) return CITY_FALLBACK[loc.toLowerCase()];
    }

    // No usable location on the event itself — fall back to reading the title.
    if (summary) {
      // "Team A @ Team B" is the standard NCAA dual-meet naming convention; those are all US campuses.
      if (/ @ /.test(summary)) return "North America";
      var s = summary.toLowerCase();
      for (var city in CITY_FALLBACK) {
        if (s.indexOf(city) !== -1) return CITY_FALLBACK[city];
      }
    }
    return null;
  }

  var CONTINENTS = ["Africa", "Asia", "Europe", "North America", "South America", "Oceania", "Unspecified"];

  /* ================= ICS parsing ================= */
  function unfoldICS(text) {
    var rawLines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    var lines = [];
    for (var i = 0; i < rawLines.length; i++) {
      var line = rawLines[i];
      if ((line.charAt(0) === " " || line.charAt(0) === "\t") && lines.length) {
        lines[lines.length - 1] += line.slice(1);
      } else if (line.length) {
        lines.push(line);
      }
    }
    return lines;
  }

  function unescapeICSText(s) {
    return s.replace(/\\n/gi, "\n").replace(/\\,/g, ",").replace(/\\;/g, ";").replace(/\\\\/g, "\\");
  }

  function cleanText(s) {
    if (!s) return "";
    return s
      .replace(/ /g, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function escapeICS(s) {
    return String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  }

  function parseICSDateValue(params, value) {
    value = value.trim();
    var isDateOnly = params.VALUE === "DATE" || /^\d{8}$/.test(value);
    if (isDateOnly) {
      var y = +value.slice(0, 4), m = +value.slice(4, 6), d = +value.slice(6, 8);
      return { allDay: true, date: new Date(Date.UTC(y, m - 1, d)), raw: value.slice(0, 8) };
    }
    var m2 = value.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/);
    if (!m2) return { allDay: false, date: new Date(value), raw: value };
    var yy = +m2[1], mo = +m2[2], dd = +m2[3], hh = +m2[4], mi = +m2[5], se = +m2[6];
    var d2 = new Date(Date.UTC(yy, mo - 1, dd, hh, mi, se));
    return { allDay: false, date: d2, raw: toICSDate(d2, false) };
  }

  function parseICS(text) {
    var lines = unfoldICS(text);
    var events = [];
    var cur = null;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (line === "BEGIN:VEVENT") { cur = {}; continue; }
      if (line === "END:VEVENT") { if (cur) events.push(cur); cur = null; continue; }
      if (!cur) continue;
      var colonIdx = line.indexOf(":");
      if (colonIdx === -1) continue;
      var left = line.slice(0, colonIdx);
      var value = line.slice(colonIdx + 1);
      var segs = left.split(";");
      var name = segs[0];
      var params = {};
      for (var j = 1; j < segs.length; j++) {
        var eq = segs[j].indexOf("=");
        if (eq !== -1) params[segs[j].slice(0, eq)] = segs[j].slice(eq + 1);
      }
      if (name === "UID") cur.uid = value;
      else if (name === "SUMMARY") cur.summary = cleanText(unescapeICSText(value));
      else if (name === "LOCATION") cur.location = cleanText(unescapeICSText(value));
      else if (name === "DESCRIPTION") cur.description = cleanText(unescapeICSText(value));
      else if (name === "DTSTART") cur._start = parseICSDateValue(params, value);
      else if (name === "DTEND") cur._end = parseICSDateValue(params, value);
    }
    return events.filter(function (e) { return e._start; }).map(function (e) {
      return {
        uid: e.uid || "",
        summary: e.summary || "(untitled)",
        location: e.location || "",
        description: e.description || "",
        allDay: e._start.allDay,
        startDate: e._start.date,
        endDate: e._end ? e._end.date : e._start.date,
        icsStartRaw: e._start.raw,
        icsEndRaw: e._end ? e._end.raw : e._start.raw
      };
    });
  }

  function toICSDate(date, allDay) {
    var y = date.getUTCFullYear();
    var mo = String(date.getUTCMonth() + 1).padStart(2, "0");
    var d = String(date.getUTCDate()).padStart(2, "0");
    if (allDay) return "" + y + mo + d;
    var h = String(date.getUTCHours()).padStart(2, "0");
    var mi = String(date.getUTCMinutes()).padStart(2, "0");
    var s = String(date.getUTCSeconds()).padStart(2, "0");
    return "" + y + mo + d + "T" + h + mi + s + "Z";
  }

  function addContinent(ev) {
    ev.continent = getContinent(ev.location, ev.summary) || "Unspecified";
    return ev;
  }

  function normalizeSnapshotEvent(e) {
    var startDate = new Date(e.start);
    var endDate = new Date(e.end);
    return addContinent({
      uid: e.uid, summary: e.summary, location: e.location, description: e.description,
      allDay: e.allDay, startDate: startDate, endDate: endDate,
      icsStartRaw: toICSDate(startDate, e.allDay), icsEndRaw: toICSDate(endDate, e.allDay)
    });
  }

  /* ================= ICS generation (for downloads) ================= */
  function foldLine(line) {
    if (line.length <= 74) return line;
    var result = "", idx = 0, first = true;
    while (idx < line.length) {
      var chunkLen = first ? 74 : 73;
      result += (first ? "" : "\r\n ") + line.slice(idx, idx + chunkLen);
      idx += chunkLen;
      first = false;
    }
    return result;
  }

  function eventUidFor(ev) {
    var base = ev.uid || (ev.summary + ev.icsStartRaw).replace(/[^a-zA-Z0-9]+/g, "");
    return base + "@gymcord-meet-calendar";
  }

  function eventToVEVENT(ev, dtstamp) {
    var lines = [
      "BEGIN:VEVENT",
      "UID:" + eventUidFor(ev),
      "DTSTAMP:" + dtstamp,
      ev.allDay ? "DTSTART;VALUE=DATE:" + ev.icsStartRaw : "DTSTART:" + ev.icsStartRaw,
      ev.allDay ? "DTEND;VALUE=DATE:" + ev.icsEndRaw : "DTEND:" + ev.icsEndRaw,
      "SUMMARY:" + escapeICS(ev.summary)
    ];
    if (ev.location) lines.push("LOCATION:" + escapeICS(ev.location));
    if (ev.description) lines.push("DESCRIPTION:" + escapeICS(ev.description));
    lines.push("END:VEVENT");
    return lines.map(foldLine).join("\r\n");
  }

  function buildICS(events) {
    var dtstamp = toICSDate(new Date(), false);
    var body = events.map(function (ev) { return eventToVEVENT(ev, dtstamp); }).join("\r\n");
    return "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Gymcord//Meet Calendar//EN\r\nCALSCALE:GREGORIAN\r\n" + body + "\r\nEND:VCALENDAR";
  }

  function downloadICS(content, filename) {
    var blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60) || "event";
  }

  /* ================= Google add-to-calendar link ================= */
  function googleSubscribeLink() {
    return "https://calendar.google.com/calendar/render?cid=" + encodeURIComponent(PUBLIC_ICS_URL);
  }

  function appleSubscribeLink() {
    return "webcal://" + PUBLIC_ICS_URL.replace(/^https?:\/\//, "");
  }

  /* ================= Data loading ================= */
  function setStatus(cls, text) {
    console.log("[gymcord-calendar] " + cls + ": " + text);
  }

  function snapshotEvents() {
    var snap = (window.GYMCORD_SNAPSHOT && window.GYMCORD_SNAPSHOT.events) || [];
    return snap.map(normalizeSnapshotEvent);
  }

  function fetchLiveEvents() {
    var controller = ("AbortController" in window) ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;

    return fetch(CORS_PROXY, { signal: controller ? controller.signal : undefined, cache: "no-store" })
      .then(function (res) {
        if (timer) clearTimeout(timer);
        if (!res.ok) throw new Error("bad status " + res.status);
        return res.text();
      })
      .then(function (text) {
        if (text.indexOf("BEGIN:VCALENDAR") === -1) throw new Error("unexpected response body");
        return parseICS(text).map(addContinent);
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
  }

  /* ================= Formatting ================= */
  function startOfTodayUTC() {
    var n = new Date();
    return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
  }

  function fmtAllDayDate(d) {
    return d.toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short", month: "long", day: "numeric", year: "numeric" });
  }

  function fmtAllDayRange(start, endExclusive) {
    var inclusiveEnd = new Date(endExclusive.getTime() - 86400000);
    var sameDay = start.getUTCFullYear() === inclusiveEnd.getUTCFullYear() &&
      start.getUTCMonth() === inclusiveEnd.getUTCMonth() &&
      start.getUTCDate() === inclusiveEnd.getUTCDate();
    if (sameDay || inclusiveEnd < start) return fmtAllDayDate(start);
    var startStr = start.toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric" });
    var endStr = inclusiveEnd.toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });
    return startStr + " \u2013 " + endStr;
  }

  function fmtTimedRange(start, end) {
    var dateStr = start.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    var startTime = start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" });
    var endTime = end.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    return dateStr + " \u00b7 " + startTime + " \u2013 " + endTime;
  }

  function dateBadge(ev) {
    var d = ev.startDate;
    if (ev.allDay) {
      return {
        dow: d.toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short" }),
        dom: d.toLocaleDateString("en-US", { timeZone: "UTC", day: "numeric" })
      };
    }
    return {
      dow: d.toLocaleDateString("en-US", { weekday: "short" }),
      dom: d.toLocaleDateString("en-US", { day: "numeric" })
    };
  }

  function monthKey(ev) {
    var d = ev.startDate;
    return ev.allDay
      ? d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0")
      : d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }

  function monthLabel(ev) {
    var d = ev.startDate;
    return ev.allDay
      ? d.toLocaleDateString("en-US", { timeZone: "UTC", month: "long", year: "numeric" })
      : d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }

  /* ================= State + rendering ================= */
  var PAGE_SIZE = 10;
  var ALL_EVENTS = [];
  var searchTerm = "";
  var activeContinents = null; // null = all
  var visibleCount = PAGE_SIZE;

  var agendaContainer = document.getElementById("agendaContainer");
  var searchInput = document.getElementById("searchInput");
  var continentChips = document.getElementById("continentChips");

  function presentContinents() {
    var set = {};
    ALL_EVENTS.forEach(function (e) { set[e.continent] = (set[e.continent] || 0) + 1; });
    return CONTINENTS.filter(function (c) { return set[c]; }).map(function (c) { return { name: c, count: set[c] }; });
  }

  function buildChips() {
    continentChips.innerHTML = "";
    var allChip = document.createElement("button");
    allChip.type = "button";
    allChip.className = "chip" + (activeContinents === null ? " active" : "");
    allChip.textContent = "All regions";
    allChip.addEventListener("click", function () {
      activeContinents = null;
      visibleCount = PAGE_SIZE;
      buildChips();
      renderAgenda();
    });
    continentChips.appendChild(allChip);

    presentContinents().forEach(function (c) {
      var chip = document.createElement("button");
      chip.type = "button";
      var isActive = activeContinents !== null && activeContinents.has(c.name);
      chip.className = "chip" + (isActive ? " active" : "");
      chip.textContent = c.name + " (" + c.count + ")";
      chip.addEventListener("click", function () {
        if (activeContinents === null) {
          activeContinents = new Set([c.name]);
        } else {
          if (activeContinents.has(c.name)) activeContinents.delete(c.name);
          else activeContinents.add(c.name);
          if (activeContinents.size === 0 || activeContinents.size === presentContinents().length) activeContinents = null;
        }
        visibleCount = PAGE_SIZE;
        buildChips();
        renderAgenda();
      });
      continentChips.appendChild(chip);
    });
  }

  function matchesFilters(ev) {
    if (activeContinents && !activeContinents.has(ev.continent)) return false;
    if (searchTerm) {
      var haystack = (ev.summary + " " + ev.location).toLowerCase();
      if (haystack.indexOf(searchTerm) === -1) return false;
    }
    return true;
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function toDateStrUTC(d) {
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
  }

  function toTimeStrUTC(d) {
    return String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0");
  }

  function buildAddToCalendarButton(ev) {
    var el = document.createElement("add-to-calendar-button");
    el.setAttribute("name", ev.summary);
    if (ev.description) el.setAttribute("description", ev.description);
    if (ev.location) el.setAttribute("location", ev.location);
    el.setAttribute("startDate", toDateStrUTC(ev.startDate));
    if (ev.allDay) {
      var inclusiveEnd = new Date(ev.endDate.getTime() - 86400000);
      el.setAttribute("endDate", toDateStrUTC(inclusiveEnd < ev.startDate ? ev.startDate : inclusiveEnd));
    } else {
      el.setAttribute("endDate", toDateStrUTC(ev.endDate));
      el.setAttribute("startTime", toTimeStrUTC(ev.startDate));
      el.setAttribute("endTime", toTimeStrUTC(ev.endDate));
      el.setAttribute("timeZone", "UTC");
    }
    el.setAttribute("options", "['Apple','Google','iCal','Microsoft365','Outlook.com','Yahoo']");
    el.setAttribute("buttonStyle", "flat");
    el.setAttribute("size", "2");
    el.setAttribute("lightMode", currentTheme());
    el.setAttribute("iCalFileName", "gymcord-" + slug(ev.summary));
    el.setAttribute("styleLight", ATCB_THEME_VARS);
    el.setAttribute("styleDark", ATCB_THEME_VARS);
    return el;
  }

  function buildEventRow(ev) {
    var row = document.createElement("div");
    row.className = "event-row";

    var badge = dateBadge(ev);
    var dateCol = document.createElement("div");
    dateCol.className = "event-date";
    var dow = document.createElement("div"); dow.className = "dow"; dow.textContent = badge.dow;
    var dom = document.createElement("div"); dom.className = "dom"; dom.textContent = badge.dom;
    dateCol.appendChild(dow); dateCol.appendChild(dom);
    row.appendChild(dateCol);

    var body = document.createElement("div");
    body.className = "event-body";

    var title = document.createElement("p");
    title.className = "event-title";
    title.textContent = ev.summary;
    body.appendChild(title);

    var meta = document.createElement("div");
    meta.className = "event-meta";
    var whenTag = document.createElement("span");
    whenTag.className = "tag";
    whenTag.textContent = ev.allDay ? fmtAllDayRange(ev.startDate, ev.endDate) : fmtTimedRange(ev.startDate, ev.endDate);
    meta.appendChild(whenTag);
    if (ev.location) {
      var locTag = document.createElement("span");
      locTag.className = "tag";
      locTag.textContent = "\uD83D\uDCCD " + ev.location;
      meta.appendChild(locTag);
    }
    body.appendChild(meta);

    if (ev.description) {
      var desc = document.createElement("p");
      desc.className = "event-desc";
      desc.textContent = ev.description;
      body.appendChild(desc);
    }

    var actions = document.createElement("div");
    actions.className = "event-actions";
    actions.appendChild(buildAddToCalendarButton(ev));
    body.appendChild(actions);

    row.appendChild(body);
    return row;
  }

  function renderAgenda() {
    agendaContainer.innerHTML = "";
    var filtered = ALL_EVENTS.filter(matchesFilters);

    if (!filtered.length) {
      var empty = document.createElement("div");
      empty.className = "empty-state panel";
      empty.textContent = ALL_EVENTS.length ? "No meets match your search or filters." : "No upcoming meets found.";
      agendaContainer.appendChild(empty);
      return;
    }

    var visible = filtered.slice(0, visibleCount);

    var groups = {};
    var order = [];
    visible.forEach(function (ev) {
      var key = monthKey(ev);
      if (!groups[key]) { groups[key] = { label: monthLabel(ev), events: [] }; order.push(key); }
      groups[key].events.push(ev);
    });
    order.sort();

    order.forEach(function (key) {
      var group = document.createElement("div");
      group.className = "month-group";
      var heading = document.createElement("div");
      heading.className = "month-heading";
      heading.textContent = groups[key].label;
      group.appendChild(heading);
      groups[key].events.forEach(function (ev) { group.appendChild(buildEventRow(ev)); });
      agendaContainer.appendChild(group);
    });

    var remaining = filtered.length - visible.length;
    if (remaining > 0) {
      var showMoreWrap = document.createElement("div");
      showMoreWrap.className = "show-more-wrap";
      var showMoreBtn = document.createElement("button");
      showMoreBtn.type = "button";
      showMoreBtn.className = "btn btn-secondary";
      showMoreBtn.textContent = "Show " + Math.min(PAGE_SIZE, remaining) + " more (" + remaining + " left)";
      showMoreBtn.addEventListener("click", function () {
        visibleCount += PAGE_SIZE;
        renderAgenda();
      });
      showMoreWrap.appendChild(showMoreBtn);
      agendaContainer.appendChild(showMoreWrap);
    }
  }

  searchInput.addEventListener("input", function () {
    searchTerm = searchInput.value.trim().toLowerCase();
    visibleCount = PAGE_SIZE;
    renderAgenda();
  });

  var themeToggleBtn = document.getElementById("themeToggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      if (ALL_EVENTS.length) renderAgenda();
    });
  }

  /* ================= Whole-calendar modal ================= */
  var modal = document.getElementById("wholeCalModal");
  var openModalBtn = document.getElementById("openWholeCalModal");
  var closeModalBtn = document.getElementById("closeWholeCalModal");
  var continentAllCheckbox = document.getElementById("continentAll");
  var modalContinentList = document.getElementById("modalContinentList");
  var modalAddGoogle = document.getElementById("modalAddGoogle");
  var modalDownloadIcs = document.getElementById("modalDownloadIcs");
  var modalNote = document.getElementById("modalNote");

  var modalSelected = new Set();

  function buildModalContinentList() {
    modalContinentList.innerHTML = "";
    presentContinents().forEach(function (c) {
      var label = document.createElement("label");
      label.className = "continent-check";
      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = modalSelected.has(c.name);
      input.addEventListener("change", function () {
        if (input.checked) modalSelected.add(c.name); else modalSelected.delete(c.name);
        syncModalAllCheckbox();
        updateModalActions();
      });
      var span = document.createElement("span");
      span.textContent = c.name;
      var count = document.createElement("span");
      count.className = "count";
      count.textContent = c.count + " meet" + (c.count === 1 ? "" : "s");
      label.appendChild(input); label.appendChild(span); label.appendChild(count);
      modalContinentList.appendChild(label);
    });
  }

  function syncModalAllCheckbox() {
    var total = presentContinents().length;
    continentAllCheckbox.checked = modalSelected.size === total;
    continentAllCheckbox.indeterminate = modalSelected.size > 0 && modalSelected.size < total;
  }

  continentAllCheckbox.addEventListener("change", function () {
    modalSelected = new Set();
    if (continentAllCheckbox.checked) {
      presentContinents().forEach(function (c) { modalSelected.add(c.name); });
    }
    buildModalContinentList();
    updateModalActions();
  });

  function isAllSelected() {
    return modalSelected.size === presentContinents().length;
  }

  function updateModalActions() {
    var count = ALL_EVENTS.filter(function (e) { return modalSelected.has(e.continent); }).length;
    if (isAllSelected()) {
      setBtnContent(modalAddGoogle, ICON_GOOGLE_CAL, "Add to Google Calendar");
      setBtnContent(modalDownloadIcs, ICON_APPLE, "Subscribe in Apple Calendar");
      modalNote.textContent = "This subscribes to the live Gymcord calendar \u2014 new meets are added automatically as they're posted, no need to come back here.";
    } else {
      setBtnContent(modalAddGoogle, ICON_GOOGLE_CAL, "Download .ics for Google Import (" + count + " meets)");
      setBtnContent(modalDownloadIcs, ICON_APPLE, "Download .ics (Apple / Outlook / other)");
      modalNote.textContent = "This downloads a snapshot with just the selected regions (" + count + " meets). In Google Calendar: Settings (gear icon) \u2192 Import & export \u2192 Import, then choose the downloaded file. In Apple Calendar or Outlook, just open the downloaded file directly.";
    }
  }

  function openModal() {
    modalSelected = new Set(presentContinents().map(function (c) { return c.name; }));
    buildModalContinentList();
    syncModalAllCheckbox();
    updateModalActions();
    modal.classList.add("open");
  }
  function closeModal() { modal.classList.remove("open"); }

  openModalBtn.addEventListener("click", openModal);
  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  modalAddGoogle.addEventListener("click", function () {
    if (isAllSelected()) {
      window.open(googleSubscribeLink(), "_blank", "noopener");
    } else {
      var subset = ALL_EVENTS.filter(function (e) { return modalSelected.has(e.continent); });
      downloadICS(buildICS(subset), "gymcord-meet-calendar-filtered.ics");
      toast("Downloaded filtered calendar (" + subset.length + " meets)");
    }
  });

  modalDownloadIcs.addEventListener("click", function () {
    if (isAllSelected()) {
      window.location.href = appleSubscribeLink();
    } else {
      var subset = ALL_EVENTS.filter(function (e) { return modalSelected.has(e.continent); });
      downloadICS(buildICS(subset), "gymcord-meet-calendar-filtered.ics");
      toast("Downloaded filtered calendar (" + subset.length + " meets)");
    }
  });

  /* ================= Init ================= */
  var loadingPill = document.getElementById("loadingPill");

  function applyEvents(events) {
    var cutoff = startOfTodayUTC();
    ALL_EVENTS = events
      .filter(function (e) { return e.endDate.getTime() >= cutoff.getTime(); })
      .sort(function (a, b) { return a.startDate - b.startDate; });
    buildChips();
    renderAgenda();
  }

  // Show the saved snapshot immediately (no network wait), then quietly swap in
  // live data in the background if the CORS-proxy fetch succeeds.
  applyEvents(snapshotEvents());
  setStatus("snapshot", "Showing a saved snapshot from " + (window.GYMCORD_SNAPSHOT ? window.GYMCORD_SNAPSHOT.exportedAt : "earlier") + " while checking for live updates.");

  if (loadingPill) loadingPill.hidden = false;
  fetchLiveEvents()
    .then(function (events) {
      applyEvents(events);
      setStatus("live", "Showing the live Gymcord calendar.");
    })
    .catch(function (err) {
      console.warn("Live calendar fetch failed, keeping the saved snapshot.", err);
    })
    .then(function () {
      if (loadingPill) loadingPill.hidden = true;
    });
})();
