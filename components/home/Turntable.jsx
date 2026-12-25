"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

const PIC = "/assets/img/home/systems";

// Shortest way round the table from the front one: 0, 1, 2, 3, -2, -1.
const offset = (i, on, n) => {
  const d = (((i - on) % n) + n) % n;
  return d > n / 2 ? d - n : d;
};

// Six laptop-and-phone sets on a round table, each with one system running on
// it. The chosen one turns to the front. All words are in the HTML.
export default function Turntable({ items, children }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(items.length);
  const touch = useRef(null);
  const list = useRef(null);

  // Keep the active name in view when the row scrolls sideways (phones).
  useEffect(() => {
    const row = list.current;
    const tab = row.children[on];
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  const swipe = {
    onTouchStart: (e) => {
      touch.current = e.touches[0].clientX;
    },
    onTouchEnd: (e) => {
      const way = e.changedTouches[0].clientX - (touch.current ?? 0);
      if (Math.abs(way) > 44) pick(on + (way < 0 ? 1 : -1));
    }
  };

  return (
    <div ref={box} className={`tt-box tone-${items[on].tone}${seen ? " is-seen" : ""}`}>
      <div className="tt-walls" aria-hidden="true">
        {items.map((p, i) => (
          <i key={p.key} className={i === on ? "is-on" : undefined} style={{ backgroundImage: `url(${PIC}/relief-${p.tone}.webp)` }} />
        ))}
      </div>

      {children}

      <div className="tt-tabs">
        <div ref={list} role="group" aria-label="Business software">
          {items.map((p, i) => (
            <button key={p.key} type="button" aria-pressed={i === on} onClick={() => pick(i)}>
              <Icon name={p.icon} size={19} /> {p.name}
              {i === on && play ? <i key={on} className="tt-timer" onAnimationEnd={next} /> : null}
            </button>
          ))}
        </div>
        <PlayButton play={play} setPlay={setPlay} what="the turntable" />
      </div>

      <div className="tt-table" aria-hidden="true" {...swipe}>
        {items.map((p, i) => {
          const d = offset(i, on, items.length);
          return (
            <div
              key={p.key}
              className={`tt-set tone-${p.tone}${d === 0 ? " is-on" : Math.abs(d) === 1 ? " is-side" : ""}`}
              style={{ "--d": d, "--far": Math.abs(d) }}
              onClick={d === 0 ? undefined : () => pick(i)}
            >
              <Image src={`${PIC}/stand.webp`} alt="" width={1181} height={797} quality={90} sizes="(max-width: 900px) 100vw, 860px" />
              {Math.abs(d) < 2 ? (
                <>
                  <div className="hx-screen is-laptop">{p.laptop}</div>
                  <div className="hx-screen is-phone">{p.phone}</div>
                </>
              ) : null}
              <span className="tt-thing">
                <Image src={p.thing} alt="" width={480} height={480} sizes="(max-width: 900px) 26vw, 180px" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="tt-cards">
        {items.map((p, i) => (
          <article key={p.key} className={i === on ? "is-on" : undefined} inert={i !== on}>
            {p.words}
          </article>
        ))}
      </div>
    </div>
  );
}
