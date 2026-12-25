"use client";

import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

// Nine services side by side, like bright books on a shelf. One is always
// open; the next slides open by itself until the visitor takes over. On
// phones the books lie on top of each other and wait to be opened. Every text is in the HTML.
export default function ServiceShelf({ items }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(items.length);

  // On phones the service above closes as this one opens, which moves the
  // page; bring the chosen name back under the header.
  const open = (i, event) => {
    const name = event.currentTarget;
    pick(i);
    if (window.matchMedia("(max-width: 1100px)").matches) {
      setTimeout(() => {
        const { top } = name.getBoundingClientRect();
        if (top < 70 || top > window.innerHeight * 0.6) name.scrollIntoView({ block: "start", behavior: "smooth" });
      }, 420);
    }
  };

  return (
    <div ref={box} className={`sv-shelf${seen ? " is-seen" : ""}`} style={{ "--closed": items.length - 1 }}>
      <ul>
        {items.map((s, i) => (
          <li key={s.key} className={`tone-${s.tone}${i === on ? " is-open" : ""}`} style={{ "--wall": `url(/assets/img/home/services/wall-${s.tone}.webp)`, "--at": `${(i * 37) % 100}%` }}>
            <h3>
              <button type="button" id={`service-${s.key}-name`} aria-expanded={i === on} aria-controls={`service-${s.key}`} onClick={(event) => open(i, event)}>
                <span className="sv-icon">
                  <Icon name={s.icon} size={21} />
                </span>
                <b>{s.name}</b>
                <span className="sv-plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={`service-${s.key}`} role="region" aria-labelledby={`service-${s.key}-name`} className="sv-open" inert={i !== on}>
              <div className="sv-inner">{s.panel}</div>
            </div>
            {i === on && play ? <i key={on} className="sv-timer" onAnimationEnd={next} /> : null}
          </li>
        ))}
      </ul>
      <div className="sv-bar">
        <p>
          <b>{String(on + 1)}</b> of {items.length}
        </p>
        <PlayButton play={play} setPlay={setPlay} what="the services" />
        <button type="button" className="sv-step" aria-label="Previous service" onClick={() => pick(on - 1)}>
          <Icon name="arrowRight" size={20} />
        </button>
        <button type="button" className="sv-step" aria-label="Next service" onClick={() => pick(on + 1)}>
          <Icon name="arrowRight" size={20} />
        </button>
      </div>
    </div>
  );
}
