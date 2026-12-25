"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";
import { MAIN_TITLE } from "@/data/banners";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { festivalOn, festivals } from "@/lib/festivals";

// The stage of the hero: one banner for each thing we build, each with its own
// words, photograph and moving software. During a festival its banner comes
// first. The next banner opens as a growing circle over the last one. The
// clock is a CSS animation (styles/hero.css), see useAuto.js. All words are in
// the HTML; without JavaScript the first banner stays.

// Repeatable "random" numbers, so server and browser agree.
const spread = (i, k) => ((i * k + 7) % 101) / 101;

function Falling({ kind }) {
  return (
    <div className={`hx-falling is-${kind}`}>
      {Array.from({ length: 34 }, (_, i) => (
        <i key={i} style={{ "--x": spread(i, 37), "--s": spread(i, 53), "--t": spread(i, 71), "--n": i % 5 }} />
      ))}
    </div>
  );
}

// The words of one banner. The page always has exactly one H1: the title of the
// first service, or the small line above the wishes while a festival is on.
function Words({ b, festival }) {
  const Title = b.festiveTitle && !festival ? "h1" : "h2";
  return (
    <div className="hx-front">
      {b.rating ? (
        <a className="hx-chip" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="google" size={17} /> <b>{business.googleRating.toFixed(1)}</b>
          <span className="hx-stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Icon key={i} name="star" size={15} />
            ))}
          </span>
          rated by clients on Google
        </a>
      ) : b.festive ? (
        <h1 className="hx-chip">{MAIN_TITLE}</h1>
      ) : (
        <p className="hx-chip">{b.chip}</p>
      )}
      <Title className="hx-title">
        {b.wish ? <span>{b.wish} </span> : null}
        {b.festiveTitle && festival ? b.festiveTitle : b.title}
      </Title>
      <p className="hx-lead">{b.lead}</p>
      <ul className="hx-points">
        {b.points.map((t) => (
          <li key={t}>
            <Icon name="check" size={16} /> {t}
          </li>
        ))}
      </ul>
      <div className="hx-actions">
        <button type="button" className="hx-btn" data-quote>
          {b.button ?? "Get a free quote"} <Icon name="arrowRight" size={18} />
        </button>
        {b.link ? (
          <Link className="hx-btn is-line" href={b.link[1]}>
            {b.link[0]}
          </Link>
        ) : (
          <a className="hx-btn is-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={22} /> WhatsApp us
          </a>
        )}
      </div>
    </div>
  );
}

function useFestival(fromServer) {
  const [festival, setFestival] = useState(fromServer);
  useEffect(() => {
    // The page may have been built before the festival began, so the browser
    // checks the date again. ?festive=new-year shows a banner early.
    const asked = new URLSearchParams(window.location.search).get("festive");
    setFestival(asked && festivals.some((f) => f.key === asked) ? asked : festivalOn());
  }, []);
  return festival;
}

export default function HeroStage({ banners, festival: fromServer }) {
  const festival = useFestival(fromServer);
  const shown = [...banners.filter((b) => b.festive && b.key === festival), ...banners.filter((b) => !b.festive)];
  const { box, on: at, play, seen, setPlay, next, pick } = useAuto(shown.length);
  const on = Math.min(at, shown.length - 1);
  const [was, setWas] = useState(null);
  // The other photographs load after the page, so they never slow it down.
  const [rest, setRest] = useState(false);
  const list = useRef(null);

  useEffect(() => {
    const load = () => setRest(true);
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  // On phones the row of buttons scrolls sideways; keep the active one in view.
  useEffect(() => {
    const row = list.current;
    const tab = row.children[on];
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - 18, behavior: "smooth" });
  }, [on]);

  // The photograph and the floating things follow the mouse a little.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return undefined;
    const stage = box.current;
    let frame = 0;
    const move = (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = stage.getBoundingClientRect();
        stage.style.setProperty("--mx", (((event.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        stage.style.setProperty("--my", (((event.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    stage.addEventListener("pointermove", move, { passive: true });
    return () => {
      stage.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [box]);

  const change = (move) => {
    setWas(shown[on].key);
    move();
  };

  return (
    <section ref={box} className={`hx${seen ? " is-seen" : ""}`} data-live>
      <div className="hx-stage">
        {shown.map((b, i) => (
          <div key={b.key} className={`hx-scene tone-${b.tone}${i === on ? " is-on" : b.key === was ? " is-was" : ""}`} style={{ "--wall": `url(/assets/img/home/hero/${b.photo.replace("set-", "wall-")}.webp)` }} inert={i !== on}>
            {i === 0 || rest ? (
              <div className="hx-shot" style={{ "--focus": b.focus }} aria-hidden="true">
                <Image
                  src={`/assets/img/home/hero/${b.photo}.webp`}
                  alt=""
                  width={2048}
                  height={896}
                  quality={90}
                  preload={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  fetchPriority={i === 0 ? undefined : "low"}
                  decoding={i === 0 ? "sync" : "async"}
                  sizes="(max-width: 1000px) 210vw, 104vw"
                />
                {b.screens.map(([kind, place, software], n) => (
                  <div key={n} className={`hx-screen is-${kind}`} style={place}>
                    {software}
                  </div>
                ))}
                {b.floats.map(([name, x, y, size, depth], n) => (
                  <span key={name} className="hx-float" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, "--depth": depth, "--i": n }}>
                    <Image src={`/assets/img/home/hero/float-${name}.webp`} alt="" width={480} height={480} sizes="(max-width: 1000px) 22vw, 180px" loading="eager" />
                  </span>
                ))}
              </div>
            ) : null}
            {b.falling ? <Falling kind={b.falling} /> : null}
            <Words b={b} festival={festival} />
          </div>
        ))}
      </div>

      <div className="hx-tabs">
        <div ref={list} role="group" aria-label="What we build" style={{ "--count": shown.length }}>
          {shown.map((b, i) => (
            <button key={b.key} type="button" className={`tone-${b.tone}`} aria-pressed={i === on} onClick={() => change(() => pick(i))}>
              <b>{b.tab}</b>
              <small>{b.note}</small>
              {i === on && play ? <i key={b.key} className="hx-timer" onAnimationEnd={() => change(next)} /> : null}
            </button>
          ))}
        </div>
        <PlayButton play={play} setPlay={setPlay} what="the banners" />
      </div>
    </section>
  );
}
