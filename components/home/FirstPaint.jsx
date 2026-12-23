"use client";

// Makes the first paint of a new visit fast, mostly on phones. The class
// .is-fresh lets the browser lay out the sections below the screen later,
// using rough heights until they come near (see homepage.css).
//
// Going back, reloading or opening a #link needs the real heights, or the
// visitor lands in the wrong section, so those never get the class. Neither
// does moving around inside the site, because React does not run this script.
//
// The pattern is from the Next.js guide "Preventing flash before hydration":
// the browser runs the script while it reads the page, and the text/plain type
// on the client keeps React from warning about it.
const script =
  'performance.getEntriesByType("navigation")[0]?.type==="navigate"&&!location.hash&&document.currentScript.parentElement.classList.add("is-fresh")';

export default function FirstPaint() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
