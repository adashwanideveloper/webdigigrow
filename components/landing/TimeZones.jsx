"use client";

import { useEffect, useState } from "react";

const IST = 330; // India: UTC+5:30, no daylight saving
const OUR_START = 10; // 10:00 IST
const OUR_END = 19; // 19:00 IST
const THEIR_START = 9;
const THEIR_END = 18;

// Minutes from UTC for a time zone at a given moment (handles daylight saving).
function offsetOf(tz, date) {
  try {
    const name = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" })
      .formatToParts(date)
      .find((p) => p.type === "timeZoneName").value; // e.g. "GMT-5", "GMT+5:30", "GMT"
    const m = name.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
    if (!m) return 0;
    const mins = Number(m[2]) * 60 + Number(m[3] || 0);
    return m[1] === "-" ? -mins : mins;
  } catch {
    return null;
  }
}

// A span of hours on a 0–24 clock, split in two if it crosses midnight.
function wrap(start, end) {
  const s = ((start % 24) + 24) % 24;
  const len = end - start;
  return s + len <= 24 ? [[s, s + len]] : [[s, 24], [0, s + len - 24]];
}

function intersect(a, b) {
  const out = [];
  for (const [s1, e1] of a) for (const [s2, e2] of b) {
    const s = Math.max(s1, s2);
    const e = Math.min(e1, e2);
    if (e > s) out.push([s, e]);
  }
  return out;
}

const fmtHour = (h) => {
  const hh = Math.floor(h) % 24;
  const mm = Math.round((h - Math.floor(h)) * 60);
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

function Bar({ spans, className }) {
  return spans.map(([s, e]) => (
    <span key={`${s}-${e}`} className={className} style={{ left: `${(s / 24) * 100}%`, width: `${((e - s) / 24) * 100}%` }} />
  ));
}

// Live working-hours comparison between our team in India and each client
// city: their 9–18 day, our 10–19 IST day shown in their local time, and the
// shared hours highlighted. Renders with standard-time offsets first, then
// updates in the browser with real offsets and a ticking clock.
export default function TimeZones({ zones, title = "Working hours, side by side" }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const rows = zones.map((z) => {
    const off = (now && offsetOf(z.tz, now)) ?? z.std;
    const shift = (off - IST) / 60; // hours to add to IST to get their local time
    const ours = wrap(OUR_START + shift, OUR_END + shift);
    const theirs = wrap(THEIR_START, THEIR_END);
    const shared = intersect(ours, theirs);
    const hours = shared.reduce((n, [s, e]) => n + (e - s), 0);
    let local = null;
    if (now) {
      const mins = now.getUTCHours() * 60 + now.getUTCMinutes() + off;
      local = (((mins / 60) % 24) + 24) % 24;
    }
    return { ...z, ours, theirs, shared, hours, local };
  });

  let indiaNow = null;
  if (now) indiaNow = ((((now.getUTCHours() * 60 + now.getUTCMinutes() + IST) / 60) % 24) + 24) % 24;

  return (
    <div className="tz" role="group" aria-label={title}>
      <div className="tz__head">
        <strong>{title}</strong>
        <span className="tz__india">
          <i aria-hidden="true" /> {indiaNow === null ? "Our team in India" : `Our team in India: ${fmtHour(indiaNow)} now`}
        </span>
      </div>
      <ul className="tz__legend" aria-hidden="true">
        <li className="tz__key tz__key--them">Your working day</li>
        <li className="tz__key tz__key--us">Our working day</li>
        <li className="tz__key tz__key--both">Shared hours</li>
      </ul>
      <ol className="tz__rows">
        {rows.map((r, i) => (
          <li key={r.city} className="tz__row" style={{ "--i": i }}>
            <div className="tz__city">
              <strong>{r.city}</strong>
              <span>{r.local === null ? "local time" : `${fmtHour(r.local)} now`}</span>
            </div>
            <div className="tz__track" aria-hidden="true">
              <Bar spans={r.theirs} className="tz__bar tz__bar--them" />
              <Bar spans={r.ours} className="tz__bar tz__bar--us" />
              <Bar spans={r.shared} className="tz__bar tz__bar--both" />
              {r.local !== null ? <span className="tz__now" style={{ left: `${(r.local / 24) * 100}%` }} /> : null}
            </div>
            <p className="tz__note">
              {r.hours >= 1
                ? `About ${Number.isInteger(r.hours) ? r.hours : r.hours.toFixed(1)} shared hours a day`
                : "Async: updates ready when your day starts"}
            </p>
          </li>
        ))}
      </ol>
      <div className="tz__scale" aria-hidden="true">
        {[0, 6, 12, 18, 24].map((h) => (
          <span key={h} style={{ left: `${(h / 24) * 100}%` }}>
            {String(h).padStart(2, "0")}:00
          </span>
        ))}
      </div>
    </div>
  );
}
