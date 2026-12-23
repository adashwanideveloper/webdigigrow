"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades [data-reveal] elements in as they scroll into view. Elements already
// on screen when the page loads are left alone, so the first paint never
// changes. Reduced-motion users and old browsers see everything at once.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]:not(.is-shown)"));
    if (!nodes.length) return undefined;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((n) => n.classList.add("is-shown"));
      return undefined;
    }

    const show = (node) => {
      node.classList.remove("is-pending");
      node.classList.add("is-shown");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      // The huge top margin counts everything above the screen as seen, so a
      // fast scroll can never leave a blank section behind.
      { rootMargin: "100000px 0px -6% 0px", threshold: 0.05 }
    );

    const fold = window.innerHeight;
    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top < fold) {
        node.classList.add("is-shown");
      } else {
        node.classList.add("is-pending");
        observer.observe(node);
      }
    });

    // Safety net: never leave content hidden if an observer callback is missed.
    const timer = window.setTimeout(() => document.querySelectorAll("[data-reveal].is-pending").forEach(show), 6000);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
