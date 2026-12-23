"use client";

import { useEffect } from "react";

// Two small jobs for the home page; the CSS does the drawing.
//   data-live  gets .is-live while it is on screen, so its animations play
//              when they can be seen and rest when they cannot.
//   data-tilt  gets --rx and --ry (-1 to 1) from the mouse.
export default function HomeMotion() {
  useEffect(() => {
    const live = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.intersectionRatio >= 0.12) e.target.classList.add("is-live");
          else if (!e.isIntersecting) e.target.classList.remove("is-live");
        }),
      { threshold: [0, 0.12] }
    );
    document.querySelectorAll("[data-live]").forEach((el) => live.observe(el));

    const tilt = document.querySelector("[data-tilt]");
    const area = tilt?.closest("section");
    let frame = 0;
    const move = (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = area.getBoundingClientRect();
        tilt.style.setProperty("--ry", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
        tilt.style.setProperty("--rx", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
      });
    };
    const mouse = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;
    if (area && mouse) area.addEventListener("pointermove", move, { passive: true });
    return () => {
      live.disconnect();
      cancelAnimationFrame(frame);
      area?.removeEventListener("pointermove", move);
    };
  }, []);

  return null;
}
