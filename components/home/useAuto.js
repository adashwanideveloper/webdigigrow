"use client";

import { useEffect, useRef, useState } from "react";

// Shared by the tabs, strips and carousel on the home page. `seen` is true
// while the element crosses the middle of the screen; `play` is the visitor's
// choice. The clock is a CSS animation on a small line in the chosen button, so
// hover and keyboard focus pause it in CSS, and its end calls next(). With
// reduced motion the animation never runs, so nothing moves by itself.
export default function useAuto(count) {
  const box = useRef(null);
  const [on, setOn] = useState(0);
  const [play, setPlay] = useState(true);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { rootMargin: "-20% 0px" });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const show = (i) => setOn((i + count) % count);
  return {
    box,
    on,
    play,
    seen,
    setPlay,
    show,
    next: () => show(on + 1),
    // A choice made by the visitor stops the slideshow.
    pick: (i) => {
      show(i);
      setPlay(false);
    }
  };
}
