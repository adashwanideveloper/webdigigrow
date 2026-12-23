import { LOGOS } from "@/data/tech";

// A technology logo from the shared sprite, or its letters when it has none.
export default function TechMark({ t, size = 24 }) {
  return t.logo ? (
    <svg viewBox={t.wide ? "0 5 24 14" : "0 0 24 24"} width={t.wide ? size * 1.7 : size} height={size} fill="currentColor" overflow="visible" aria-hidden="true">
      <use href={`${LOGOS}#${t.logo}`} width="24" height="24" />
    </svg>
  ) : (
    <b className="wd-mono" style={{ height: size }} aria-hidden="true">
      {t.mono}
    </b>
  );
}
