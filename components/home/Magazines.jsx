"use client";

import Image from "next/image";
import Link from "next/link";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

// One magazine lies open, the others show their covers. On wide screens the
// cover turns round its spine; on small ones the three covers stand above the
// pages of the chosen one. All words are in the HTML.
export default function Magazines({ items, children }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(items.length);
  return (
    <div ref={box} className={`gd-box${seen ? " is-seen" : ""}`}>
      <div className="gd-head">
        {children}
        <PlayButton play={play} setPlay={setPlay} what="the magazines" />
      </div>
      <div className="gd-shelf">
        {items.map((g, i) => (
          <article key={g.slug} className={`tone-${g.tone}${i === on ? " is-on" : ""}`} style={{ "--i": i, "--photo": `url(/assets/img/home/guides/cover-${g.photo}.webp)` }}>
            <div className="gd-page" inert={i !== on}>
              <small>{g.tag}</small>
              <h3>
                <Link href={`/blog/${g.slug}`}>{g.title}</Link>
              </h3>
              <p>Inside this guide</p>
              <ul>
                {g.inside.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Link className="hx-btn" href={`/blog/${g.slug}`} aria-label={`Read the guide: ${g.title}`}>
                Read the guide <Icon name="arrowRight" size={18} />
              </Link>
              {i === on && play ? <i key={on} className="gd-timer" onAnimationEnd={next} /> : null}
            </div>
            <div className="gd-cover">
              <div className="gd-back" inert={i !== on}>
                <p>{g.excerpt}</p>
              </div>
              <button type="button" className="gd-front" aria-pressed={i === on} onClick={() => pick(i)}>
                <Image src={`/assets/img/home/guides/cover-${g.photo}.webp`} alt="" width={768} height={1024} sizes="(max-width: 1230px) 33vw, 300px" />
                <b>{g.cover}</b>
                <span>{g.lines}</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
