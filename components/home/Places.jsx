import Image from "next/image";
import "@/styles/places.css";
import DepartureBoard from "@/components/home/DepartureBoard";
import Globe from "@/components/home/Globe";
import Icon from "@/components/ui/Icon";
import { cities, cityPath } from "@/data/cities";
import { delhiAreas } from "@/data/home";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";

// Where we work, on an airport departure board. Places come from
// data/cities.js, data/indiaCities.js and data/regions.js, the shared hours
// from timeFit in data/regions.js. Styles: styles/places.css (dp-).
const PIC = "/assets/img/home/places";
const IST = "Asia/Kolkata";
const abroad = {
  usa: ["USA", "We build while you sleep"],
  uk: ["UK", "4 to 5 shared hours a day"],
  germany: ["Germany", "5 to 6 shared hours a day"],
  canada: ["Canada", "We build while you sleep"],
  australia: ["Australia", "2 to 4 shared hours a day"],
  uae: ["UAE", "8 shared hours a day"]
};

const groups = [
  {
    key: "ncr",
    name: "Delhi NCR",
    rows: cities.map((c) => ({ key: c.slug, to: c.name, tz: IST, text: `Website development in ${c.name}`, note: "Same working hours as you", href: cityPath(c.slug) })),
    more: ["What Delhi businesses ask for", cityPath("delhi")]
  },
  {
    key: "india",
    name: "Across India",
    rows: indiaCities.map((c) => ({ key: c.slug, to: c.name, tz: IST, text: `Website and app development in ${c.name}`, note: "Same working hours as you", href: indiaCityPath(c.slug) })),
    more: ["All of India", INDIA_PATH]
  },
  {
    key: "world",
    name: "Worldwide",
    rows: regions.map((r) => ({ key: r.slug, to: abroad[r.slug][0], tz: r.zones[0].tz, city: r.zones[0].city, text: `Web and app development for ${r.name}`, note: abroad[r.slug][1], href: regionPath(r.slug) })),
    more: ["How we work with clients abroad", HUB_PATH]
  }
];

export default function Places() {
  return (
    <section className="dp" id="where-we-work" data-list="ncr">
      <div className="dp-box">
        <div className="dp-words">
          <h2>Based in Delhi, working across India and abroad</h2>
          <p>One contact, weekly previews and everything in writing, whether you are in Wazirpur or in London.</p>
          <div className="dp-world" aria-hidden="true" data-live>
            <Globe />
            <span className="dp-plane">
              <Image src={`${PIC}/plane.webp`} alt="" width={480} height={178} sizes="200px" />
            </span>
          </div>
        </div>
        <DepartureBoard groups={groups} />
      </div>
      <div className="dp-areas">
        <h3>
          <Icon name="mapPin" size={22} /> In Delhi we cover
        </h3>
        {delhiAreas.map((g) => (
          <p key={g.title}>
            <b>{g.title}</b> {g.areas.join(", ")}
          </p>
        ))}
      </div>
    </section>
  );
}
