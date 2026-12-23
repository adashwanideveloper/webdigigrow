"use client";

import Image from "next/image";
import Link from "next/link";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

// Industry photos side by side (stacked on phones). One is open at a time.
export default function Strips({ items }) {
  const { box, on, play, seen, setPlay, show, next, pick } = useAuto(items.length);
  return (
    <div ref={box} className={`wd-strips${seen ? " is-seen" : ""}`}>
      <ul>
        {items.map((s, i) => (
          <li key={s.key} className={i === on ? "is-on" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}>
            <Image src={`/assets/img/home/tech/${s.photo}.webp`} alt={s.alt} width={1024} height={768} sizes="(max-width: 900px) 92vw, 620px" />
            <button type="button" aria-expanded={i === on} aria-controls={`industry-${s.key}`} onClick={() => pick(i)}>
              <Icon name={s.icon} size={22} />
              <span>{s.name}</span>
              {i === on && play ? <i className="wd-timer" onAnimationEnd={next} /> : null}
            </button>
            {i === on ? <PlayButton play={play} setPlay={setPlay} what="the industries" /> : null}
            <div id={`industry-${s.key}`} className="wd-strips__body">
              <h3>{s.name}</h3>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={17} /> {p}
                  </li>
                ))}
              </ul>
              <Link href={s.href}>
                {s.cta} <Icon name="arrowRight" size={17} />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
