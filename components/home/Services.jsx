import Image from "next/image";
import Link from "next/link";
import "@/styles/services.css";
import { BotChat, FitApp, FollowUps, KitchenSite, SalesBoard, StockTable } from "@/components/home/ServiceScreens";
import ServiceShelf from "@/components/home/ServiceShelf";
import TechMark from "@/components/home/TechMark";
import Icon from "@/components/ui/Icon";
import { homeServices } from "@/data/home";
import { techById } from "@/data/tech";

// The services section of the home page. Words: homeServices in data/home.js.
// Styles: styles/services.css (sv-).

const W = 960;
const H = 1152;
const at = (x0, y0, x1, y1) => ({
  left: `${((x0 / W) * 100).toFixed(2)}%`,
  top: `${((y0 / H) * 100).toFixed(2)}%`,
  width: `${(((x1 - x0) / W) * 100).toFixed(2)}%`,
  height: `${(((y1 - y0) / H) * 100).toFixed(2)}%`
});

// Live software on the devices in the photographs: kind, place, screen.
const screens = {
  web: ["laptop", at(295, 532, 696, 793), KitchenSite],
  app: ["phone", at(339, 276, 625, 868), FitApp],
  crm: ["tablet", at(314, 338, 659, 865), FollowUps],
  software: ["monitor", at(185, 356, 783, 703), StockTable],
  dash: ["tablet", at(333, 379, 627, 879), SalesBoard],
  ai: ["phone", at(446, 330, 696, 874), BotChat]
};

function Panel({ s }) {
  const [kind, place, Software] = screens[s.key] ?? [];
  return (
    <>
      <div className="sv-copy">
        <p className="sv-title" aria-hidden="true">
          {s.name}
        </p>
        <p className="sv-lead">{s.lead}</p>
        <ul className="sv-points">
          {s.points.map((p, i) => (
            <li key={p} style={{ "--i": i }}>
              <Icon name="check" size={16} /> {p}
            </li>
          ))}
        </ul>
        <div className="sv-links">
          <Link className="hx-btn" href={s.href}>
            See details <span className="sr-only">about {s.name}</span> <Icon name="arrowRight" size={18} />
          </Link>
          <Link className="sv-more" href={s.more[1]}>
            {s.more[0]}
          </Link>
        </div>
      </div>
      <div className="sv-photo">
        <div>
          <Image src={`/assets/img/home/services/${s.photo}.webp`} alt={s.alt} width={W} height={H} quality={90} sizes="(max-width: 1000px) 92vw, 460px" />
          {Software ? (
            <div className={`hx-screen is-${kind}`} style={place} aria-hidden="true">
              <Software />
            </div>
          ) : null}
        </div>
        <p className="sv-time">
          <Icon name="clock" size={20} />
          <span>
            Usual time <b>{s.time}</b>
          </span>
        </p>
        <ul className="sv-tools" aria-label="Built with">
          {s.tech.map((id, i) => (
            <li key={id} style={{ "--c": techById[id].color, "--i": i }} title={techById[id].label}>
              <TechMark t={techById[id]} size={22} />
              <span className="sr-only">{techById[id].label}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function Services() {
  return (
    <section className="sv" id="services">
      <div className="sv-head">
        <h2>Website and application development services in Delhi</h2>
        <p>
          Nine things we design, build and run for businesses in Delhi NCR, across India and abroad. Open one to see what you get, what it
          is built with and how long it takes.
        </p>
      </div>
      <ServiceShelf items={homeServices.map((s) => ({ key: s.key, name: s.name, icon: s.icon, tone: s.tone, panel: <Panel s={s} /> }))} />
    </section>
  );
}
