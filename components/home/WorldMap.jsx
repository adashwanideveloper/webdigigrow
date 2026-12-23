import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { regionPath } from "@/data/regions";
import { MAP_W, project, worldDotsPath } from "@/lib/worldDots";

// Dotted world map with routes from Delhi to the countries that have a page.
// The far north and south are cropped away.
const TOP = 7;
const H = 116;
const at = (lon, lat) => {
  const [x, y] = project(lon, lat);
  return [x, y - TOP];
};
const hub = at(77.2, 28.6);

const places = [
  ["Canada", "Toronto", -79.4, 43.7, "canada", "above"],
  ["USA", "New York", -74, 40.7, "usa", "below"],
  ["UK", "London", -0.1, 51.5, "uk", "left"],
  ["Germany", "Berlin", 13.4, 52.5, "germany", "above"],
  ["UAE", "Dubai", 55.3, 25.2, "uae", "below"],
  ["Australia", "Sydney", 151.2, -33.9, "australia", "above"]
];

function arc([x1, y1], [x2, y2]) {
  const lift = Math.hypot(x2 - x1, y2 - y1) * 0.3;
  const n = (v) => Math.round(v * 10) / 10;
  return `M${n(x1)} ${n(y1)}Q${n((x1 + x2) / 2)} ${n((y1 + y2) / 2 - lift)} ${n(x2)} ${n(y2)}`;
}

const spot = ([x, y]) => ({ left: `${((x / MAP_W) * 100).toFixed(2)}%`, top: `${((y / H) * 100).toFixed(2)}%` });

export default function WorldMap() {
  return (
    <div className="wd-map" data-live>
      <svg viewBox={`0 0 ${MAP_W} ${H}`} aria-hidden="true">
        <path className="wd-map__land" d={worldDotsPath()} transform={`translate(0 ${-TOP})`} />
        {places.map(([name, , lon, lat], i) => {
          const to = at(lon, lat);
          const path = arc(hub, to);
          return (
            <g key={name} style={{ "--i": i }}>
              <path className="wd-map__arc" d={path} pathLength="1" />
              <path className="wd-map__pulse" d={path} pathLength="1" />
              <circle className="wd-map__ring" cx={to[0]} cy={to[1]} r="2.6" />
              <circle className="wd-map__pin" cx={to[0]} cy={to[1]} r="1.5" />
            </g>
          );
        })}
        <circle className="wd-map__ring is-hub" cx={hub[0]} cy={hub[1]} r="4.4" />
        <circle className="wd-map__hub" cx={hub[0]} cy={hub[1]} r="2.3" />
      </svg>
      <span className="wd-map__label is-hub" style={spot(hub)}>
        <Icon name="mapPin" size={15} /> Delhi
      </span>
      {places.map(([name, city, lon, lat, slug, side]) => (
        <Link key={slug} href={regionPath(slug)} className={`wd-map__label is-${side}`} style={spot(at(lon, lat))}>
          <b>{name}</b> <small>{city}</small>
        </Link>
      ))}
    </div>
  );
}
