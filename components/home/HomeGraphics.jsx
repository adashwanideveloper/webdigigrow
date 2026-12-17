import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { cities, cityPath } from "@/data/cities";
import { delhiAreas } from "@/data/home";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";
import { MAP_H, MAP_W, project, worldDotsPath } from "@/lib/worldDots";

// Drawn graphics for the home page: the hero's background shapes, the
// "How we work" flow and the world map. All of it is SVG and CSS written
// here; nothing is downloaded. Styles: styles/homepage.css.

/* ---------- Hero background: flat shapes that drift slowly ---------- */

export function HeroDecor() {
  return (
    <div className="hp-decor" aria-hidden="true">
      <svg className="hp-decor__blob" viewBox="0 0 500 500">
        <path d="M421 328Q394 406 318 446Q242 486 171 435Q100 384 91 302Q82 220 136 154Q190 88 276 82Q362 76 405 163Q448 250 421 328Z" />
      </svg>
      <span className="hp-decor__sun" />
      <svg className="hp-decor__ring" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="15" />
      </svg>
      <svg className="hp-decor__plus" viewBox="0 0 24 24">
        <path d="M12 3v18M3 12h18" />
      </svg>
      <svg className="hp-decor__plus hp-decor__plus--2" viewBox="0 0 24 24">
        <path d="M12 3v18M3 12h18" />
      </svg>
      <svg className="hp-decor__squiggle" viewBox="0 0 120 24">
        <path d="M3 14c10-12 20-12 30 0s20 12 30 0 20-12 30 0 14 8 24 2" />
      </svg>
      <svg className="hp-decor__tri" viewBox="0 0 30 30">
        <path d="M15 4l11 20H4z" />
      </svg>
      <svg className="hp-decor__dots" viewBox="0 0 70 70">
        {[0, 1, 2, 3, 4].map((r) =>
          [0, 1, 2, 3, 4].map((c) => <circle key={`${r}-${c}`} cx={7 + c * 14} cy={7 + r * 14} r="2.6" />)
        )}
      </svg>
    </div>
  );
}

/* ---------- How we work: four drawn steps on a winding path ---------- */

function ArtCall() {
  return (
    <svg viewBox="0 0 160 110" className="hp-art hp-art--call" aria-hidden="true">
      <circle cx="80" cy="58" r="44" fill="#fff" />
      <rect x="54" y="20" width="40" height="76" rx="9" fill="#1f2933" />
      <rect x="58" y="27" width="32" height="62" rx="5" fill="#e8f0fe" />
      <circle cx="74" cy="46" r="9" fill="#0b57d0" />
      <path
        d="M70.5 43.5c.8 2.8 2.6 4.6 5.4 5.4l1.6-1.6 2.2 1-1 2.3c-4.5-.2-8.7-4.4-8.9-8.9l2.3-1 1 2.2z"
        fill="#fff"
      />
      <rect x="64" y="62" width="20" height="4" rx="2" fill="#a8c7fa" />
      <rect x="67" y="70" width="14" height="4" rx="2" fill="#d3e3fd" />
      <g className="hp-art__bubble hp-art__bubble--1">
        <rect x="96" y="22" width="44" height="24" rx="10" fill="#0b57d0" />
        <path d="M100 44l-6 8 12-6z" fill="#0b57d0" />
        <circle className="hp-art__typing" cx="109" cy="34" r="2.6" fill="#fff" />
        <circle className="hp-art__typing" cx="118" cy="34" r="2.6" fill="#fff" />
        <circle className="hp-art__typing" cx="127" cy="34" r="2.6" fill="#fff" />
      </g>
      <g className="hp-art__bubble hp-art__bubble--2">
        <rect x="14" y="58" width="40" height="22" rx="10" fill="#188038" />
        <path d="M48 78l8 6-3-9z" fill="#188038" />
        <rect x="22" y="66" width="24" height="5" rx="2.5" fill="#fff" opacity="0.85" />
      </g>
    </svg>
  );
}

function ArtQuote() {
  return (
    <svg viewBox="0 0 160 110" className="hp-art hp-art--quote" aria-hidden="true">
      <circle cx="80" cy="58" r="44" fill="#fff" />
      <rect x="50" y="14" width="56" height="78" rx="8" fill="#fff" stroke="#ceead6" strokeWidth="2" />
      <rect x="60" y="26" width="26" height="6" rx="3" fill="#188038" />
      <rect x="60" y="40" width="36" height="4" rx="2" fill="#d6e2d9" />
      <rect x="60" y="49" width="30" height="4" rx="2" fill="#d6e2d9" />
      <rect x="60" y="58" width="34" height="4" rx="2" fill="#d6e2d9" />
      <rect x="60" y="72" width="18" height="8" rx="4" fill="#e6f4ea" />
      <g className="hp-art__stamp">
        <circle cx="106" cy="76" r="17" fill="#188038" />
        <path
          className="hp-art__tick"
          pathLength="1"
          d="M98 76l6 6 11-12"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="hp-art__pen">
        <rect x="30" y="30" width="8" height="44" rx="3" transform="rotate(-28 34 52)" fill="#fbbc04" />
        <path d="M42 70l4 10-9-6z" fill="#1f2933" />
      </g>
    </svg>
  );
}

function ArtBuild() {
  return (
    <svg viewBox="0 0 160 110" className="hp-art hp-art--build" aria-hidden="true">
      <circle cx="80" cy="58" r="44" fill="#fff" />
      <rect x="28" y="20" width="104" height="72" rx="9" fill="#fff" stroke="#fde293" strokeWidth="2" />
      <rect x="28" y="20" width="104" height="14" rx="7" fill="#fef3d0" />
      <circle cx="37" cy="27" r="2.4" fill="#f28b82" />
      <circle cx="45" cy="27" r="2.4" fill="#fdd663" />
      <circle cx="53" cy="27" r="2.4" fill="#81c995" />
      <rect className="hp-art__block hp-art__block--1" x="36" y="41" width="56" height="18" rx="4" fill="#fbbc04" />
      <rect className="hp-art__block hp-art__block--2" x="96" y="41" width="28" height="18" rx="4" fill="#d3e3fd" />
      <rect className="hp-art__block hp-art__block--3" x="36" y="64" width="26" height="20" rx="4" fill="#e6f4ea" />
      <rect className="hp-art__block hp-art__block--4" x="66" y="64" width="26" height="20" rx="4" fill="#e8f0fe" />
      <rect className="hp-art__block hp-art__block--5" x="96" y="64" width="28" height="20" rx="4" fill="#fef3d0" />
      <g className="hp-art__code">
        <rect x="104" y="78" width="40" height="24" rx="8" fill="#1f2933" />
        <path
          d="M117 85l-5 5 5 5M131 85l5 5-5 5M126 83l-4 14"
          fill="none"
          stroke="#fdd663"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path
        className="hp-art__cursor"
        d="M70 70l0 20 5-5 4 8 4-2-4-8 7 0z"
        fill="#1f2933"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArtLaunch() {
  return (
    <svg viewBox="0 0 160 110" className="hp-art hp-art--launch" aria-hidden="true">
      <circle cx="80" cy="58" r="44" fill="#fff" />
      <g className="hp-art__cloud">
        <circle cx="46" cy="92" r="10" fill="#f3e8fd" />
        <circle cx="58" cy="88" r="12" fill="#f3e8fd" />
        <circle cx="104" cy="90" r="12" fill="#f3e8fd" />
        <circle cx="116" cy="94" r="9" fill="#f3e8fd" />
      </g>
      <circle className="hp-art__star" cx="38" cy="30" r="3" fill="#fbbc04" />
      <circle className="hp-art__star hp-art__star--2" cx="124" cy="24" r="2.5" fill="#8430ce" />
      <circle className="hp-art__star hp-art__star--3" cx="118" cy="56" r="2" fill="#188038" />
      <g className="hp-art__rocket">
        <path className="hp-art__flame" d="M74 82q6 16 6 20q0-4 6-20z" fill="#fbbc04" />
        <path d="M80 14c12 10 16 26 14 46l-4 22H70l-4-22c-2-20 2-36 14-46z" fill="#8430ce" />
        <circle cx="80" cy="44" r="8" fill="#fff" />
        <circle cx="80" cy="44" r="4.5" fill="#d7aefb" />
        <path d="M66 60l-10 18 14-4z" fill="#5c1d9a" />
        <path d="M94 60l10 18-14-4z" fill="#5c1d9a" />
      </g>
    </svg>
  );
}

const flowSteps = [
  {
    tone: "blue",
    art: ArtCall,
    when: "Day 1",
    title: "Discovery call",
    text: "We learn how your business works and what the website or app must achieve. Free, with no obligation.",
    get: "A clear plan"
  },
  {
    tone: "green",
    art: ArtQuote,
    when: "Within days",
    title: "Scope & fixed quote",
    text: "Pages or features, timeline and cost, written down and agreed before any work begins.",
    get: "One price, in writing"
  },
  {
    tone: "amber",
    art: ArtBuild,
    when: "Every week",
    title: "Design & build",
    text: "You approve the design first, then click through a working preview of your project every week.",
    get: "A preview link weekly"
  },
  {
    tone: "violet",
    art: ArtLaunch,
    when: "Launch day",
    title: "Go live & support",
    text: "We test on real phones, launch, set up Search Console and analytics, and stay for updates.",
    get: "A live site + support"
  }
];

const FLOW_PATH = "M150 40C300 40 300 84 450 84S600 40 750 40S900 84 1050 84";

export function ProcessFlow() {
  return (
    <div className="hp-flow" data-reveal>
      <svg className="hp-flow__road" viewBox="0 0 1200 124" preserveAspectRatio="none" aria-hidden="true">
        <path className="hp-flow__base" d={FLOW_PATH} vectorEffect="non-scaling-stroke" />
        <path className="hp-flow__line" d={FLOW_PATH} pathLength="1" />
        <circle className="hp-flow__runner" r="6">
          <animateMotion dur="7s" repeatCount="indefinite" path={FLOW_PATH} />
        </circle>
      </svg>
      <ol className="hp-flow__steps">
        {flowSteps.map((s, i) => {
          const Art = s.art;
          return (
            <li key={s.title} className={`hp-flow__step is-${s.tone}`} style={{ "--i": i }}>
              <span className="hp-flow__node">
                <span>{i + 1}</span>
              </span>
              <div className="hp-flow__card">
                <div className="hp-flow__art">
                  <Art />
                </div>
                <small>{s.when}</small>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="hp-flow__get">
                  <Icon name="check" size={15} /> {s.get}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------- Where we work: dotted world map with routes from Delhi ---------- */

const HUB = { name: "Delhi, India", lon: 77.2, lat: 28.6 };

const destinations = [
  {
    name: "USA",
    city: "New York",
    lon: -74,
    lat: 40.7,
    href: regionPath("usa"),
    place: "below"
  },
  {
    name: "Canada",
    city: "Toronto",
    lon: -79.4,
    lat: 43.7,
    href: regionPath("canada"),
    place: "above"
  },
  {
    name: "UK",
    city: "London",
    lon: -0.1,
    lat: 51.5,
    href: regionPath("uk"),
    place: "left"
  },
  {
    name: "Germany",
    city: "Berlin",
    lon: 13.4,
    lat: 52.5,
    href: regionPath("germany"),
    place: "above"
  },
  {
    name: "UAE",
    city: "Dubai",
    lon: 55.3,
    lat: 25.2,
    href: regionPath("uae"),
    place: "below"
  },
  {
    name: "Australia",
    city: "Sydney",
    lon: 151.2,
    lat: -33.9,
    href: regionPath("australia"),
    place: "below"
  },
  {
    name: "Mumbai",
    lon: 72.9,
    lat: 19.1,
    href: indiaCityPath("mumbai"),
    place: "left",
    india: true
  },
  {
    name: "Bengaluru",
    lon: 77.6,
    lat: 13,
    href: indiaCityPath("bengaluru"),
    place: "right",
    india: true
  }
];

function arc(from, to) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 - dist * 0.32;
  const r = (n) => Math.round(n * 10) / 10;
  return `M${r(x1)} ${r(y1)}Q${r(cx)} ${r(cy)} ${r(x2)} ${r(y2)}`;
}

const pct = ([x, y]) => ({
  left: `${(x / MAP_W) * 100}%`,
  top: `${(y / MAP_H) * 100}%`
});

export function WorldReach() {
  const hub = project(HUB.lon, HUB.lat);
  const dots = worldDotsPath();
  const countries = regions.map((r) => ({
    href: regionPath(r.slug),
    label: r.short
  }));

  return (
    <>
      <div className="hp-world__frame" data-reveal>
        <div className="hp-world__map">
          <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="hp-world__svg" aria-hidden="true">
            <path className="hp-world__land" d={dots} />
            {destinations.map((d, i) => {
              const to = project(d.lon, d.lat);
              const route = arc(hub, to);
              return (
                <g key={d.name} className={`hp-world__route${d.india ? " is-india" : ""}`} style={{ "--i": i }}>
                  <path className="hp-world__arc" d={route} pathLength="1" />
                  <circle className="hp-world__traveller" r="1.1">
                    <animateMotion
                      dur={`${4 + (i % 3)}s`}
                      begin={`-${i * 0.6}s`}
                      repeatCount="indefinite"
                      path={route}
                    />
                  </circle>
                  <circle className="hp-world__ping" cx={to[0]} cy={to[1]} r="3" />
                  <circle className="hp-world__pin" cx={to[0]} cy={to[1]} r="1.6" />
                </g>
              );
            })}
            <circle className="hp-world__hub-ring" cx={hub[0]} cy={hub[1]} r="5" />
            <circle className="hp-world__hub-ring hp-world__hub-ring--2" cx={hub[0]} cy={hub[1]} r="5" />
            <circle className="hp-world__hub" cx={hub[0]} cy={hub[1]} r="2.4" />
          </svg>
          <span className="hp-world__label hp-world__label--hub is-above" style={pct(hub)}>
            <Icon name="mapPin" size={14} /> {HUB.name}
          </span>
          {/* Indian cities keep their pins; their names are listed under the map. */}
          {destinations
            .filter((d) => !d.india)
            .map((d) => (
              <Link
                key={d.name}
                href={d.href}
                className={`hp-world__label is-${d.place}${d.india ? " is-india" : ""}`}
                style={pct(project(d.lon, d.lat))}
              >
                {d.city ? (
                  <>
                    <b>{d.name}</b> {d.city}
                  </>
                ) : (
                  <b>{d.name}</b>
                )}
              </Link>
            ))}
        </div>
      </div>

      <div className="hp-world__cols">
        <div className="hp-world__col is-blue" data-reveal>
          <span className="hp-world__icon">
            <Icon name="mapPin" size={20} />
          </span>
          <h3>Delhi &amp; NCR</h3>
          {delhiAreas.map((g) => (
            <p key={g.title}>
              <strong>{g.title}:</strong> {g.areas.join(", ")}
            </p>
          ))}
          <ul className="hp-pills">
            <li>
              <Link href={cityPath("delhi")}>Website development in Delhi</Link>
            </li>
            {cities
              .filter((c) => c.slug !== "delhi")
              .map((c) => (
                <li key={c.slug}>
                  <Link href={cityPath(c.slug)}>{c.name}</Link>
                </li>
              ))}
          </ul>
        </div>

        <div className="hp-world__col is-green" data-reveal style={{ "--delay": "80ms" }}>
          <span className="hp-world__icon">
            <Icon name="briefcase" size={20} />
          </span>
          <h3>Across India</h3>
          <p>
            Businesses in India&apos;s big cities work with our Delhi team remotely, in the same time zone, with a call
            or video meeting whenever it helps.
          </p>
          <ul className="hp-pills">
            {indiaCities.map((c) => (
              <li key={c.slug}>
                <Link href={indiaCityPath(c.slug)}>{c.name}</Link>
              </li>
            ))}
            <li>
              <Link href={INDIA_PATH}>All of India</Link>
            </li>
          </ul>
        </div>

        <div className="hp-world__col is-violet" data-reveal style={{ "--delay": "160ms" }}>
          <span className="hp-world__icon">
            <Icon name="globe" size={20} />
          </span>
          <h3>Worldwide</h3>
          <p>
            Clients abroad get calls that overlap with their working day, a quote that sets out the currency, and an NDA
            on request.
          </p>
          <ul className="hp-pills">
            {countries.map((c) => (
              <li key={c.href}>
                <Link href={c.href}>{c.label}</Link>
              </li>
            ))}
            <li>
              <Link href={HUB_PATH}>How we work with clients abroad</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
