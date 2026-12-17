import Icon from "@/components/ui/Icon";
import { business, googleMapsLink } from "@/data/business";

const reasons = [
  {
    icon: "target",
    title: "Built to bring enquiries",
    text: "Every page has clear Call, WhatsApp and quote buttons, with tracking that shows which pages bring you customers."
  },
  {
    icon: "gauge",
    title: "Fast on every phone",
    text: "Most of your customers browse on mobile. We build and test for mid-range Android phones on 4G, not just office laptops."
  },
  {
    icon: "search",
    title: "Ready for Google from day one",
    text: "Clean structure, page titles, structured data, sitemap and Search Console setup come with every website we build."
  },
  {
    icon: "users",
    title: "One team, start to finish",
    text: "Design, development, hosting, app store launch and marketing handled by one team that knows your project inside out."
  },
  {
    icon: "fileText",
    title: "Fixed quote, no surprises",
    text: "You receive a written scope, timeline and fixed quote before any work begins, so the cost is clear from the start."
  },
  {
    icon: "shield",
    title: "Support after launch",
    text: "Updates, security, fixes and new features as your business grows. We stay with you long after the project goes live."
  }
];

// The one deep-blue band on the homepage: reasons to choose WebDigiGrow and
// the Google rating.
export default function LpWhy() {
  return (
    <section className="section lp-why">
      <div className="lp-why__bg" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="container">
        <div className="lp-why__top">
          <div className="lp-head" data-reveal>
            <span className="lp-eyebrow lp-eyebrow--light">Why WebDigiGrow</span>
            <h2>A development partner that cares about your results</h2>
            <p>
              Good design is only the start. We build every website and app to win customers, load fast, rank on Google and keep
              working smoothly for years.
            </p>
          </div>

          <a className="lp-score" href={googleMapsLink()} target="_blank" rel="noopener noreferrer" data-reveal="scale">
            <span className="lp-score__g">
              <Icon name="google" size={22} /> Google reviews
            </span>
            <strong>{business.googleRating.toFixed(1)}</strong>
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={18} />
              ))}
            </span>
            <small>Rated by our clients on Google</small>
            <span className="lp-score__link">
              Read the reviews <Icon name="arrowUpRight" size={15} />
            </span>
          </a>
        </div>

        <ul className="lp-why__grid">
          {reasons.map((r, i) => (
            <li key={r.title} className="lp-why__card" data-reveal style={{ "--delay": `${(i % 3) * 90}ms`, "--i": i }}>
              <span className="lp-why__no" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="lp-why__icon">
                <Icon name={r.icon} size={22} />
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
