import Link from "next/link";
import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import LpProcess from "@/components/landing/LpProcess";
import NcrMap from "@/components/landing/NcrMap";
import PageHero from "@/components/site/PageHero";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { business, googleMapsLink, SITE_URL, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { services } from "@/data/services";

const serviceTones = ["blue", "green", "violet", "teal", "pink", "orange", "amber"];

// One Delhi NCR city page: local intro, services, the city's industries and
// areas, our process, local questions and the enquiry form.
export default function CityPage({ city }) {
  const url = `${SITE_URL}${cityPath(city.slug)}`;
  const others = cities.filter((c) => c.slug !== city.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Website & App Development in ${city.name}`,
    serviceType: ["Website development", "Mobile app development", "CRM development", "Custom software development"],
    description: city.metaDescription,
    url,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "City", name: city.name, containedInPlace: { "@type": "AdministrativeArea", name: "Delhi NCR" } },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Services in ${city.name}`,
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${SITE_URL}${s.path}` }
      }))
    }
  };

  return (
    <div className="lp-page city">
      <JsonLd data={schema} />

      <PageHero
        eyebrow={`${city.name}, Delhi NCR`}
        icon="mapPin"
        title={city.heading}
        intro={city.intro}
        current={`Website & App Development in ${city.name}`}
        crumbs={[{ href: "/services", label: "Services" }]}
        media={<NcrMap focus={city.pin} eager />}
      >
        <div className="sp-hero__actions">
          <button type="button" className="btn btn--grad lp-btn-lg" data-quote>
            Get a free quote <Icon name="arrowRight" size={18} />
          </button>
          <a
            className="btn btn--wa lp-btn-lg"
            href={whatsappLink(`Hello WebDigiGrow, I have a business in ${city.name} and want to discuss a project.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} /> WhatsApp us
          </a>
        </div>
        <a className="city__rating" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="google" size={16} />
          <strong>{business.googleRating.toFixed(1)}</strong>
          <span className="city__stars" aria-hidden="true">
            ★★★★★
          </span>
          <span>from {business.googleReviewCount} Google reviews</span>
        </a>
      </PageHero>

      <section className="section city-local">
        <div className="container city-local__grid">
          <div className="lp-head" data-reveal="left">
            <span className="lp-eyebrow">Why {city.name} businesses choose us</span>
            <h2>
              Built for how customers in <span className="grad-text">{city.name}</span> search and buy
            </h2>
            {city.story.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <div className="city-areas" data-reveal="right">
            <h3>
              <Icon name="mapPin" size={18} /> Areas we serve in {city.name}
            </h3>
            <ul>
              {city.areas.map((a, i) => (
                <li key={a} style={{ "--i": i }}>
                  {a}
                </li>
              ))}
            </ul>
            <p>
              <Icon name="phone" size={16} />
              <span>
                Not on the list? We work across {city.name} and all of Delhi NCR. Call{" "}
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>.
              </span>
            </p>
          </div>
        </div>
      </section>

      {city.localities ? (
        <section className="section city-hoods">
          <div className="container">
            <div className="lp-head lp-head--center" data-reveal>
              <span className="lp-eyebrow">Local areas</span>
              <h2>{city.localities.title}</h2>
              <p>{city.localities.intro}</p>
            </div>
            <ul className="city-ind__grid city-hoods__grid">
              {city.localities.items.map((it, i) => (
                <li key={it.name} className={`city-ind__card lp-icon--${it.tone}`} data-reveal style={{ "--delay": `${(i % 3) * 80}ms`, "--i": i }}>
                  <span className="city-ind__icon">
                    <Icon name="mapPin" size={24} />
                  </span>
                  <h3>Website development in {it.name}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section city-svc">
        <div className="container">
          <div className="lp-head lp-head--center" data-reveal>
            <span className="lp-eyebrow">Our services in {city.name}</span>
            <h2>
              Everything your {city.name} business needs <span className="grad-text">to grow online</span>
            </h2>
            <p>Website and mobile app development lead the way, with the software, automation and marketing around them.</p>
          </div>
          <ul className="city-svc__grid">
            {services.map((s, i) => (
              <li
                key={s.path}
                className={`city-svc__card lp-icon--${serviceTones[i % serviceTones.length]}${s.featured ? " city-svc__card--big" : ""}`}
                data-reveal
                style={{ "--delay": `${(i % 4) * 80}ms` }}
              >
                <span className="city-svc__icon">
                  <Icon name={s.icon} size={22} />
                </span>
                <h3>
                  <Link href={s.path}>{s.name}</Link>
                </h3>
                <p>{s.short}</p>
                <span className="city-svc__go" aria-hidden="true">
                  <Icon name="arrowRight" size={16} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section city-ind">
        <div className="container">
          <div className="lp-head lp-head--center" data-reveal>
            <span className="lp-eyebrow">Who we work with</span>
            <h2>
              Local businesses we build for in <span className="grad-text">{city.name}</span>
            </h2>
          </div>
          <ul className="city-ind__grid">
            {city.industries.map((ind, i) => (
              <li key={ind.title} className={`city-ind__card lp-icon--${ind.tone}`} data-reveal="scale" style={{ "--delay": `${i * 90}ms`, "--i": i }}>
                <span className="city-ind__icon">
                  <Icon name={ind.icon} size={24} />
                </span>
                <h3>{ind.title}</h3>
                <p>{ind.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LpProcess />

      <Faq faqs={city.faqs} title={`Questions from ${city.name} businesses`} />

      <section className="section city-near">
        <div className="container">
          <div className="city-near__box" data-reveal>
            <div>
              <span className="lp-eyebrow">Across Delhi NCR and India</span>
              <h2>We also build websites and apps in</h2>
            </div>
            <ul>
              {others.map((c) => (
                <li key={c.slug}>
                  <Link href={cityPath(c.slug)}>
                    <Icon name="mapPin" size={15} /> {c.name}
                  </Link>
                </li>
              ))}
              {indiaCities.map((c) => (
                <li key={c.slug}>
                  <Link href={indiaCityPath(c.slug)}>
                    <Icon name="mapPin" size={15} /> {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={INDIA_PATH}>
                  <Icon name="globe" size={15} /> All of India
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ContactBlock heading={`Tell us about your ${city.name} business`} />
    </div>
  );
}
