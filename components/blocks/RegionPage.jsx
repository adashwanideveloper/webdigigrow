import Link from "next/link";
import BlogGrid from "@/components/blocks/BlogGrid";
import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import LpPlan from "@/components/landing/LpPlan";
import LpStack from "@/components/landing/LpStack";
import TimeZones from "@/components/landing/TimeZones";
import PageHero from "@/components/site/PageHero";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blogPosts";
import { business, SITE_URL, whatsappLink } from "@/data/business";
import { lookFor } from "@/data/looks";
import { HUB_PATH, hubFaqs, models, regionPath, regions } from "@/data/regions";
import { services } from "@/data/services";

const countryName = {
  usa: "United States",
  uk: "United Kingdom",
  germany: "Germany",
  canada: "Canada",
  australia: "Australia",
  uae: "United Arab Emirates"
};

const hubZones = [
  { city: "New York", tz: "America/New_York", std: -300 },
  { city: "London", tz: "Europe/London", std: 0 },
  { city: "Berlin", tz: "Europe/Berlin", std: 60 },
  { city: "Dubai", tz: "Asia/Dubai", std: 240 },
  { city: "Sydney", tz: "Australia/Sydney", std: 600 }
];

const reasons = [
  { icon: "award", tone: "blue", title: `${business.yearsInBusiness}+ years building`, text: "Websites, Android and iOS apps, CRMs and custom software for real businesses." },
  { icon: "message", tone: "green", title: "Clear English, one contact", text: "One person manages your project, answers quickly and sends a written update every week." },
  { icon: "calendar", tone: "violet", title: "Written plan, weekly previews", text: "Every phase is agreed in writing, and you click through working software every week." },
  { icon: "key", tone: "amber", title: "You own everything", text: "Source code, accounts and documentation are yours. No lock-in, ever." }
];

function Actions({ label }) {
  return (
    <div className="sp-hero__actions">
      <button type="button" className="btn btn--grad lp-btn-lg" data-quote>
        Get a free quote <Icon name="arrowRight" size={18} />
      </button>
      <a className="btn btn--light lp-btn-lg rg-mail" href={`mailto:${business.email}?subject=${encodeURIComponent(`Project enquiry (${label})`)}`}>
        <Icon name="mail" size={18} /> Email us
      </a>
      <a
        className="btn btn--wa lp-btn-lg"
        href={whatsappLink(`Hello WebDigiGrow, I am contacting you from ${label} about a project.`)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="whatsapp" size={18} /> WhatsApp
      </a>
    </div>
  );
}

// Three articles for overseas buyers; GDPR comes first for UK and EU visitors.
const GUIDES = [
  "outsource-web-app-development-india",
  "offshore-development-team-time-zones",
  "fixed-price-vs-dedicated-development-team",
  "white-label-web-development-for-agencies",
  "gdpr-compliant-website-development"
];
const GDPR_FIRST = new Set(["uk", "germany"]);

function guidesFor(region) {
  const slugs = region && GDPR_FIRST.has(region.slug) ? [GUIDES[4], GUIDES[0], GUIDES[1]] : GUIDES.slice(0, 3);
  return slugs.map((slug) => blogPosts.find((p) => p.slug === slug)).filter(Boolean);
}

function Models() {
  return (
    <section className="section rg-models">
      <div className="container">
        <div className="lp-head" data-reveal>
          <h2>
            Pick the model that <span className="grad-text">fits your project</span>
          </h2>
          <p>Every option comes with a written agreement, weekly progress and full ownership of the work.</p>
        </div>
        <ul className="rg-models__grid">
          {models.map((m, i) => (
            <li key={m.title} className={`rg-model lp-icon--${m.tone}`} data-reveal="scale" style={{ "--delay": `${i * 100}ms`, "--i": i }}>
              <span className="rg-model__icon">
                <Icon name={m.icon} size={24} />
              </span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              <ul>
                {m.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={14} /> {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Countries({ current }) {
  const list = regions.filter((r) => r.slug !== current);
  return (
    <section className="section city-near rg-near">
      <div className="container">
        <div className="city-near__box rg-near__box" data-reveal>
          <div>
            <h2>{current ? "We also work with businesses in" : "Choose your country"}</h2>
          </div>
          <ul>
            {list.map((r) => (
              <li key={r.slug}>
                <Link href={regionPath(r.slug)}>
                  <span className="rg-code">{r.code}</span> {r.short}
                </Link>
              </li>
            ))}
            {current ? (
              <li>
                <Link href={HUB_PATH}>
                  <Icon name="globe" size={15} /> All countries
                </Link>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Page for clients in one country (region given) or the international hub.
export default function RegionPage({ region }) {
  const isHub = !region;
  const look = lookFor(isHub ? "worldwide" : region.slug);
  const path = isHub ? HUB_PATH : regionPath(region.slug);
  const label = isHub ? "outside India" : region.short;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: isHub ? "Offshore website & app development from India" : `Website & App Development for businesses in ${region.short}`,
    serviceType: ["Website development", "Mobile app development", "Custom software development", "Dedicated developers"],
    description: isHub
      ? "Website, mobile app and custom software development by a team in India for businesses worldwide."
      : region.metaDescription,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: isHub
      ? regions.map((r) => ({ "@type": "Country", name: countryName[r.slug] }))
      : { "@type": "Country", name: countryName[region.slug] },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${SITE_URL}${s.path}` } }))
    }
  };

  return (
    <div className="lp-page rg">
      <JsonLd data={schema} />

      <PageHero
        eyebrow={isHub ? "Clients worldwide" : `For businesses in ${region.name}`}
        icon="globe"
        title={isHub ? "Offshore website & app development from India" : region.heading}
        intro={
          isHub
            ? "Businesses in the USA, UK, Europe, Canada, Australia and the UAE work with our team in India to build websites, Android and iOS apps and custom software. You get a written plan, a fixed quote or a dedicated team, weekly previews and full ownership of the code."
            : region.intro
        }
        crumbs={isHub ? [] : [{ href: HUB_PATH, label: "Worldwide" }]}
        current={isHub ? "Worldwide" : region.short}
        photo={look.photo}
        tone={look.colour}
        media={<TimeZones zones={isHub ? hubZones : region.zones} title={isHub ? "Your day and ours" : `${region.short} and India, side by side`} />}
      >
        <Actions label={label} />
      </PageHero>

      <section className="section city-local">
        <div className="container city-local__grid">
          <div className="lp-head" data-reveal="left">
            <h2>
              Senior-quality work, <span className="grad-text">a clear process</span>
            </h2>
            {isHub ? (
              <>
                <p>
                  Hiring developers locally is expensive and slow in most countries. Working with a reliable team in India lets you
                  build more for your budget and start sooner, without giving up quality or control.
                </p>
                <p>
                  What makes it work is the process: everything agreed in writing, one person responsible for your project, working
                  software every week and plain-English updates you can forward to your team.
                </p>
              </>
            ) : (
              region.story.map((p) => <p key={p.slice(0, 40)}>{p}</p>)
            )}
          </div>
          {isHub ? (
            <ul className="rg-reasons" data-reveal="right">
              {reasons.map((r, i) => (
                <li key={r.title} className={`lp-icon--${r.tone}`} style={{ "--i": i }}>
                  <span className="rg-reasons__icon">
                    <Icon name={r.icon} size={20} />
                  </span>
                  <span>
                    <strong>{r.title}</strong>
                    <small>{r.text}</small>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rg-fit" data-reveal="right">
              <span className="rg-fit__icon">
                <Icon name="clock" size={22} />
              </span>
              <h3>How we handle the time difference</h3>
              <p>{region.timeFit}</p>
            </div>
          )}
        </div>
      </section>

      {isHub ? null : (
        <section className="section city-ind">
          <div className="container">
            <div className="lp-head" data-reveal>
              <h2>
                Ready for the rules and habits of <span className="grad-text">{region.name}</span>
              </h2>
            </div>
            <ul className="rg-rules">
              {region.compliance.map((c, i) => (
                <li key={c.title} data-reveal="scale" style={{ "--delay": `${i * 90}ms`, "--i": i }}>
                  <span className="rg-rules__icon">
                    <Icon name={c.icon} size={22} />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>

            <div className="lp-head rg-sub" data-reveal>
              <h2>
                What we build for <span className="grad-text">clients in {region.name}</span>
              </h2>
            </div>
            <ul className="city-ind__grid">
              {region.projects.map((p, i) => (
                <li key={p.title} className={`city-ind__card lp-icon--${p.tone}`} data-reveal="scale" style={{ "--delay": `${i * 90}ms`, "--i": i }}>
                  <span className="city-ind__icon">
                    <Icon name={p.icon} size={24} />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Models />

      {isHub ? <Countries /> : null}

      <LpPlan />

      {isHub ? <LpStack /> : null}

      <Faq faqs={isHub ? hubFaqs : region.faqs} title={isHub ? "Questions from clients abroad" : `Questions from ${region.short} clients`} />

      {isHub ? null : <Countries current={region.slug} />}

      <BlogGrid
        posts={guidesFor(region)}
        title="Guides for clients outside India"
        intro="How outsourcing works, how we handle time zones and which engagement model fits your project."
      />

      <ContactBlock heading={isHub ? "Tell us about your project" : `Tell us about your ${region.short} project`} />
    </div>
  );
}
