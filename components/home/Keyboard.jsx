"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import TechMark from "@/components/home/TechMark";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";
import { tech, techGroups } from "@/data/tech";

const PIC = "/assets/img/home/keyboard";
const toneOf = Object.fromEntries(techGroups.map((g) => [g.id, g.tone]));
const cap = (tone) => ({ "--cap": `url(${PIC}/cap-${tone}.webp)` });

// A keyboard whose keys are the tools we work with. A group lights its own
// keys, and the small screen says what they are for; pointing at a key, or
// reaching it with the arrow keys, shows that tool. All words are in the HTML.
export default function Keyboard() {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(techGroups.length);
  const [hot, setHot] = useState(null);
  const [stop, setStop] = useState(0); // the one key that Tab reaches
  const list = useRef(null);
  const keys = useRef(null);
  const group = techGroups[on].id;
  const tool = hot === null ? null : tech[hot];

  // Keep the active group in view when the row scrolls sideways (phones).
  useEffect(() => {
    const row = list.current;
    const tab = row.children[on];
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  const walk = (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step || hot === null) return;
    event.preventDefault();
    keys.current.children[(hot + step + tech.length) % tech.length].firstElementChild.focus();
  };

  return (
    <div ref={box} className={`kb-board${seen ? " is-seen" : ""}`}>
      <div className="kb-top">
        <div className="kb-screen">
          {techGroups.map((g, i) => (
            <div key={g.id} className={`tone-${g.tone}${i === on && !tool ? " is-on" : ""}`}>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
          ))}
          {tool ? (
            <div key={tool.id} className={`is-on is-tool tone-${toneOf[tool.group]}`} aria-hidden="true">
              <TechMark t={tool} size={40} />
              <div>
                <b>{tool.label}</b>
                <p>{tool.use}</p>
              </div>
            </div>
          ) : null}
        </div>
        <button type="button" className="kb-knob" onClick={() => pick(on + 1)} aria-label="Next group">
          <Image src={`${PIC}/knob.webp`} alt="" width={312} height={312} sizes="96px" style={{ rotate: `${on * 45 - 90}deg` }} />
        </button>
      </div>

      <div ref={list} className="kb-groups" role="group" aria-label="Show technologies for">
        {techGroups.map((g, i) => (
          <button key={g.id} type="button" className={`kb-cap tone-${g.tone}`} style={cap(i === on ? g.tone : "white")} aria-pressed={i === on} onClick={() => pick(i)}>
            <span>
              {g.label} <small>{g.id === "all" ? tech.length : tech.filter((t) => t.group === g.id).length}</small>
            </span>
            {i === on && play ? <i key={on} className="kb-timer" onAnimationEnd={next} /> : null}
          </button>
        ))}
      </div>

      <div className="kb-plate">
        <ul ref={keys} onKeyDown={walk} onPointerLeave={() => setHot(null)} onBlur={() => setHot(null)}>
          {tech.map((t, i) => {
            const lit = group === "all" || group === t.group;
            return (
              <li key={t.id} className={`tone-${toneOf[t.group]}${lit ? " is-lit" : ""}`} style={{ "--i": group === "all" ? (i % 15) + Math.floor(i / 15) * 2 : tech.filter((x, n) => x.group === t.group && n < i).length * 2 }}>
                <button
                  type="button"
                  className="kb-cap"
                  style={cap(toneOf[t.group])}
                  tabIndex={i === stop ? 0 : -1}
                  onPointerEnter={() => setHot(i)}
                  onFocus={() => {
                    setHot(i);
                    setStop(i);
                  }}
                  onClick={() => {
                    setPlay(false);
                    setHot(i);
                  }}
                >
                  <i className="kb-cap" style={cap("ink")} />
                  <span>
                    <TechMark t={t} size={28} />
                    {t.id === "woocommerce" ? (
                      <span>
                        Woo
                        <wbr />
                        Commerce
                      </span>
                    ) : (
                      t.label
                    )}
                    <span className="sr-only">: {t.use}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" className="kb-cap kb-enter tone-white" style={cap("white")} data-quote>
          <span>
            Get a free quote
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M20 5v8H5M10 8l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
        <div className="kb-last">
          <div className="kb-cap" style={cap("white")}>
            <PlayButton play={play} setPlay={setPlay} what="the keyboard" />
          </div>
          <Link className="kb-cap kb-space" style={cap("white")} href="/custom-software-development">
            <span>
              Something else in use? We connect to it <Icon name="arrowRight" size={19} />
            </span>
          </Link>
          <button type="button" className="kb-cap is-back" style={cap("white")} onClick={() => pick(on - 1)} aria-label="Previous group">
            <span>
              <Icon name="arrowRight" size={20} />
            </span>
          </button>
          <button type="button" className="kb-cap" style={cap("white")} onClick={() => pick(on + 1)} aria-label="Next group, arrow key">
            <span>
              <Icon name="arrowRight" size={20} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
