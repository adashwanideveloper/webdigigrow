"use client";

import Image from "next/image";
import { useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

const PIC = "/assets/img/home/faqs";
const tones = ["red", "yellow", "violet", "orange", "pink", "green", "turquoise", "lime", "red", "violet"];

// Opening a question turns the knob; its ball drops out and rolls to the
// answer. The list is plain <details>, so it also works without JavaScript. It
// moves on by itself on wide screens only (styles/faqs.css): on a phone the
// text would jump while somebody reads.
export default function GumballMachine({ items, hours, children }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(items.length);
  const [turns, setTurns] = useState(0);
  const open = (move) => {
    setTurns(turns + 1);
    move();
  };

  return (
    <div ref={box} className={`fq-box${seen ? " is-seen" : ""}`}>
      <div className="fq-words">
        {children}
        <p className="fq-hours">
          <Icon name="clock" size={18} /> {hours} <PlayButton play={play} setPlay={setPlay} what="the questions" />
        </p>
      </div>

      <div className={`fq-machine is-turn-${turns % 2}`} aria-hidden="true">
        <Image src={`${PIC}/gumballs.webp`} alt="" width={760} height={1313} sizes="(max-width: 1000px) 220px, 330px" />
        <Image className="fq-knob" src={`${PIC}/knob.webp`} alt="" width={200} height={200} sizes="100px" style={{ rotate: `${turns * 180}deg` }} />
        <Image key={turns} className="fq-ball" src={`${PIC}/ball-${tones[on]}.webp`} alt="" width={160} height={160} sizes="80px" />
      </div>

      <div className="fq-list">
        {items.map(([q, a], i) => (
          <details key={q} name="home-faq" open={i === on} className={`tone-${tones[i]}`}>
            <summary
              onClick={(event) => {
                event.preventDefault();
                if (i === on) setPlay(false);
                else open(() => pick(i));
              }}
            >
              <Image src={`${PIC}/ball-${tones[i]}.webp`} alt="" width={160} height={160} sizes="34px" />
              <span>{q}</span>
              <Icon name="plus" size={20} />
            </summary>
            <p>{a}</p>
            {i === on && play ? <i key={on} className="fq-timer" onAnimationEnd={() => open(next)} /> : null}
          </details>
        ))}
      </div>
    </div>
  );
}
