"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades [data-reveal] elements in as they scroll into view. Elements already
// on screen when the page loads are left alone, so the first paint never
// changes. Reduced-motion users and old browsers see everything at once.
// Positions come from the observer, never from measuring, so sections the
// browser has not laid out yet (content-visibility) stay that way.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]:not(.is-shown)"));
    if (!nodes.length) return undefined;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((n) => n.classList.add("is-shown"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, boundingClientRect: box }) => {
          // Something already peeking over the bottom edge must not fade out.
          const seen = isIntersecting || (box.height > 0 && box.top < window.innerHeight);
          target.classList.toggle("is-pending", !seen);
          if (seen) {
            target.classList.add("is-shown");
            observer.unobserve(target);
          }
        });
      },
      // The huge top margin counts everything above the screen as seen, so a
      // fast scroll can never leave a blank section behind.
      { rootMargin: "100000px 0px -6% 0px", threshold: 0.05 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
