"use client";

import { useEffect, useRef } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

// Tabs that move on by themselves until the visitor takes over. The panels are
// rendered on the server and stacked in one grid cell, so the section keeps
// its height when the tab changes and all text is in the HTML.
export default function Tabs({ id, label, tabs, panels, className = "" }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(tabs.length);
  const list = useRef(null);
  const moved = useRef(false);

  // Keep the active tab visible when the row scrolls sideways (phones).
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    const row = list.current;
    const tab = row.children[on];
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2 });
  }, [on]);

  const onKeyDown = (event) => {
    const last = tabs.length - 1;
    const to = { ArrowRight: on + 1, ArrowDown: on + 1, ArrowLeft: on - 1, ArrowUp: on - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const i = (to + tabs.length) % tabs.length;
    pick(i);
    list.current.children[i].focus();
  };

  return (
    <div ref={box} className={`wd-tabs ${className}${seen ? " is-seen" : ""}`}>
      <div className="wd-tabs__bar">
        <div ref={list} role="tablist" aria-label={label} className="wd-tabs__list" onKeyDown={onKeyDown}>
          {tabs.map((t, i) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`${id}-tab-${t.key}`}
              aria-controls={`${id}-${t.key}`}
              aria-selected={i === on}
              tabIndex={i === on ? 0 : -1}
              className={t.tone ? `is-${t.tone}` : undefined}
              onClick={() => pick(i)}
            >
              <span className="wd-tabs__icon">
                <Icon name={t.icon} size={20} />
              </span>
              {t.name}
              {i === on && play ? <i className="wd-timer" onAnimationEnd={next} /> : null}
            </button>
          ))}
        </div>
        <PlayButton play={play} setPlay={setPlay} what="the slideshow" />
      </div>
      <div className="wd-tabs__panels">
        {panels.map((panel, i) => (
          <div
            key={tabs[i].key}
            role="tabpanel"
            id={`${id}-${tabs[i].key}`}
            aria-labelledby={`${id}-tab-${tabs[i].key}`}
            className={i === on ? `is-on${seen ? " is-live" : ""}` : undefined}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}
