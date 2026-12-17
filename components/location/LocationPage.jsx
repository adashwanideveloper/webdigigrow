import Link from "next/link";
import BlogGrid from "@/components/blocks/BlogGrid";
import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blogPosts";
import { business, googleMapsLink, SITE_URL, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH } from "@/data/regions";

// India location pages (the India hub and cities we serve remotely from
// Delhi), in the same calm style as the service pages. The content lives in
// data/indiaCities.js; the remote process and promises below are shared,
// because they are the same wherever the client is.

function Label({ children }) {
  return <span className="hm-label">{children}</span>;
}

function Head({ label, title, intro }) {
  return (
    <div className="hm-head" data-reveal>
      <div>
        {label ? <Label>{label}</Label> : null}
        <h2>{title}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
    </div>
  );
}

function Stars() {
  return (
    <span className="hm-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" size={14} />
      ))}
    </span>
  );
}

// A small project board drawn in code: how a project with us is tracked.
function Board({ board }) {
  return (
    <div className="loc-board">
      <div className="loc-board__head">
        <strong>{board.title}</strong>
        <span className="loc-board__chip">On track</span>
      </div>
      <ol className="loc-board__rows">
        {board.rows.map(([when, text, state]) => (
          <li key={text} className={`is-${state}`}>
            <span className="loc-board__mark">{state === "done" ? <Icon name="check" size={14} /> : null}</span>
            <span>
              <small>{when}</small>
              <strong>{text}</strong>
            </span>
          </li>
        ))}
      </ol>
      <p className="loc-board__foot">
        <Icon name="calendar" size={15} /> {board.foot}
      </p>
    </div>
  );
}

const steps = [
  { when: "Day 1", title: "Discovery call", text: "A video or phone call to understand your business, customers and goals." },
  { when: "Within a few days", title: "Scope & fixed quote", text: "A written list of pages or features, a timeline and one fixed price." },
  { when: "Weeks 1–2", title: "Design", text: "Clickable designs, reviewed together on a short call." },
  { when: "Every week", title: "Build & preview", text: "A working preview link on WhatsApp every week, so you see real progress." },
  { when: "Launch", title: "Go live & support", text: "Launch, training for your team, and monthly support if you want it." }
];

const promises = (place) => [
  { icon: "clock", title: "Same time zone", text: `Calls and replies during ${place} working hours, not overnight.` },
  { icon: "users", title: "Direct access", text: "You talk to the people designing and building your project." },
  { icon: "fileText", title: "Fixed quote", text: "Scope and price agreed in writing before any work starts." },
  { icon: "calendar", title: "Weekly previews", text: "A live preview link every week, easy to share with your team." },
  { icon: "smartphone", title: "Built for Indian customers", text: "UPI, GST invoices, WhatsApp and budget phones considered from day one." },
  { icon: "key", title: "You own everything", text: "Code, domain, hosting and accounts are in your name." }
];

export default function LocationPage({ page, hub = false }) {
  const route = hub ? INDIA_PATH : indiaCityPath(page.slug);
  const url = `${SITE_URL}${route}`;
  const place = page.name;
  const guides = (page.guides || []).map((slug) => blogPosts.find((p) => p.slug === slug)).filter(Boolean).slice(0, 3);
  const otherCities = indiaCities.filter((c) => c.slug !== page.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.hero.h1,
    serviceType: ["Website development", "Mobile app development", "Web application development", "CRM development", "Custom software development"],
    description: page.meta.description,
    url,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: hub
      ? { "@type": "Country", name: "India" }
      : { "@type": "City", name: place, containedInPlace: { "@type": "State", name: page.state } },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: page.build.title,
      itemListElement: page.build.items.map((t) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: t.title, description: t.text }
      }))
    }
  };

  const crumbs = hub ? [] : [{ href: INDIA_PATH, label: "India" }];
  const current = hub ? "India" : place;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 2, name: c.label, item: `${SITE_URL}${c.href}` })),
      { "@type": "ListItem", position: crumbs.length + 2, name: current }
    ]
  };

  // Sections below the overview alternate between white and grey.
  const sections = [
    <div key="build" className="container" id="services">
      <Head label="Services" title={page.build.title} intro={page.build.intro} />
      <div className="sx-cards">
        {page.build.items.map((it, i) => (
          <article key={it.title} className="sx-card" data-reveal style={{ "--delay": `${(i % 3) * 70}ms` }}>
            <span className="hm-icon">
              <Icon name={it.icon} size={20} />
            </span>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            {it.link ? (
              <Link className="text-link" href={it.link[1]}>
                {it.link[0]} <Icon name="arrowRight" size={16} />
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </div>,

    hub ? (
      <div key="cities" className="container" id="cities">
        <Head
          label="Cities"
          title="Website and app development in cities across India"
          intro="Pages for the cities we work with most. If your city is not listed, the process is exactly the same."
        />
        <ul className="hm-solutions">
          {indiaCities.map((c, i) => (
            <li key={c.slug} data-reveal style={{ "--delay": `${(i % 3) * 60}ms` }}>
              <Link href={indiaCityPath(c.slug)}>
                <span className="hm-solutions__icon">
                  <Icon name="mapPin" size={20} />
                </span>
                <span>
                  <strong>Website & app development in {c.name}</strong>
                  <small>
                    {c.state} · {c.sectors.items[0].title}
                  </small>
                </span>
                <Icon name="arrowRight" size={16} />
              </Link>
            </li>
          ))}
          {cities.map((c, i) => (
            <li key={c.slug} data-reveal style={{ "--delay": `${(i % 3) * 60}ms` }}>
              <Link href={cityPath(c.slug)}>
                <span className="hm-solutions__icon">
                  <Icon name="mapPin" size={20} />
                </span>
                <span>
                  <strong>Website development in {c.name}</strong>
                  <small>Delhi NCR · where our team is based</small>
                </span>
                <Icon name="arrowRight" size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ) : null,

    <div key="sectors" className="container" id="industries">
      <Head label="Industries" title={page.sectors.title} intro={page.sectors.intro} />
      <ul className="loc-sectors">
        {page.sectors.items.map((s, i) => (
          <li key={s.title} data-reveal style={{ "--delay": `${(i % 4) * 70}ms` }}>
            <span className="hm-icon">
              <Icon name={s.icon} size={20} />
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </div>,

    <div key="process" className="container" id="process">
      <Head
        label="How we work"
        title={hub ? "How we work with businesses across India" : `How we work with clients in ${place}`}
        intro="A simple remote process. No travel needed, and nothing is decided without you."
      />
      <ol className="hm-steps sx-steps sx-steps--5">
        {steps.map((s, i) => (
          <li key={s.title} data-reveal style={{ "--delay": `${i * 80}ms` }}>
            <span className="hm-steps__num">{String(i + 1).padStart(2, "0")}</span>
            <small>{s.when}</small>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>,

    <div key="why" className="container hm-promises" id="why">
      <div className="hm-promises__intro" data-reveal>
        <Label>Why WebDigiGrow</Label>
        <h2>{hub ? "Why businesses across India choose us" : `Why ${place} businesses work with us`}</h2>
        <p>A Delhi-based team with a process built for working remotely, and clients who rate us on Google.</p>
        <a className="hm-rating" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
          <span className="hm-rating__top">
            <Icon name="google" size={20} /> Google reviews
          </span>
          <strong>{business.googleRating.toFixed(1)}</strong>
          <Stars />
          <span className="hm-rating__count">Rated by {business.googleReviewCount} clients</span>
          <span className="text-link">
            Read the reviews <Icon name="arrowUpRight" size={16} />
          </span>
        </a>
      </div>
      <ul className="hm-promises__list">
        {promises(hub ? "Indian" : place).map((p, i) => (
          <li key={p.title} data-reveal style={{ "--delay": `${(i % 2) * 80}ms` }}>
            <span className="hm-icon">
              <Icon name={p.icon} size={20} />
            </span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </div>,

    hub ? null : (
      <div key="places" className="container" id="locations">
        <Head label="Where we work" title={`Beyond ${place}: other cities we work with`} />
        <div className="hm-reach">
          <div className="hm-reach__card" data-reveal>
            <span className="hm-icon">
              <Icon name="mapPin" size={20} />
            </span>
            <h3>Cities across India</h3>
            <p>We work the same way with businesses in every city and state.</p>
            <ul className="hm-links">
              {otherCities.map((c) => (
                <li key={c.slug}>
                  <Link href={indiaCityPath(c.slug)}>Website & app development in {c.name}</Link>
                </li>
              ))}
              <li>
                <Link href={INDIA_PATH}>Website & app development across India</Link>
              </li>
            </ul>
          </div>
          <div className="hm-reach__card" data-reveal style={{ "--delay": "90ms" }}>
            <span className="hm-icon">
              <Icon name="home" size={20} />
            </span>
            <h3>Delhi NCR, where our team is based</h3>
            <p>Our home market, with pages for each city around Delhi.</p>
            <ul className="hm-links">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link href={cityPath(c.slug)}>Website development in {c.name}</Link>
                </li>
              ))}
              <li>
                <Link href={HUB_PATH}>Clients outside India</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    )
  ].filter(Boolean);

  return (
    <div className="hm-page sx loc">
      <JsonLd data={schema} />
      <JsonLd data={breadcrumb} />

      {/* ---------- Hero ---------- */}
      <section className="hm-hero sx-hero">
        <div className="container">
          <ol className="sx-crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.href}>
                <Link href={c.href}>{c.label}</Link>
              </li>
            ))}
            <li aria-current="page">{current}</li>
          </ol>
        </div>
        <div className="container hm-hero__inner">
          <div className="hm-hero__copy">
            <p className="hm-hero__kicker">
              <Icon name="mapPin" size={16} /> {page.hero.kicker}
            </p>
            <h1>{page.hero.h1}</h1>
            <p className="hm-hero__lead">{page.hero.lead}</p>
            <div className="hm-hero__actions">
              <button type="button" className="btn btn--grad hm-btn" data-quote>
                Get a free quote <Icon name="arrowRight" size={18} />
              </button>
              <a className="btn hm-btn hm-btn--line" href={whatsappLink(page.hero.whatsapp)} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp us
              </a>
            </div>
            <p className="hm-hero__call">
              Prefer to talk? Call <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a> · {business.hoursLabel}
            </p>
            <ul className="hm-hero__trust">
              <li>
                <a href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
                  <Icon name="google" size={18} />
                  <strong>{business.googleRating.toFixed(1)}</strong>
                  <Stars />
                  <span>{business.googleReviewCount} Google reviews</span>
                </a>
              </li>
              <li>
                <Icon name="fileText" size={18} /> Fixed quote before work starts
              </li>
              <li>
                <Icon name="key" size={18} /> You own the code
              </li>
            </ul>
          </div>

          <div className={`hm-hero__visual sx-hero__visual loc-hero__visual sx-tone--${page.tone || "blue"}`}>
            <Board board={page.hero.board} />
            {page.hero.note ? (
              <div className="hm-hero__note" aria-hidden="true">
                <span className="hm-hero__note-icon">
                  <Icon name="check" size={16} />
                </span>
                <span>
                  <strong>{page.hero.note[0]}</strong>
                  <small>{page.hero.note[1]}</small>
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ---------- Facts ---------- */}
      <section className="hm-facts" aria-label="At a glance">
        <div className="container">
          <ul className="hm-facts__list">
            {page.facts.map(([value, text]) => (
              <li key={value}>
                <strong>{value}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Overview ---------- */}
      <section className="hm-section" id="overview">
        <div className="container sx-overview">
          <div className="sx-overview__text" data-reveal>
            <Label>Overview</Label>
            <h2>{page.overview.title}</h2>
            {page.overview.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {page.areas ? (
              <div className="loc-areas">
                <h3>
                  <Icon name="mapPin" size={16} /> Areas of {place} we work with
                </h3>
                <ul>
                  {page.areas.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <aside className="sx-summary" data-reveal style={{ "--delay": "90ms" }}>
            <h3>In short</h3>
            <ul>
              {page.overview.summary.map((s) => (
                <li key={s}>
                  <Icon name="check" size={16} /> {s}
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn--grad btn--block" data-quote>
              Get a fixed quote
            </button>
            <Link className="pp-link" href="/get-a-quote">
              Or plan your project step by step
            </Link>
          </aside>
        </div>
      </section>

      {sections.map((content, i) => (
        <section key={content.key} className={`hm-section${i % 2 === 0 ? " hm-section--soft" : ""}`}>
          {content}
        </section>
      ))}

      {guides.length ? (
        <BlogGrid posts={guides} title={hub ? "Guides for Indian businesses" : `Guides for ${place} businesses`} intro="Plan your project with confidence before you talk to anyone." />
      ) : null}

      <Faq faqs={page.faqs} title={hub ? "Questions from businesses across India" : `Questions from ${place} businesses`} eyebrow="FAQs" />

      <ContactBlock heading={hub ? "Tell us about your business" : `Tell us about your ${place} business`} />
    </div>
  );
}
