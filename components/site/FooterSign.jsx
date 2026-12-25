"use client";

import { useEffect, useRef } from "react";

// The big letters at the end of the page. Adds .is-live while they can be seen,
// so the light and the van move only then.
export default function FooterSign({ children }) {
  const box = useRef(null);
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => entry.target.classList.toggle("is-live", entry.isIntersecting));
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);
  return (
    <div ref={box} className="ft-sign" aria-hidden="true">
      {children}
    </div>
  );
}
