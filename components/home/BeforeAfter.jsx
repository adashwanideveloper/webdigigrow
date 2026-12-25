"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";

const PIC = "/assets/img/home/problems";
const WALL = "/assets/img/home/services/wall-";

// One stage, two worlds: the problem on the left of the handle, the fix on the
// right. For each problem the handle first uncovers the mess, waits, then
// wipes it away (pb-sweep in styles/problems.css). It is a range input, so it
// can be dragged, touched or moved with the arrow keys; that stops the show.
// All words are in the HTML. Without motion the handle rests in the middle.
export default function BeforeAfter({ items }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(items.length);
  // `was` stays behind the new problem until that covers it; `turn` restarts the sweep.
  const [{ was, turn, from }, setPast] = useState({ was: null, turn: 0, from: 0.5 });
  const [held, setHeld] = useState(null);
  const list = useRef(null);

  // Keep the active name in view when the row scrolls sideways (phones).
  useEffect(() => {
    const row = list.current;
    const tab = row.children[on];
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  const change = (move) => {
    setPast({ was: on, turn: turn + 1, from: held ?? 0 });
    setHeld(null);
    move();
  };
  const hold = (event) => {
    setPlay(false);
    setHeld(event.target.value / 100);
  };
  const resume = (value) => {
    if (value && held !== null) change(() => {});
    setPlay(value);
  };

  return (
    <div ref={box} className={`pb-box${seen ? " is-seen" : ""}`}>
      <div className={`pb-stage is-turn-${turn % 2}${held === null ? "" : " is-held"}`} style={held === null ? { "--from": from } : { "--x": held }}>
        <div className="pb-view" aria-hidden="true">
          {items.map((p, i) =>
            ["b", "a"].map((side, n) => (
              <div
                key={p.key + side}
                className={`pb-side is-${side} tone-${p.tones[1 - n]}${i === on ? " is-on" : i === was ? " is-was" : ""}`}
                style={{ backgroundImage: `url(${WALL}${p.tones[1 - n]}.webp)` }}
              >
                <span>
                  <Image src={`${PIC}/${p.key}-${n ? "before" : "after"}.webp`} alt="" fill quality={90} sizes="(max-width: 900px) 96vw, 720px" />
                </span>
              </div>
            ))
          )}
          <i className="pb-line">
            <svg viewBox="0 0 32 32" width="32" height="32">
              <path d="M12 9l-7 7 7 7M20 9l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </i>
        </div>

        {items.map((p, i) => (
          <article key={p.key} className={i === on ? "is-on" : undefined} inert={i !== on}>
            <div className={`pb-words tone-${p.tones[0]}`}>{p.problem}</div>
            <div className={`pb-words is-b tone-${p.tones[1]}`}>{p.fix}</div>
          </article>
        ))}

        <input type="range" className="pb-range" min="0" max="100" value={Math.round((held ?? 0.5) * 100)} onChange={hold} aria-label="Slide between the problem and the fix" />
      </div>

      <div className="pb-tabs">
        <div ref={list} role="group" aria-label="Six common problems">
          {items.map((p, i) => (
            <button key={p.key} type="button" className={`tone-${p.tones[1]}`} aria-pressed={i === on} onClick={() => change(() => pick(i))}>
              <Image src={`${PIC}/${p.key}-${i === on ? "after" : "before"}.webp`} alt="" width={120} height={90} sizes="96px" />
              <b>{p.name}</b>
              {i === on && play ? <i key={turn} className="pb-timer" onAnimationEnd={() => change(next)} /> : null}
            </button>
          ))}
        </div>
        <PlayButton play={play} setPlay={resume} what="the problems and fixes" />
      </div>
    </div>
  );
}
