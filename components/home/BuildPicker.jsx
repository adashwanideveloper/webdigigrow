"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { buildOptions } from "@/data/home";

// "What do you want to build?": tabs on the left, the chosen project on the
// right, with a link to its page and to the planner with it ticked.
// Arrow keys move between tabs, as screen-reader users expect.
export default function BuildPicker() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const item = buildOptions[active];

  function onKey(event) {
    const last = buildOptions.length - 1;
    let next = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="hp-picker">
      <div className="hp-picker__tabs" role="tablist" aria-label="Project types" aria-orientation="vertical" onKeyDown={onKey}>
        {buildOptions.map((o, i) => (
          <button
            key={o.key}
            ref={(el) => (tabs.current[i] = el)}
            type="button"
            role="tab"
            id={`hp-tab-${o.key}`}
            aria-selected={i === active}
            aria-controls="hp-picker-panel"
            tabIndex={i === active ? 0 : -1}
            className="hp-picker__tab"
            onClick={() => setActive(i)}
          >
            <Icon name={o.icon} size={18} />
            {o.tab}
          </button>
        ))}
      </div>

      <div className="hp-picker__panel" role="tabpanel" id="hp-picker-panel" aria-labelledby={`hp-tab-${item.key}`} key={item.key}>
        <span className="hp-picker__icon">
          <Icon name={item.icon} size={26} />
        </span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <ul className="hp-picker__features">
          {item.features.map((f) => (
            <li key={f}>
              <Icon name="check" size={15} /> {f}
            </li>
          ))}
        </ul>
        <dl className="hp-picker__facts">
          <div>
            <dt>Typical timeline</dt>
            <dd>{item.timeline}</dd>
          </div>
          <div>
            <dt>Best for</dt>
            <dd>{item.bestFor}</dd>
          </div>
        </dl>
        <div className="hp-picker__actions">
          <Link className="btn btn--grad" href={`/get-a-quote?type=${item.key}`}>
            Plan this project <Icon name="arrowRight" size={16} />
          </Link>
          <Link className="hp-link" href={item.href}>
            Learn more <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
