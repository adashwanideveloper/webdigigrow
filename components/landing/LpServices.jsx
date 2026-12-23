import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { lookFor } from "@/data/looks";
import { services } from "@/data/services";

// Colour for each service card, in the same order as data/services.js.
const colours = ["cobalt", "marigold", "vermilion", "leaf", "pink", "cobalt", "marigold"];

// Every service as a pastel tile with its photograph: website and app
// development as the two large tiles.
// On the Services page itself (`standalone`), the link to /services is hidden.
export default function LpServices({ standalone = false }) {
  return (
    <section className="section lp-services" id="services">
      <div className="container">
        <div className="lp-head lp-head--row" data-reveal>
          <div>
            <h2>
              Everything your business needs to <span className="grad-text">win customers online</span>
            </h2>
            <p>
              Website and mobile app development is our core. Around it we build the CRM, software, automation, SEO and branding
              that turn a good-looking product into a steady source of business.
            </p>
          </div>
          {standalone ? null : (
            <Link className="btn btn--ghost" href="/services">
              Explore all services <Icon name="arrowRight" size={16} />
            </Link>
          )}
        </div>

        <div className="lp-bento">
          {services.map((s, i) => (
            <Link
              key={s.path}
              href={s.path}
              className={`lp-svc tx tx--${colours[i]}${s.featured ? " lp-svc--big" : ""}`}
              data-reveal
              style={{ "--delay": `${(i % 3) * 90}ms` }}
            >
              <span className="lp-svc__top">
                <span className="lp-svc__icon">
                  <Icon name={s.icon} size={s.featured ? 26 : 22} />
                </span>
                <span className="lp-svc__go" aria-hidden="true">
                  <Icon name="arrowUpRight" size={18} />
                </span>
              </span>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              {s.tags ? (
                <span className="lp-svc__tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
              ) : null}
              <span className="lp-svc__media">
                <Image src={lookFor(s.path).photo?.src || s.image} alt="" width={1152} height={864} sizes={s.featured ? "(max-width: 900px) 92vw, 640px" : "(max-width: 900px) 92vw, 420px"} />
              </span>
            </Link>
          ))}

          <div className="lp-svc lp-svc--help" data-reveal style={{ "--delay": "180ms" }}>
            <span className="lp-svc__icon">
              <Icon name="lightbulb" size={22} />
            </span>
            <h3>Not sure where to start?</h3>
            <p>Tell us about your business. We will suggest the simplest plan that brings you more customers, at no cost.</p>
            <button type="button" className="btn btn--light btn--sm" data-quote>
              Get free advice <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
