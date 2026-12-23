"use client";

import { useState } from "react";
import TechMark from "@/components/home/TechMark";

// Every technology on one board. A filter dims the rest, so nothing jumps.
export default function TechGrid({ groups, items, children }) {
  const [group, setGroup] = useState("all");
  return (
    <>
      <div className="wd-filters" role="group" aria-label="Show technologies for">
        {groups.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={group === id} onClick={() => setGroup(id)}>
            {label} <small>{id === "all" ? items.length : items.filter((t) => t.group === id).length}</small>
          </button>
        ))}
      </div>
      <ul className="wd-tech" data-filter={group} data-live>
        {items.map((t, i) => (
          <li key={t.id} className={group === "all" || group === t.group ? undefined : "is-off"} style={{ "--c": t.color, "--i": i }}>
            <TechMark t={t} size={34} />
            {t.label}
          </li>
        ))}
        {children}
      </ul>
    </>
  );
}
