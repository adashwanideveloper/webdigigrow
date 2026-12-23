"use client";

import { useEffect, useRef, useState } from "react";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

// A sideways list that scrolls natively (touch, trackpad, keyboard), with
// buttons, a progress line and a slow auto-advance.
export default function Rail({ label, count, children }) {
  const { box, play, seen, setPlay } = useAuto(count);
  const row = useRef(null);
  const [at, setAt] = useState({ start: true, end: false });
  // Changes after every automatic step, which restarts the timer.
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const el = row.current;
    let frame = 0;
    const read = () => {
      frame = 0;
      const room = el.scrollWidth - el.clientWidth;
      box.current.style.setProperty("--view", el.clientWidth / el.scrollWidth);
      box.current.style.setProperty("--at", room > 0 ? el.scrollLeft / room : 0);
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft > room - 8;
      setAt((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    // Reports once when the list is first laid out, then on every resize.
    const size = new ResizeObserver(queue);
    size.observe(el);
    el.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      el.removeEventListener("scroll", queue);
    };
  }, [box]);

  const move = (dir) => {
    const el = row.current;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    el.scrollTo({ left: dir > 0 && at.end ? 0 : el.scrollLeft + dir * step });
  };
  const press = (dir) => {
    setPlay(false);
    move(dir);
  };

  return (
    <div ref={box} className={`wd-rail${seen ? " is-seen" : ""}`} role="group" aria-label={label}>
      <ul ref={row} tabIndex={0} aria-label={label} onPointerDown={() => setPlay(false)}>
        {children}
      </ul>
      <div className="wd-rail__bar">
        <span className="wd-rail__track">
          <i />
        </span>
        {play ? (
          <i
            key={turn}
            className="wd-timer"
            onAnimationEnd={() => {
              move(1);
              setTurn(turn + 1);
            }}
          />
        ) : null}
        <PlayButton play={play} setPlay={setPlay} what="the carousel" />
        <button type="button" onClick={() => press(-1)} disabled={at.start} aria-label="Previous">
          <Icon name="arrowRight" size={20} />
        </button>
        <button type="button" onClick={() => press(1)} disabled={at.end} aria-label="Next">
          <Icon name="arrowRight" size={20} />
        </button>
      </div>
    </div>
  );
}
