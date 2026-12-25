"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NAME = 13; // flaps for a place, as in "Greater Noida"
const TIME = 8; // flaps for a time, as in "10:45 PM"
const END = 17; // steps until the last flap has stopped

const clock = (now, timeZone) => (now ? new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", hour12: true }).format(now).replace(/\s/g, " ").padStart(TIME) : "".padStart(TIME));

// One line of flaps. While the board rolls, each flap runs through letters and
// stops from left to right. A changed letter is a new element, so its flip
// (dp-flip) plays again.
function Flaps({ text, size, roll, row }) {
  return [...text.toUpperCase().padEnd(size)].map((letter, i) => {
    const stopped = roll >= 1 + row * 1.1 + i * 0.75;
    const shown = stopped ? letter : LETTERS[(i * 7 + roll * 11 + row * 5) % 26];
    return <i key={i + shown}>{shown}</i>;
  });
}

// An airport board with three lists of places and the local time in each. All
// links are in the HTML; times appear in the browser.
export default function DepartureBoard({ groups }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(groups.length);
  const [roll, setRoll] = useState(END);
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!seen || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return undefined;
    let step = 0;
    setRoll(0);
    const timer = setInterval(() => {
      step += 1;
      setRoll(step);
      if (step >= END) clearInterval(timer);
    }, 58);
    return () => {
      clearInterval(timer);
      setRoll(END);
    };
  }, [on, seen]);

  // The globe beside the board follows along (Globe.jsx).
  const tell = (key, value) => {
    const { dataset } = box.current.closest("section");
    if (value) dataset[key] = value;
    else delete dataset[key];
  };
  useEffect(() => {
    box.current.closest("section").dataset.list = groups[on].key;
  }, [box, groups, on]);

  return (
    <div ref={box} className={`dp-board${seen ? " is-seen" : ""}`}>
      <div className="dp-tabs">
        <div role="group" aria-label="Where we work">
          {groups.map((g, i) => (
            <button key={g.key} type="button" aria-pressed={i === on} onClick={() => pick(i)}>
              {g.name}
              {i === on && play ? <b key={on} className="dp-timer" onAnimationEnd={next} /> : null}
            </button>
          ))}
        </div>
        <PlayButton play={play} setPlay={setPlay} what="the board" />
      </div>
      <div className="dp-lists">
        {groups.map((g, i) => (
          <div key={g.key} className={i === on ? "is-on" : undefined} inert={i !== on}>
            <h3 className="sr-only">{g.name}</h3>
            <ul>
              {g.rows.map((r, n) => (
                <li key={r.key}>
                  <Link href={r.href} onPointerEnter={() => tell("place", r.key)} onPointerLeave={() => tell("place")} onFocus={() => tell("place", r.key)} onBlur={() => tell("place")}>
                    <span className="dp-flaps is-time" aria-hidden="true">
                      <Flaps text={clock(now, r.tz)} size={TIME} roll={i === on ? roll : END} row={n} />
                    </span>
                    <span className="dp-flaps" aria-hidden="true">
                      <Flaps text={r.to} size={NAME} roll={i === on ? roll : END} row={n} />
                    </span>
                    <span className="dp-text">
                      <b>{r.text}</b>
                      <small>
                        {r.note}
                        {r.city ? `, ${r.city} time` : ""}
                      </small>
                    </span>
                    <Icon name="arrowRight" size={18} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="dp-more" href={g.more[1]}>
              {g.more[0]} <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
