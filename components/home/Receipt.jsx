"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";
import { costRows } from "@/data/home";

const PIC = "/assets/img/home/cost";
const WEEKS = 12;

// One project at a time: its button, the weeks on the tape measure and a
// receipt that comes out of the printer. The one before is torn off (`was`).
// All receipts are in the HTML.
export default function Receipt({ children }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(costRows.length);
  const [was, setWas] = useState(null);
  const list = useRef(null);
  const row = costRows[on];

  // Keep the chosen project in view when the row scrolls sideways (phones).
  useEffect(() => {
    const el = list.current;
    const tab = el.children[on];
    if (el.scrollWidth > el.clientWidth) el.scrollTo({ left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  const change = (move) => {
    setWas(on);
    move();
  };

  return (
    <div ref={box} className={`ct-box${seen ? " is-seen" : ""}`}>
      <div className="ct-words">
        {children}
        <div className="ct-types">
          <div ref={list} role="group" aria-label="Kind of project">
            {costRows.map((r, i) => (
              <button key={r.key} type="button" aria-pressed={i === on} onClick={() => (i === on ? setPlay(false) : change(() => pick(i)))}>
                <Icon name={r.icon} size={19} /> {r.type}
                {i === on && play ? <i key={on} className="ct-timer" onAnimationEnd={() => change(next)} /> : null}
              </button>
            ))}
            <PlayButton play={play} setPlay={setPlay} what="the projects" />
          </div>
        </div>
        <div className="ct-tape" style={{ "--from": row.from / WEEKS, "--to": row.to / WEEKS }} aria-hidden="true">
          <p key={on}>
            Usual time <b>{`${row.from} to ${row.to} weeks`}</b>
          </p>
          <div className="ct-blade">
            {Array.from({ length: WEEKS }, (_, i) => (
              <span key={i} className={i >= row.from && i < row.to ? "is-in" : undefined}>
                {i + 1}
              </span>
            ))}
          </div>
          <Image className="ct-case" src={`${PIC}/tape.webp`} alt="" width={407} height={480} sizes="170px" />
        </div>
      </div>

      <div className="ct-till">
        <div className="ct-paper">
          {costRows.map((r, i) => (
            <article key={r.key} className={i === on ? "is-on" : i === was ? "is-was" : undefined} inert={i !== on}>
              <h3>{r.type}</h3>
              <p>What moves the price</p>
              <dl>
                {r.drivers.map(([name, note]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{note}</dd>
                  </div>
                ))}
                <div className="is-time">
                  <dt>Usual time</dt>
                  <dd>{`${r.from} to ${r.to} weeks`}</dd>
                </div>
                <div className="is-total">
                  <dt>Total</dt>
                  <dd>One fixed price, in writing</dd>
                </div>
              </dl>
              <i className="ct-code" aria-hidden="true" />
              <div className="ct-links">
                <Link className="hx-btn" href={`/get-a-quote?type=${r.key}`}>
                  Get my price <Icon name="arrowRight" size={18} />
                </Link>
                <Link className="ct-guide" href={r.href}>
                  {r.link}
                </Link>
              </div>
            </article>
          ))}
        </div>
        <Image className="ct-printer" src={`${PIC}/printer.webp`} alt="" width={1100} height={462} sizes="(max-width: 700px) 92vw, 540px" />
      </div>
    </div>
  );
}
