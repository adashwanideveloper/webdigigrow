"use client";

// Pause and play for anything that moves by itself. While it plays, a circle
// fills up round the button; when it is full, `onEnd` shows the next item.
// `turn` changes with every item and starts the circle again. How long it
// takes: --wait in the section's styles (styles/homepage.css, .wd-ring).
export default function PlayButton({ play, setPlay, what, turn, onEnd }) {
  return (
    <button type="button" className="wd-play" onClick={() => setPlay(!play)} aria-label={`${play ? "Pause" : "Play"} ${what}`}>
      {play && onEnd ? <i key={turn} className="wd-ring" onAnimationEnd={onEnd} aria-hidden="true" /> : null}
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d={play ? "M7 4h4v16H7zM13 4h4v16h-4z" : "M7 4l13 8-13 8z"} fill="currentColor" />
      </svg>
    </button>
  );
}
