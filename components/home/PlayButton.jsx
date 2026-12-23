"use client";

// Pause and play for anything that moves by itself.
export default function PlayButton({ play, setPlay, what }) {
  return (
    <button type="button" className="wd-play" onClick={() => setPlay(!play)} aria-label={`${play ? "Pause" : "Play"} ${what}`}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d={play ? "M7 4h4v16H7zM13 4h4v16h-4z" : "M7 4l13 8-13 8z"} fill="currentColor" />
      </svg>
    </button>
  );
}
