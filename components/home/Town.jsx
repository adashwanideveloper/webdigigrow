"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

const PIC = "/assets/img/home/town";
// The sculpted walls of the services section, one for each colour.
const wall = (tone) => `url(/assets/img/home/services/wall-${tone}.webp)`;

// A miniature street with one building for each industry. The town slides past,
// a van drives along, and a card says what we build there. All words are in
// the HTML; the picture itself is decoration.
export default function Town({ stops, children }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(stops.length);
  const [from, setFrom] = useState(0);
  const list = useRef(null);

  // Keep the active stop in view when the row scrolls sideways (phones).
  useEffect(() => {
    const row = list.current;
    const stop = row.children[on];
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: stop.offsetLeft - (row.clientWidth - stop.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  const go = (move) => {
    setFrom(on);
    move();
  };

  return (
    <div ref={box} className={`tw-box tone-${stops[on].tone}${seen ? " is-seen" : ""}`} style={{ "--on-stop": on }}>
      <div className="tw-stage">
        <div className="tw-view" aria-hidden="true">
          <div className="tw-sky" style={{ backgroundImage: wall(stops[from].tone) }} />
          <div key={`sky-${on}`} className="tw-sky is-new" style={{ backgroundImage: wall(stops[on].tone) }} />
          <div className="tw-clouds">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Image key={i} src={`${PIC}/puff-${(i % 3) + 1}.webp`} alt="" width={330} height={210} sizes="160px" style={{ "--i": i, "--y": `${(i * 53) % 84}px`, "--z": `${(i * 47) % 66}px` }} />
            ))}
          </div>
          <div className="tw-hills" />
          <div className="tw-street">
            {stops.map((s, i) => (
              <div key={s.key} className={i === on ? "is-on" : undefined} style={{ "--i": i }}>
                {/* Only the buildings near the current one are loaded. */}
                {Math.abs(i - on) < 2 || (on === stops.length - 1 && i === 0) ? (
                  <Image src={`${PIC}/${s.photo}.webp`} alt="" width={s.size[0]} height={s.size[1]} sizes="(max-width: 1000px) 88vw, 820px" />
                ) : null}
                <p>
                  <i>
                    <Icon name={s.icon} size={19} />
                  </i>
                  {s.news}
                </p>
              </div>
            ))}
          </div>
          <div className="tw-road" />
          <div key={`van-${on}`} className={`tw-van${on < from ? " is-back" : ""}`}>
            <div>
              <Image src={`${PIC}/van.webp`} alt="" width={420} height={225} sizes="220px" />
              {[15.5, 83.8].map((x) => (
                <Image key={x} src={`${PIC}/wheel.webp`} alt="" width={160} height={160} sizes="48px" style={{ left: `${x}%` }} />
              ))}
            </div>
          </div>
        </div>

        {children}

        <div className="tw-cards">
          {stops.map((s, i) => (
            <div key={s.key} className={`tw-card${i === on ? " is-on" : ""}`} inert={i !== on}>
              <h3>{s.name}</h3>
              <ul>
                {s.points.map((p, n) => (
                  <li key={p} style={{ "--i": n }}>
                    <Icon name="check" size={16} /> {p}
                  </li>
                ))}
              </ul>
              <Link className="hx-btn" href={s.href}>
                {s.cta} <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="tw-stops">
        <div ref={list} role="group" aria-label="Industries">
          {stops.map((s, i) => (
            <button key={s.key} type="button" className={`tone-${s.tone}`} aria-pressed={i === on} onClick={() => go(() => pick(i))}>
              <i>
                <Icon name={s.icon} size={20} />
              </i>
              <b>{s.short}</b>
              {i === on && play ? <i key={on} className="tw-timer" onAnimationEnd={() => go(next)} /> : null}
            </button>
          ))}
        </div>
        <PlayButton play={play} setPlay={setPlay} what="the street" />
      </div>
    </div>
  );
}
