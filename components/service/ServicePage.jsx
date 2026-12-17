import Image from "next/image";
import Link from "next/link";
import BlogGrid from "@/components/blocks/BlogGrid";
import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blogPosts";
import { areaServedSchema, business, googleMapsLink, SITE_URL, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";
import { services } from "@/data/services";

// One template for every service page, in the same calm style as the home
// page (styles/home.css for shared hm- pieces, styles/service.css for
// sx- pieces). Every section heading carries the page's search phrase, and
// the content lives in data/servicePages/<slug>.js.

// Which project planner option each page ticks (see /get-a-quote).
const plannerType = {
  "/website-development": "website",
  "/ecommerce-website-development": "store",
  "/app-development": "app",
  "/android-app-development": "app",
  "/ios-app-development": "app",
  "/mvp-development": "app",
  "/web-application-development": "webapp",
  "/crm-development": "software",
  "/custom-software-development": "software",
  "/clinic-management-software": "software",
  "/field-sales-tracking-app": "software",
  "/dashboard-development": "dashboard",
  "/ai-ml-automation": "automation",
  "/whatsapp-business-api-automation": "automation",
  "/digital-marketing-seo": "seo"
};

function Label({ children }) {
  return <span className="hm-label">{children}</span>;
}

function Head({ label, title, intro, children }) {
  return (
    <div className={`hm-head${children ? " hm-head--row" : ""}`} data-reveal>
      <div>
        {label ? <Label>{label}</Label> : null}
        <h2>{title}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
      {children}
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

export default function ServicePage({ page }) {
  const info = services.find((s) => s.path === page.route) || {};
  const others = services.filter((s) => s.path !== page.route);
  const guides = (page.guides || []).map((slug) => blogPosts.find((p) => p.slug === slug)).filter(Boolean).slice(0, 3);
  const image = page.hero.image || { src: info.image, width: 1240, height: 860, alt: info.imageAlt };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    serviceType: page.serviceType || page.title,
    description: page.hero.lead,
    url: `${SITE_URL}${page.route}`,
    image: `${SITE_URL}${image.src}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: areaServedSchema(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: page.services.title,
      itemListElement: page.services.items.map((t) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: t.title, description: t.text }
      }))
    }
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
      { "@type": "ListItem", position: 3, name: page.title }
    ]
  };

  return (
    <div className="hm-page sx">
      <JsonLd data={schema} />
      <JsonLd data={breadcrumb} />

      {/* ---------- Hero ---------- */}
      <section className="hm-hero sx-hero">
        <div className="container">
          <ol className="sx-crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li aria-current="page">{page.title}</li>
          </ol>
        </div>
        <div className="container hm-hero__inner">
          <div className="hm-hero__copy">
            <p className="hm-hero__kicker">
              <Icon name={page.icon || info.icon || "globe"} size={16} /> {page.hero.kicker}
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

          <div className={`hm-hero__visual sx-hero__visual sx-tone--${page.tone || "blue"}`}>
            <div className="hm-hero__screen">
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority sizes="(max-width: 900px) 92vw, 560px" />
            </div>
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
            <Link className="pp-link" href={plannerType[page.route] ? `/get-a-quote?type=${plannerType[page.route]}` : "/get-a-quote"}>
              Or plan your project step by step
            </Link>
          </aside>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="hm-section hm-section--soft" id="services">
        <div className="container">
          <Head label="Services" title={page.services.title} intro={page.services.intro} />
          <div className="sx-cards">
            {page.services.items.map((it, i) => (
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
        </div>
      </section>

      {/* ---------- Included ---------- */}
      <section className="hm-section" id="included">
        <div className="container sx-included">
          <div data-reveal>
            <Label>What&apos;s included</Label>
            <h2>{page.included.title}</h2>
            <p className="sx-lead">{page.included.intro}</p>
          </div>
          <ul className="sx-checks" data-reveal style={{ "--delay": "90ms" }}>
            {page.included.items.map((it) => (
              <li key={it[0]}>
                <span className="sx-checks__icon">
                  <Icon name="check" size={16} />
                </span>
                <span>
                  <strong>{it[0]}</strong>
                  <small>{it[1]}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="hm-section hm-section--soft" id="process">
        <div className="container">
          <Head label="Process" title={page.process.title} intro={page.process.intro} />
          <ol className={`hm-steps sx-steps sx-steps--${page.process.steps.length}`}>
            {page.process.steps.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--delay": `${i * 80}ms` }}>
                <span className="hm-steps__num">{String(i + 1).padStart(2, "0")}</span>
                <small>{s.when}</small>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Comparison ---------- */}
      {page.compare ? (
        <section className="hm-section" id="compare">
          <div className="container">
            <Head label="Choosing the right option" title={page.compare.title} intro={page.compare.intro} />
            <div className="sx-table" data-reveal>
              <table>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Question</span>
                    </th>
                    {page.compare.cols.map((c) => (
                      <th key={c} scope="col">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.compare.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((c, i) => (
                        <td key={i}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {page.compare.note ? (
              <p className="sx-note" data-reveal>
                <Icon name="lightbulb" size={18} /> {page.compare.note}
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ---------- Cost ---------- */}
      <section className="hm-section hm-section--soft" id="cost">
        <div className="container sx-cost">
          <div className="sx-cost__intro" data-reveal>
            <Label>Cost</Label>
            <h2>{page.cost.title}</h2>
            <p className="sx-lead">{page.cost.intro}</p>
            <div className="sx-quote">
              <strong>How our quote works</strong>
              <p>{page.cost.note}</p>
              <button type="button" className="btn btn--grad" data-quote>
                Ask for a fixed quote <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </div>
          <ol className="sx-factors">
            {page.cost.factors.map((f, i) => (
              <li key={f.title} data-reveal style={{ "--delay": `${(i % 2) * 70}ms` }}>
                <span className="sx-factors__num">{i + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Why ---------- */}
      <section className="hm-section" id="why">
        <div className="container hm-promises">
          <div className="hm-promises__intro" data-reveal>
            <Label>Why WebDigiGrow</Label>
            <h2>{page.why.title}</h2>
            <p>{page.why.intro}</p>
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
            {page.why.items.map((p, i) => (
              <li key={p.title} data-reveal style={{ "--delay": `${(i % 2) * 80}ms` }}>
                <span className="hm-icon">
                  <Icon name={p.icon} size={20} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Technology and industries ---------- */}
      <section className="hm-section hm-section--soft" id="technology">
        <div className="container">
          <Head label="Technology" title={page.tech.title} intro={page.tech.intro} />
          <div className={`hm-stack sx-stack--${page.tech.groups.length}`} data-reveal>
            {page.tech.groups.map((g) => (
              <div key={g.title} className="hm-stack__group sx-stack__group">
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="hm-sectors" data-reveal>
            <h3>{page.industries.title}</h3>
            <ul>
              {page.industries.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Locations ---------- */}
      <section className="hm-section" id="locations">
        <div className="container">
          <Head label="Where we work" title={page.local.title} />
          <div className="hm-reach">
            <div className="hm-reach__card" data-reveal>
              <span className="hm-icon">
                <Icon name="mapPin" size={20} />
              </span>
              <h3>{page.local.indiaTitle || "Delhi NCR and across India"}</h3>
              <p>{page.local.india}</p>
              <ul className="hm-links">
                {cities.map((c) => (
                  <li key={c.slug}>
                    <Link href={cityPath(c.slug)}>Website development in {c.name}</Link>
                  </li>
                ))}
                {indiaCities.map((c) => (
                  <li key={c.slug}>
                    <Link href={indiaCityPath(c.slug)}>Website &amp; app development in {c.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href={INDIA_PATH}>Website &amp; app development across India</Link>
                </li>
              </ul>
            </div>
            <div className="hm-reach__card" data-reveal style={{ "--delay": "90ms" }}>
              <span className="hm-icon">
                <Icon name="globe" size={20} />
              </span>
              <h3>{page.local.abroadTitle || "Clients outside India"}</h3>
              <p>{page.local.abroad}</p>
              <ul className="hm-links">
                {regions.map((r) => (
                  <li key={r.slug}>
                    <Link href={regionPath(r.slug)}>Web &amp; app development for {r.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href={HUB_PATH}>Working with us from abroad</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {guides.length ? <BlogGrid posts={guides} title={page.guidesTitle} intro={page.guidesIntro} /> : null}

      <Faq faqs={page.faqs} title={page.faqTitle} eyebrow="FAQs" />

      <ContactBlock heading={page.contactHeading} />

      {/* ---------- Other services ---------- */}
      <section className="hm-section sx-others">
        <div className="container">
          <Head label="More services" title="Everything your business needs online" />
          <ul className="hm-solutions">
            {others.map((s) => (
              <li key={s.path}>
                <Link href={s.path}>
                  <span className="hm-solutions__icon">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span>
                    <strong>{s.name}</strong>
                    <small>{s.menuNote}</small>
                  </span>
                  <Icon name="arrowRight" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
