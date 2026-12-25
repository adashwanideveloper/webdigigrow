"use client";

import { useEffect } from "react";

// Two small jobs for the home page; the CSS does the drawing.
//   data-live  gets .is-live while it is on screen, so its animations play
//              when they can be seen and rest when they cannot.
//   pictures   of a section load when it is one and a half screens away. The
//              browser alone would wait longer, because sections far below
//              are not laid out yet (.is-fresh, see FirstPaint.jsx).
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

    const near = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          near.unobserve(e.target);
          e.target.querySelectorAll('img[loading="lazy"]').forEach((img) => {
            if (!img.closest("[inert]")) img.loading = "eager";
          });
        }),
      { rootMargin: "150% 0px" }
    );
    document.querySelectorAll(".wd > section").forEach((el) => near.observe(el));

    return () => {
      live.disconnect();
      near.disconnect();
    };
  }, []);

  return null;
}
