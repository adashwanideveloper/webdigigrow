"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";
import { firstSteps } from "@/data/home";

const PIC = "/assets/img/home/signpost";

// Which sign fits the visitor's own words best; null when none does. Every
// entry in words is the beginning of a word ("enquir"), or a whole one when it
// ends in a space ("app ", so that WhatsApp does not count as an app).
function guess(text) {
  const said = ` ${text.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, " ")} `;
  const points = firstSteps.map((s) => s.words.filter((w) => said.includes(` ${w}`)).length);
  const best = Math.max(...points);
  return best ? points.indexOf(best) : null;
}

// Example problems type themselves into the box and the signpost points to a
// good first step. When the visitor writes, the signs follow their words and
// the button sends the message on WhatsApp. Nothing is stored or sent before.
export default function Signpost({ children }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(firstSteps.length);
  const [text, setText] = useState("");
  const field = useRef(null);
  const own = text.trim();
  const active = own ? guess(own) : on;

  useEffect(() => {
    const el = field.current;
    const say = firstSteps[on].say;
    if (!seen || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      el.placeholder = say;
      return undefined;
    }
    let n = 0;
    const timer = setInterval(() => {
      n += 1;
      el.placeholder = say.slice(0, n);
      if (n >= say.length) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, [on, seen]);

  const point = (i) => {
    setText("");
    pick(i);
  };

  return (
    <div ref={box} className={`fs-box${seen ? " is-seen" : ""}`}>
      <div className="fs-words">
        {children}
        <div className="fs-card">
          <label htmlFor="fs-problem">Your problem, in your own words</label>
          <textarea
            ref={field}
            id="fs-problem"
            rows={2}
            maxLength={600}
            placeholder={firstSteps[0].say}
            value={text}
            onChange={(e) => {
              setPlay(false);
              setText(e.target.value);
            }}
          />
          {play ? <i key={on} className="fs-timer" onAnimationEnd={next} /> : null}
          <div className="fs-steps" aria-live={own ? "polite" : "off"}>
            {firstSteps.map((s, i) => (
              <div key={s.key} className={`tone-${s.tone}${i === active ? " is-on" : ""}`} inert={i !== active}>
                <span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </span>
                <Link href={s.href} aria-label={s.cta}>
                  <Icon name="arrowRight" size={20} />
                </Link>
              </div>
            ))}
            {active === null ? (
              <div className="tone-yellow is-on">
                <span>
                  <b>Send it to us as it is</b>
                  <p>Our team reads it and replies with the simplest way to fix it.</p>
                </span>
              </div>
            ) : null}
          </div>
        </div>
        <div className="fs-actions">
          <a className="hx-btn is-wa" href={own ? whatsappLink(`Hi WebDigiGrow, this is my problem: ${own}`) : whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={22} /> Send on WhatsApp
          </a>
          <a className="hx-btn fs-call" href={`tel:${business.phone}`}>
            <Icon name="phone" size={19} /> {business.phoneDisplay}
          </a>
          <PlayButton play={play} setPlay={setPlay} what="the examples" />
        </div>
      </div>

      <div className="fs-scene">
        <Image className="fs-pole" src={`${PIC}/pole.webp`} alt="" width={171} height={1100} sizes="110px" />
        <Image className="fs-prop is-blocks" src="/assets/img/home/build/blocks.webp" alt="" width={480} height={480} sizes="200px" />
        <Image className="fs-prop is-rocket" src="/assets/img/home/build/rocket.webp" alt="" width={480} height={480} sizes="230px" />
        <div className="fs-signs" role="group" aria-label="Ways to start">
          {firstSteps.map((s, i) => (
            <button key={s.key} type="button" className={`tone-${s.tone}${i % 2 ? "" : " is-left"}`} aria-pressed={i === active} onClick={() => point(i)}>
              <Image src={`${PIC}/sign-${s.tone}.webp`} alt="" width={839} height={333} sizes="(max-width: 700px) 60vw, 380px" />
              <b>{s.sign}</b>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
