import Icon from "@/components/ui/Icon";
import { business } from "@/data/business";

// Schematic map of Delhi NCR: real city coordinates drawn to scale (10 units
// to a kilometre) with a ring every 10 km around the city the page is about.
// No streets or rivers are drawn, so nothing on it is made up.
const places = [
  { name: "Delhi", lon: 77.209, lat: 28.614, side: "left" },
  { name: "Gurugram", lon: 77.027, lat: 28.459, side: "below" },
  { name: "Noida", lon: 77.391, lat: 28.535, side: "right" },
  { name: "Ghaziabad", lon: 77.454, lat: 28.669, side: "right" },
  { name: "Faridabad", lon: 77.313, lat: 28.409, side: "below" },
  { name: "Greater Noida", lon: 77.504, lat: 28.474, side: "below" }
];
const W = 640;
const H = 480;
const toMap = ({ lon, lat }) => ({ x: Math.round(W / 2 + (lon - 77.265) * 978), y: Math.round(H / 2 - (lat - 28.543) * 1109) });

export default function NcrMap({ focus = "Delhi" }) {
  const pins = places.map((p) => ({ ...p, ...toMap(p) }));
  const main = pins.find((p) => p.name === focus) || pins[0];
  return (
    <div className="ncr" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`}>
        {[10, 20, 30, 40].map((km) => (
          <g key={km}>
            <circle className="ncr__ring" cx={main.x} cy={main.y} r={km * 10} />
            <text className="ncr__km" x={main.x} y={main.y - km * 10 - 6}>
              {km} km
            </text>
          </g>
        ))}
        {pins
          .filter((p) => p !== main)
          .map((p, i) => (
            <line key={p.name} pathLength="1" x1={main.x} y1={main.y} x2={p.x} y2={p.y} style={{ "--i": i }} />
          ))}
        {pins.map((p) => (
          <g key={p.name} className={p === main ? "ncr__pin is-main" : "ncr__pin"}>
            <circle cx={p.x} cy={p.y} r={p === main ? 14 : 9} />
            <text
              x={p.side === "left" ? p.x - 24 : p.side === "right" ? p.x + 18 : p.x}
              y={p.side === "below" ? p.y + 34 : p.y + 7}
              textAnchor={p.side === "left" ? "end" : p.side === "right" ? "start" : "middle"}
            >
              {p.name}
            </text>
          </g>
        ))}
      </svg>
      <p>
        <Icon name="clock" size={18} /> Open {business.hoursLabel}. Replies the same working day.
      </p>
    </div>
  );
}
