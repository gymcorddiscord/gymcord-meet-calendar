(function () {
  "use strict";

  var LOADING_PHRASES = [
    "Warming up", "Throwing timers", "Podium training", "Chalking up", "Saluting the judges",
    "Sticking the landing", "Spotting the vault", "Taping up the grips", "Rosin on the bars", "Checking the springboard"
  ];
  function randomLoadingPhrase() {
    return LOADING_PHRASES[Math.floor(Math.random() * LOADING_PHRASES.length)];
  }

  (function () {
    var mainText = document.getElementById("agendaLoadingText");
    if (mainText) {
      mainText.textContent = randomLoadingPhrase() + "…";
    }
  })();

  /* Icon paths from Simple Icons (CC0), used unmodified: https://simpleicons.org */
  var ICON_GOOGLE_CAL = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z"/></svg>';
  var ICON_APPLE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';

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
  // Written every hour from the Google Calendar by .github/workflows/update-events.yml
  var EVENTS_URL = "events.json";

  /* ================= Theme toggle ================= */
  (function () {
    var KEY = "gymcordCalendarTheme";
    var root = document.documentElement;
    var toggle = document.getElementById("themeToggle");
    var icon = document.getElementById("themeIcon");

    /* Phosphor "fill" weight Moon/Sun, matching the Gymcord design system's ThemeToggle component. */
    var ICON_MOON = '<svg viewBox="0 0 256 256" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"/></svg>';
    var ICON_SUN = '<svg viewBox="0 0 256 256" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/></svg>';

    function apply(theme) {
      root.setAttribute("data-theme", theme);
      if (icon) icon.innerHTML = theme === "light" ? ICON_SUN : ICON_MOON;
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

  function isLink(s) { return /^https?:\/\/\S+$/i.test(s || ""); }

  function getContinent(rawLocation, summary) {
    var loc = (rawLocation || "").trim();
    var locationUsable = loc && !/^tbd$/i.test(loc) && !/^online$/i.test(loc) && !isLink(loc);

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

  /* ================= Events ================= */
  function escapeICS(s) {
    return String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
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

  function normalizeEvent(e) {
    var allDay = e.start.length === 10;
    var startDate = new Date(e.start);
    var endDate = new Date(e.end);
    return {
      uid: e.uid, summary: e.summary, location: e.location || "", description: e.description || "",
      continent: e.ncaa ? "North America" : getContinent(e.location, e.summary) || "Unspecified",
      allDay: allDay, startDate: startDate, endDate: endDate,
      icsStartRaw: toICSDate(startDate, allDay), icsEndRaw: toICSDate(endDate, allDay)
    };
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
  var EVERY_EVENT = [];  // past and upcoming, for the month grid
  var ALL_EVENTS = [];   // upcoming only, for the list and downloads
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
      renderAll();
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
        renderAll();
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

  function googleEventLink(ev) {
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(ev.summary) + "&dates=" + ev.icsStartRaw + "/" + ev.icsEndRaw +
      "&location=" + encodeURIComponent(ev.location) + "&details=" + encodeURIComponent(ev.description);
  }

  function outlookEventLink(host, ev) {
    var iso = function (d) { return ev.allDay ? d.toISOString().slice(0, 10) : d.toISOString(); };
    return "https://" + host + "/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent" +
      "&subject=" + encodeURIComponent(ev.summary) + "&startdt=" + encodeURIComponent(iso(ev.startDate)) +
      "&enddt=" + encodeURIComponent(iso(ev.endDate)) + "&allday=" + ev.allDay +
      "&location=" + encodeURIComponent(ev.location) + "&body=" + encodeURIComponent(ev.description);
  }

  function yahooEventLink(ev) {
    return "https://calendar.yahoo.com/?v=60&title=" + encodeURIComponent(ev.summary) + "&st=" + ev.icsStartRaw +
      (ev.allDay ? "&dur=allday" : "&et=" + ev.icsEndRaw) +
      "&in_loc=" + encodeURIComponent(ev.location) + "&desc=" + encodeURIComponent(ev.description);
  }

  // The options open under the event, and are built when first opened.
  function appendAddMenu(row, ev) {
    var toggle = document.createElement("button");
    var options = null;
    toggle.type = "button";
    toggle.className = "add-toggle";
    toggle.textContent = "\uFF0B Add";
    toggle.setAttribute("aria-label", "Add " + ev.summary + " to your calendar");
    toggle.setAttribute("aria-expanded", "false");
    row.appendChild(toggle);
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      if (options) { options.hidden = !open; return; }
      options = document.createElement("div");
      options.className = "add-options";
      [
        ["Google", googleEventLink(ev)],
        ["Apple / other (.ics)", null],
        ["Outlook.com", outlookEventLink("outlook.live.com", ev)],
        ["Microsoft 365", outlookEventLink("outlook.office.com", ev)],
        ["Yahoo", yahooEventLink(ev)]
      ].forEach(function (o) {
        var el = document.createElement(o[1] ? "a" : "button");
        el.className = "btn btn-secondary btn-sm";
        el.textContent = o[0];
        if (o[1]) { el.href = o[1]; el.target = "_blank"; el.rel = "noopener"; }
        else { el.type = "button"; el.addEventListener("click", function () { downloadICS(buildICS([ev]), "gymcord-" + slug(ev.summary) + ".ics"); }); }
        options.appendChild(el);
      });
      row.appendChild(options);
    });
  }

  function buildEventRow(ev, hideDate) {
    var row = document.createElement("div");
    row.className = "event-row";

    var badge = dateBadge(ev);
    var dateCol = document.createElement("div");
    dateCol.className = "event-date";
    var dow = document.createElement("div"); dow.className = "dow"; dow.textContent = badge.dow;
    var dom = document.createElement("div"); dom.className = "dom"; dom.textContent = badge.dom;
    dateCol.appendChild(dow); dateCol.appendChild(dom);
    if (hideDate) {
      row.classList.add("compact");
      dateCol.className = "event-time";
      dateCol.textContent = ev.allDay ? "All day" : ev.startDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    }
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
    if (!hideDate) meta.appendChild(whenTag);
    if (ev.location) {
      var link = isLink(ev.location);
      var locTag = document.createElement(link ? "a" : "span");
      locTag.className = link ? "tag watch-link" : "tag";
      locTag.textContent = link ? "\u25B6 Watch" : "\uD83D\uDCCD " + ev.location;
      if (link) { locTag.href = ev.location; locTag.target = "_blank"; locTag.rel = "noopener"; }
      meta.appendChild(locTag);
    }
    if (meta.childNodes.length) body.appendChild(meta);

    if (ev.description) {
      var desc = document.createElement("p");
      desc.className = "event-desc";
      desc.textContent = ev.description;
      body.appendChild(desc);
    }

    row.appendChild(body);
    appendAddMenu(row, ev);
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
    renderAll();
  });

  /* ================= Month grid ================= */
  var MAX_IN_CELL = 3;
  var calGrid = document.getElementById("calGrid");
  var calTitle = document.getElementById("calTitle");
  var dayPanel = document.getElementById("dayPanel");
  var now = new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var shownMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  var selectedDay = today;
  var eventsByDay = {};

  var firstWeekday = (function () {
    try {
      var loc = new Intl.Locale(navigator.language);
      var info = loc.getWeekInfo ? loc.getWeekInfo() : loc.weekInfo;
      return info.firstDay % 7;
    } catch (e) { return 0; }
  })();

  function dayKey(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }

  // Local calendar days an event covers. All-day dates have no time zone, and their end is exclusive.
  function eventDays(ev) {
    var s = ev.startDate, e = ev.endDate, day, last;
    if (ev.allDay) {
      day = new Date(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate());
      last = new Date(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate() - 1);
    } else {
      // A meet that runs past midnight belongs to the day it starts.
      day = new Date(s.getFullYear(), s.getMonth(), s.getDate());
      last = e - s < 86400000 ? day : new Date(e.getFullYear(), e.getMonth(), e.getDate());
    }
    var days = [day];
    while (days.length < 60 && (day = addDays(day, 1)) <= last) days.push(day);
    return days;
  }

  function indexEvents() {
    eventsByDay = {};
    EVERY_EVENT.filter(matchesFilters).forEach(function (ev) {
      eventDays(ev).forEach(function (d) {
        var key = dayKey(d);
        (eventsByDay[key] = eventsByDay[key] || []).push(ev);
      });
    });
    Object.keys(eventsByDay).forEach(function (key) {
      eventsByDay[key].sort(function (a, b) { return b.allDay - a.allDay || a.startDate - b.startDate; });
    });
  }

  function shortTime(d) {
    return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(":00", "").replace(/\s?([AP])M/, function (m, p) { return p.toLowerCase(); });
  }

  function add(parent, tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  function renderGrid() {
    calTitle.textContent = shownMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    calGrid.innerHTML = "";
    var first = addDays(shownMonth, -((shownMonth.getDay() - firstWeekday + 7) % 7));
    for (var i = 0; i < 7; i++) {
      add(calGrid, "div", "cal-dow", addDays(first, i).toLocaleDateString("en-US", { weekday: "short" }));
    }
    var daysInMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() + 1, 0).getDate();
    var lead = (shownMonth.getDay() - firstWeekday + 7) % 7;
    var cells = Math.ceil((lead + daysInMonth) / 7) * 7;
    for (var c = 0; c < cells; c++) buildDayCell(addDays(first, c));
  }

  function buildDayCell(day) {
    var key = dayKey(day);
    var events = eventsByDay[key] || [];
    var cell = add(calGrid, "button", "cal-day");
    cell.type = "button";
    cell.dataset.day = key;
    if (day.getMonth() !== shownMonth.getMonth()) cell.classList.add("other");
    if (key === dayKey(today)) { cell.classList.add("today"); cell.setAttribute("aria-current", "date"); }
    if (key === dayKey(selectedDay)) cell.classList.add("selected");
    cell.setAttribute("aria-pressed", key === dayKey(selectedDay));
    cell.setAttribute("aria-label", day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) +
      ", " + (events.length || "no") + (events.length === 1 ? " event" : " events"));
    add(cell, "span", "cal-num", day.getDate());
    if (events.length) add(cell, "span", "cal-count", events.length);
    var shown = events.length > MAX_IN_CELL + 1 ? MAX_IN_CELL : events.length;
    events.slice(0, shown).forEach(function (ev) {
      var line = add(cell, "span", "cal-ev" + (ev.allDay ? " all-day" : ""));
      if (!ev.allDay) add(line, "b", "", shortTime(ev.startDate) + " ");
      line.appendChild(document.createTextNode(ev.summary));
    });
    if (events.length > shown) add(cell, "span", "cal-more", "+" + (events.length - shown) + " more");
    cell.addEventListener("click", function () { selectDay(day); });
  }

  function selectDay(day) {
    selectedDay = day;
    if (day.getMonth() !== shownMonth.getMonth() || day.getFullYear() !== shownMonth.getFullYear()) {
      shownMonth = new Date(day.getFullYear(), day.getMonth(), 1);
    }
    renderGrid();
    renderDay();
    var cell = calGrid.querySelector('[data-day="' + dayKey(day) + '"]');
    if (cell) cell.focus({ preventScroll: true });
  }

  function renderDay() {
    var events = eventsByDay[dayKey(selectedDay)] || [];
    dayPanel.innerHTML = "";
    add(dayPanel, "h3", "", selectedDay.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }));
    if (!events.length) {
      add(dayPanel, "p", "empty-day", searchTerm || activeContinents ? "Nothing on this day matches your search or filters." : "Nothing on this day.");
    }
    events.forEach(function (ev) { dayPanel.appendChild(buildEventRow(ev, true)); });
  }

  function showMonth(offset) {
    shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() + offset, 1);
    renderGrid();
  }

  document.getElementById("calPrev").addEventListener("click", function () { showMonth(-1); });
  document.getElementById("calNext").addEventListener("click", function () { showMonth(1); });
  document.getElementById("calToday").addEventListener("click", function () { selectDay(today); });

  (function () {
    var zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " "); } catch (e) {}
    document.getElementById("tzNote").textContent = "Times are in your time zone" + (zone ? " (" + zone + ")." : ".");
  })();

  function renderAll() {
    indexEvents();
    renderGrid();
    renderDay();
    renderAgenda();
  }

  /* ================= Add the whole calendar ================= */
  var subscribe = document.getElementById("subscribeOptions");
  var toggleSubscribe = document.getElementById("toggleSubscribe");
  var continentAllCheckbox = document.getElementById("continentAll");
  var regionList = document.getElementById("regionList");
  var subscribeGoogle = document.getElementById("subscribeGoogle");
  var subscribeApple = document.getElementById("subscribeApple");
  var subscribeNote = document.getElementById("subscribeNote");

  var selectedRegions = new Set();

  function buildRegionList() {
    regionList.innerHTML = "";
    presentContinents().forEach(function (c) {
      var label = document.createElement("label");
      label.className = "continent-check";
      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = selectedRegions.has(c.name);
      input.addEventListener("change", function () {
        if (input.checked) selectedRegions.add(c.name); else selectedRegions.delete(c.name);
        syncAllCheckbox();
        updateSubscribeActions();
      });
      var span = document.createElement("span");
      span.textContent = c.name;
      var count = document.createElement("span");
      count.className = "count";
      count.textContent = c.count + " meet" + (c.count === 1 ? "" : "s");
      label.appendChild(input); label.appendChild(span); label.appendChild(count);
      regionList.appendChild(label);
    });
  }

  function syncAllCheckbox() {
    var total = presentContinents().length;
    continentAllCheckbox.checked = selectedRegions.size === total;
    continentAllCheckbox.indeterminate = selectedRegions.size > 0 && selectedRegions.size < total;
  }

  continentAllCheckbox.addEventListener("change", function () {
    selectedRegions = new Set();
    if (continentAllCheckbox.checked) {
      presentContinents().forEach(function (c) { selectedRegions.add(c.name); });
    }
    buildRegionList();
    updateSubscribeActions();
  });

  function isAllSelected() {
    return selectedRegions.size === presentContinents().length;
  }

  function updateSubscribeActions() {
    var count = ALL_EVENTS.filter(function (e) { return selectedRegions.has(e.continent); }).length;
    if (isAllSelected()) {
      setBtnContent(subscribeGoogle, ICON_GOOGLE_CAL, "Add to Google Calendar");
      setBtnContent(subscribeApple, ICON_APPLE, "Subscribe in Apple Calendar");
      subscribeNote.textContent = "This subscribes to the live Gymcord calendar \u2014 new meets are added automatically as they're posted, no need to come back here.";
    } else {
      setBtnContent(subscribeGoogle, ICON_GOOGLE_CAL, "Download .ics for Google Import (" + count + " meets)");
      setBtnContent(subscribeApple, ICON_APPLE, "Download .ics (Apple / Outlook / other)");
      subscribeNote.textContent = "This downloads a snapshot with just the selected regions (" + count + " meets). In Google Calendar: Settings (gear icon) \u2192 Import & export \u2192 Import, then choose the downloaded file. In Apple Calendar or Outlook, just open the downloaded file directly.";
    }
  }

  toggleSubscribe.addEventListener("click", function () {
    subscribe.hidden = !subscribe.hidden;
    toggleSubscribe.setAttribute("aria-expanded", String(!subscribe.hidden));
    if (subscribe.hidden) return;
    selectedRegions = new Set(presentContinents().map(function (c) { return c.name; }));
    buildRegionList();
    syncAllCheckbox();
    updateSubscribeActions();
  });

  document.getElementById("downloadAllIcs").addEventListener("click", function () {
    downloadICS(buildICS(ALL_EVENTS), "gymcord-meet-calendar.ics");
  });

  subscribeGoogle.addEventListener("click", function () {
    if (isAllSelected()) {
      window.open(googleSubscribeLink(), "_blank", "noopener");
    } else {
      var subset = ALL_EVENTS.filter(function (e) { return selectedRegions.has(e.continent); });
      downloadICS(buildICS(subset), "gymcord-meet-calendar-filtered.ics");
      toast("Downloaded filtered calendar (" + subset.length + " meets)");
    }
  });

  subscribeApple.addEventListener("click", function () {
    if (isAllSelected()) {
      window.location.href = appleSubscribeLink();
    } else {
      var subset = ALL_EVENTS.filter(function (e) { return selectedRegions.has(e.continent); });
      downloadICS(buildICS(subset), "gymcord-meet-calendar-filtered.ics");
      toast("Downloaded filtered calendar (" + subset.length + " meets)");
    }
  });

  /* ================= Init ================= */
  function applyEvents(events) {
    var cutoff = startOfTodayUTC();
    EVERY_EVENT = events;
    ALL_EVENTS = events
      .filter(function (e) { return e.allDay ? e.endDate > cutoff : e.endDate >= today; })
      .sort(function (a, b) { return a.startDate - b.startDate; });
    buildChips();
    renderAll();
  }

  renderGrid();
  fetch(EVENTS_URL, { cache: "no-cache" })
    .then(function (res) {
      if (!res.ok) throw new Error("bad status " + res.status);
      return res.json();
    })
    .then(function (data) { applyEvents(data.events.map(normalizeEvent)); })
    .catch(function (err) {
      console.error("Could not load events", err);
      agendaContainer.innerHTML = "";
      add(agendaContainer, "div", "empty-state panel", "The meets didn't load. Please refresh the page to try again.");
    });
})();
