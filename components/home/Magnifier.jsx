"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import { chooseItems } from "@/data/home";

const PIC = "/assets/img/home/choose";

function Tile({ c }) {
  return (
    <>
      <Image src={`${PIC}/${c.key}.webp`} alt="" width={420} height={420} sizes="(max-width: 700px) 60vw, 340px" />
      <b>{c.tab}</b>
    </>
  );
}

// A magnifying glass over six tiles. It holds a second, larger copy of the
// tiles that is moved the opposite way, so it really enlarges what lies under
// it. It travels by itself and follows the mouse. --x and --y are its place on
// the board from 0 to 1: three columns on wide screens (--x3, --y3), two on
// phones (--x2, --y2). All words are in the HTML; the copy is not.
export default function Magnifier({ children, reviews }) {
  const { box, on, play, seen, setPlay, next, pick, show } = useAuto(chooseItems.length);
  const [copy, setCopy] = useState(false);
  const board = useRef(null);

  useEffect(() => {
    if (seen) setCopy(true);
  }, [seen]);

  const place = {
    "--x3": ((on % 3) + 0.5) / 3,
    "--y3": (Math.floor(on / 3) + 0.42) / 2,
    "--x2": ((on % 2) + 0.5) / 2,
    "--y2": (Math.floor(on / 2) + 0.41) / 3
  };

  // The mouse holds the glass; without it the glass goes back to its tile.
  const follow = (event) => {
    if (event.pointerType !== "mouse") return;
    const el = board.current;
    const r = el.getBoundingClientRect();
    const x = Math.min(Math.max((event.clientX - r.left) / r.width, 0), 0.999);
    const y = Math.min(Math.max((event.clientY - r.top) / r.height, 0), 0.999);
    el.style.setProperty("--x", x);
    el.style.setProperty("--y", y);
    el.classList.add("is-held");
    const cols = getComputedStyle(el).getPropertyValue("--cols") === "2" ? 2 : 3;
    const tile = Math.floor(y * (6 / cols)) * cols + Math.floor(x * cols);
    if (tile !== on) show(tile);
  };
  const leave = () => {
    const el = board.current;
    el.classList.remove("is-held");
    el.style.removeProperty("--x");
    el.style.removeProperty("--y");
  };

  return (
    <div ref={box} className={`ch-box${seen ? " is-seen" : ""}`}>
      <div className="ch-words">
        {children}
        <div className="ch-answers">
          {chooseItems.map((c, i) => (
            <article key={c.key} className={`tone-${c.tone}${i === on ? " is-on" : ""}`}>
              <h3>{c.q}</h3>
              <p>{c.a}</p>
              {i === on && play ? <i key={on} className="ch-timer" onAnimationEnd={next} /> : null}
            </article>
          ))}
        </div>
        <div className="ch-actions">
          {reviews}
          <PlayButton play={play} setPlay={setPlay} what="the questions" />
        </div>
      </div>

      <div className="ch-board">
        <div ref={board} className="ch-place" style={place} onPointerMove={follow} onPointerLeave={leave}>
          <div className="ch-grid" role="group" aria-label="Six things to check">
            {chooseItems.map((c, i) => (
              <button key={c.key} type="button" className={`tone-${c.tone}`} aria-pressed={i === on} onClick={() => pick(i)}>
                <Tile c={c} />
              </button>
            ))}
          </div>
          <div className="ch-lens" aria-hidden="true">
            <div className="ch-glass">
              {copy ? (
                <div className="ch-grid is-copy">
                  {chooseItems.map((c) => (
                    <div key={c.key} className={`tone-${c.tone}`}>
                      <Tile c={c} />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
            <Image src={`${PIC}/lens.webp`} alt="" width={792} height={838} sizes="520px" />
          </div>
        </div>
      </div>
    </div>
  );
}
