import Image from "next/image";
import Link from "next/link";
import "@/styles/hero.css";
import { ChatApp, Christmas, Crm, FoodApp, NewYear, PaidApp, RiderApp, Store, Website } from "@/components/home/HeroScreens";
import HeroStage from "@/components/home/HeroStage";
import TechMark from "@/components/home/TechMark";
import Icon from "@/components/ui/Icon";
import { banners, festiveBanners } from "@/data/banners";
import { blogPosts } from "@/data/blogPosts";
import { business, googleMapsLink } from "@/data/business";
import { regions } from "@/data/regions";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { tech } from "@/data/tech";
import { festivalOn, newYearOn } from "@/lib/festivals";

// The top of the home page: the banners, five numbers, technology strip. Every
// colour stands for something: red is websites, marigold is stores, turquoise
// is CRM and pink is apps; green is Christmas and violet the new year. Words:
// data/banners.js. Dates of the festive banners: lib/festivals.js. Styles:
// styles/hero.css.

// Where a blank screen sits in its photograph, from pixels to per cent.
const at = (x0, y0, x1, y1) => ({
  left: `${((x0 / 2048) * 100).toFixed(3)}%`,
  top: `${((y0 / 896) * 100).toFixed(3)}%`,
  width: `${(((x1 - x0) / 2048) * 100).toFixed(3)}%`,
  height: `${(((y1 - y0) / 896) * 100).toFixed(3)}%`
});

// tone: the colour. focus: the middle of the devices, kept in view on narrow
// screens. floats: name, left, top and size in per cent, depth when the mouse
// moves.
const looks = {
  websites: {
    tone: "red",
    photo: "set-websites",
    focus: 0.68,
    screens: [
      // The phone stands in front of the corner of the monitor.
      ["monitor", { ...at(970, 224, 1561, 569), clipPath: "polygon(0 0, 100% 0, 100% 59.4%, 99.3% 59.4%, 97.6% 59.9%, 96.0% 61.2%, 94.8% 63.4%, 94.0% 66.0%, 93.7% 69.0%, 93.7% 100%, 0 100%)" }, <Website key="s" />],
      ["phone is-turned", at(1531, 439, 1691, 743), <ChatApp key="s" />]
    ],
    floats: [
      ["cursor", 40.5, 15, 7.5, 26],
      ["search", 83.5, 11, 7.5, 14]
    ]
  },
  stores: {
    tone: "yellow",
    photo: "set-stores",
    focus: 0.68,
    screens: [
      ["laptop", at(1049, 340, 1489, 604), <Store key="s" />],
      ["phone", at(1577, 318, 1708, 566), <PaidApp key="s" />]
    ],
    floats: [
      ["cart", 59, 10, 11, 26],
      ["tag", 86, 12, 7.5, 14]
    ]
  },
  crm: {
    tone: "turquoise",
    photo: "set-crm",
    focus: 0.68,
    screens: [["monitor", at(1064, 186, 1670, 567), <Crm key="s" />]],
    floats: [
      ["bars", 42.5, 20, 8.5, 26],
      ["bell", 90.5, 13, 6.5, 14]
    ]
  },
  apps: {
    tone: "pink",
    photo: "set-apps",
    focus: 0.66,
    screens: [
      ["phone is-turned", at(1023, 312, 1248, 737), <FoodApp key="s" />],
      ["phone is-turned", at(1344, 192, 1586, 649), <RiderApp key="s" />]
    ],
    floats: [
      ["chat", 51.5, 12, 9, 26],
      ["pin", 81.5, 14, 8, 14]
    ]
  },
  christmas: {
    tone: "green",
    festive: true,
    falling: "snow",
    photo: "set-christmas",
    focus: 0.72,
    screens: [["monitor", at(1268, 371, 1678, 675), <Christmas key="s" />]],
    floats: [
      ["candy", 44, 22, 5.5, 26],
      ["gift", 67.5, 16, 8, 14]
    ]
  },
  "new-year": {
    tone: "violet",
    festive: true,
    falling: "confetti",
    photo: "set-new-year",
    focus: 0.68,
    screens: [["monitor", at(1151, 297, 1625, 627), <NewYear key="s" year={newYearOn()} />]],
    floats: [
      ["star", 45.5, 22, 7.5, 26],
      ["popper", 47, 50, 7, 14]
    ]
  }
};

const numbers = [
  ["yellow", "rating", business.googleRating.toFixed(1), "rated by clients on Google", "Read the reviews", googleMapsLink()],
  ["red", "years", `${business.yearsInBusiness}+`, "years building websites and apps", "About us", "/about"],
  ["turquoise", "team", `${services.length + solutions.length}`, "services from one team", "All services", "/services"],
  ["pink", "globe", `${regions.length + 1}`, "countries we work with", "Work from abroad", "/offshore-development-india"],
  ["mint", "guides", `${blogPosts.length}`, "free guides for businesses", "Read the guides", "/blog"]
];

// A figure whose digits roll into place. Screen readers get the plain text.
function Roll({ value }) {
  return (
    <b className="hx-roll">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {[...value].map((c, i) => (/\d/.test(c) ? <i key={i} style={{ "--d": c, "--i": i }} /> : <s key={i}>{c}</s>))}
      </span>
    </b>
  );
}

function NumberCard({ tone, photo, value, label, link, href, i }) {
  const out = href.startsWith("http");
  const Tag = out ? "a" : Link;
  return (
    <li className={`tone-${tone}`} style={{ "--i": i }}>
      <Tag href={href} {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <Image src={`/assets/img/home/hero/number-${photo}.webp`} alt="" width={768} height={960} quality={90} sizes="(max-width: 700px) 70vw, 420px" />
        <Roll value={value} />
        <span>{label}</span>
        <em>
          <span>{link}</span> <Icon name="arrowRight" size={20} />
        </em>
      </Tag>
    </li>
  );
}

export default function Hero() {
  const logos = tech.filter((t) => t.logo);
  const half = Math.ceil(logos.length / 2);
  return (
    <>
      <HeroStage banners={[...festiveBanners(newYearOn()), ...banners].map((b) => ({ ...b, ...looks[b.key] }))} festival={festivalOn()} />

      <section className="hx-numbers" data-live>
        <h2>WebDigiGrow in five numbers</h2>
        <ul>
          {numbers.map(([tone, photo, value, label, link, href], i) => (
            <NumberCard key={photo} {...{ tone, photo, value, label, link, href, i }} />
          ))}
        </ul>
      </section>

      <div className="hx-tools" aria-hidden="true" data-live>
        {[logos.slice(0, half), logos.slice(half)].map((row, r) => (
          <div key={r}>
            {[0, 1].map((n) => (
              <ul key={n}>
                {row.map((t) => (
                  <li key={t.id} style={{ "--c": t.color }}>
                    <TechMark t={t} size={22} /> {t.label}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
