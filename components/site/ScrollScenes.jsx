"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Ties elements to the scroll position by writing numbers; the CSS draws.
//   data-scene="pin"   tall section with a sticky child: --p runs 0 to 1 while
//                      it is stuck. data-steps="6" also writes data-step.
//   data-scene="read"  --p runs 0 to 1 as the element crosses the screen.
// Visitors who prefer reduced motion get plain sections instead.
const clamp = (n) => Math.min(1, Math.max(0, n));

export default function ScrollScenes() {
  const pathname = usePathname();

  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll("[data-scene]"));
    if (!scenes.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const live = new Set(scenes);
    let frame = 0;

    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const reads = Array.from(live, (el) => {
        const box = el.getBoundingClientRect();
        return [el, el.dataset.scene === "pin" ? clamp(-box.top / Math.max(1, box.height - vh)) : clamp((vh - box.top) / (box.height + vh * 0.35))];
      });
      reads.forEach(([el, p]) => {
        el.style.setProperty("--p", p.toFixed(4));
        const steps = Number(el.dataset.steps);
        if (steps) {
          const step = String(Math.min(steps - 1, Math.floor(p * steps)));
          if (el.dataset.step !== step) el.dataset.step = step;
        }
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? live.add(e.target) : live.delete(e.target)));
        queue();
      },
      { rootMargin: "25% 0px" }
    );
    scenes.forEach((el) => observer.observe(el));
    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);

  return null;
}
