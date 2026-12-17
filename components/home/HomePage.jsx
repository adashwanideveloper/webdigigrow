import Link from "next/link";
import BlogGrid from "@/components/blocks/BlogGrid";
import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import BuildPicker from "@/components/home/BuildPicker";
import NcrMap from "@/components/landing/NcrMap";
import Icon from "@/components/ui/Icon";
import { blogPosts } from "@/data/blogPosts";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { chooseItems, delhiAreas, homeFaqs } from "@/data/home";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";

// The home page. Styles: styles/homepage.css (hp- classes). Every picture on
// it is drawn in code, so text stays sharp on any screen.

function Stars({ size = 14 }) {
  return (
    <span className="hp-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" size={size} />
      ))}
    </span>
  );
}

/* ---------- Hero scene: a client website, its app and live signals ---------- */

function HeroScene() {
  return (
    <div className="hp-scene" aria-hidden="true">
      <div className="hp-browser">
        <div className="hp-browser__bar">
          <span className="hp-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="hp-browser__url">
            <Icon name="lock" size={11} /> kapoorsteel.in
          </span>
        </div>
        <div className="hp-site">
          <div className="hp-site__nav">
            <span className="hp-site__logo">
              <b>K</b> Kapoor Steel
            </span>
            <span className="hp-site__links">
              <i>Products</i>
              <i>Industries</i>
              <i>Contact</i>
            </span>
          </div>
          <div className="hp-site__hero">
            <small>Wazirpur Industrial Area, Delhi</small>
            <strong>Stainless steel sheets, coils & pipes</strong>
            <span>Wholesale supply to fabricators across India.</span>
            <span className="hp-site__btns">
              <i className="is-blue">Get a quote</i>
              <i className="is-green">WhatsApp</i>
            </span>
          </div>
          <div className="hp-site__cards">
            {["Sheets", "Coils", "Pipes"].map((t, i) => (
              <span key={t} className={`hp-site__card hp-site__card--${i}`}>
                <i />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hp-phone">
        <div className="hp-phone__notch" />
        <div className="hp-phone__head">
          <small>Today</small>
          <strong>Orders</strong>
        </div>
        {[
          ["#1042", "Dispatched", "green"],
          ["#1043", "Packed", "blue"],
          ["#1044", "New", "amber"]
        ].map(([id, state, tone]) => (
          <div key={id} className="hp-phone__row">
            <span>
              <b>Order {id}</b>
              <small>Sharma Fabricators</small>
            </span>
            <em className={`is-${tone}`}>{state}</em>
          </div>
        ))}
        <span className="hp-phone__btn">+ New order</span>
      </div>

      <div className="hp-chip hp-chip--lead">
        <span className="hp-chip__icon is-green">
          <Icon name="whatsapp" size={16} />
        </span>
        <span>
          <strong>New enquiry</strong>
          <small>From Google · 2 min ago</small>
        </span>
      </div>

      <div className="hp-chip hp-chip--score">
        <svg viewBox="0 0 36 36" className="hp-ring">
          <circle cx="18" cy="18" r="15.5" className="hp-ring__track" />
          <circle cx="18" cy="18" r="15.5" className="hp-ring__value" />
        </svg>
        <span>
          <strong>98</strong>
          <small>Mobile speed score</small>
        </span>
      </div>
    </div>
  );
}

/* ---------- Website section visual: what makes a site bring enquiries ---------- */

function SiteAnatomy() {
  const notes = [
    ["1", "A clear offer in the first screen"],
    ["2", "Call and WhatsApp one tap away"],
    ["3", "A page for every service and area"],
    ["4", "Enquiries straight to your inbox"]
  ];
  return (
    <div className="hp-anatomy" aria-hidden="true">
      <div className="hp-anatomy__page">
        <div className="hp-anatomy__nav">
          <i className="w1" />
          <span>
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="hp-anatomy__hero">
          <span className="hp-anatomy__pin">1</span>
          <i className="h1" />
          <i className="h2" />
          <i className="p" />
          <span className="hp-anatomy__ctas">
            <b className="is-blue" />
            <b className="is-green" />
            <span className="hp-anatomy__pin">2</span>
          </span>
        </div>
        <div className="hp-anatomy__grid">
          <span className="hp-anatomy__pin">3</span>
          {[0, 1, 2].map((i) => (
            <span key={i}>
              <i className="ic" />
              <i className="t" />
              <i className="l" />
            </span>
          ))}
        </div>
        <div className="hp-anatomy__form">
          <span className="hp-anatomy__pin">4</span>
          <i />
          <i />
          <b />
        </div>
      </div>
      <ol className="hp-anatomy__notes">
        {notes.map(([n, t]) => (
          <li key={n}>
            <span>{n}</span>
            {t}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Application section visual: dashboard and field app ---------- */

function AppScene() {
  const bars = [42, 64, 50, 78, 58, 88, 72];
  return (
    <div className="hp-appscene" aria-hidden="true">
      <div className="hp-dash">
        <div className="hp-dash__head">
          <strong>Sales overview</strong>
          <small>This week</small>
        </div>
        <div className="hp-dash__kpis">
          {[
            ["Orders", "128", "+12%"],
            ["Dispatched", "96", "+8%"],
            ["New leads", "41", "+15%"]
          ].map(([k, v, d]) => (
            <span key={k}>
              <small>{k}</small>
              <b>{v}</b>
              <em>{d}</em>
            </span>
          ))}
        </div>
        <div className="hp-dash__chart">
          {bars.map((h, i) => (
            <i key={i} style={{ "--h": `${h}%`, "--i": i }} />
          ))}
        </div>
        <div className="hp-dash__days">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
      </div>

      <div className="hp-phone hp-phone--app">
        <div className="hp-phone__notch" />
        <div className="hp-phone__head">
          <small>Field team</small>
          <strong>Today&apos;s visits</strong>
        </div>
        {[
          ["Gupta Stores", "Checked in", "green"],
          ["Mehta Agencies", "Order booked", "blue"],
          ["Arora Traders", "Next · 3:30", "amber"]
        ].map(([n, s, tone]) => (
          <div key={n} className="hp-phone__row">
            <span>
              <b>{n}</b>
              <small>Rohini, Delhi</small>
            </span>
            <em className={`is-${tone}`}>{s}</em>
          </div>
        ))}
        <span className="hp-phone__btn is-green">Check in here</span>
      </div>
    </div>
  );
}

/* ---------- The page ---------- */

export default function HomePage() {
  const places = [
    ...cities.slice(0, 3).map((c) => ({ href: cityPath(c.slug), label: c.name })),
    ...indiaCities.slice(0, 3).map((c) => ({ href: indiaCityPath(c.slug), label: c.name })),
    ...regions.filter((r) => ["usa", "uk", "uae"].includes(r.slug)).map((r) => ({ href: regionPath(r.slug), label: r.short }))
  ];

  return (
    <div className="hp">
      {/* ---------- 1. Hero ---------- */}
      <section className="hp-hero">
        <div className="container hp-hero__inner">
          <div className="hp-hero__copy">
            <a className="hp-hero__badge" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="google" size={16} />
              <strong>{business.googleRating.toFixed(1)}</strong>
              <Stars size={13} />
              <span>{business.googleReviewCount} reviews · Delhi, India</span>
            </a>
            <h1>
              Website &amp; Application Development Company in{" "}
              <span className="hp-hero__place">
                Delhi
                <svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 8.5c18-5 38-6.5 58-5.5s40 3 58 1" />
                </svg>
              </span>
            </h1>
            <p className="hp-hero__lead">
              We design and build websites that bring enquiries, and the apps, portals and business software that save your team
              hours every week. A fixed quote before we start, a working preview every week, and everything in your name.
            </p>
            <div className="hp-hero__actions">
              <button type="button" className="btn btn--grad hp-btn" data-quote>
                Get a free quote <Icon name="arrowRight" size={18} />
              </button>
              <Link className="btn hp-btn hp-btn--line" href="/get-a-quote">
                Plan your project
              </Link>
            </div>
            <p className="hp-hero__talk">
              Or talk to us now:{" "}
              <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a> ·{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </p>
            <ul className="hp-hero__proof">
              <li>
                <strong>{business.yearsInBusiness}+ years</strong>
                <span>building for businesses</span>
              </li>
              <li>
                <strong>Fixed quote</strong>
                <span>in writing, before we start</span>
              </li>
              <li>
                <strong>100% yours</strong>
                <span>code, domain and accounts</span>
              </li>
            </ul>
          </div>
          <HeroScene />
        </div>
      </section>

      {/* ---------- 2. Where we work ---------- */}
      <section className="hp-strip" aria-label="Where we work">
        <div className="container hp-strip__inner">
          <p>Working with businesses in</p>
          <ul>
            {places.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
            <li>
              <Link href={INDIA_PATH}>All of India</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- 3. Website development ---------- */}
      <section className="hp-section" id="website-development">
        <div className="container hp-pillar">
          <div className="hp-pillar__copy" data-reveal>
            <span className="hp-label">Websites</span>
            <h2>Website development company in Delhi</h2>
            <p className="hp-lead">
              Most customers judge a business by its website, on their phone, in a few seconds. We build websites that load fast,
              explain clearly what you offer and where, and turn visitors into calls, WhatsApp chats and enquiries.
            </p>
            <ul className="hp-checks">
              {[
                "Business & corporate websites",
                "E-commerce & Shopify stores",
                "Landing pages for Google & Meta ads",
                "Redesigns & speed fixes",
                "Local SEO & Google Business Profile",
                "Hosting, security & support"
              ].map((t) => (
                <li key={t}>
                  <Icon name="check" size={16} /> {t}
                </li>
              ))}
            </ul>
            <div className="hp-pillar__links">
              <Link className="btn btn--grad" href="/website-development">
                Website development services <Icon name="arrowRight" size={16} />
              </Link>
              <Link className="hp-link" href="/ecommerce-website-development">
                E-commerce websites <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </div>
          <div data-reveal style={{ "--delay": "90ms" }}>
            <SiteAnatomy />
          </div>
        </div>
      </section>

      {/* ---------- 4. Application development ---------- */}
      <section className="hp-section hp-section--tint" id="application-development">
        <div className="container hp-pillar hp-pillar--flip">
          <div className="hp-pillar__copy" data-reveal>
            <span className="hp-label">Applications</span>
            <h2>Application development company in Delhi</h2>
            <p className="hp-lead">
              When spreadsheets, phone calls and WhatsApp groups stop keeping up, we build the application that does: a mobile
              app for your customers or field team, a portal for your dealers, or the CRM and dashboards your managers open every
              morning.
            </p>
            <ul className="hp-checks">
              {[
                "Android & iOS apps",
                "Web applications & portals",
                "CRM & lead management",
                "ERP, inventory & billing",
                "Dashboards & reports",
                "WhatsApp & AI automation"
              ].map((t) => (
                <li key={t}>
                  <Icon name="check" size={16} /> {t}
                </li>
              ))}
            </ul>
            <div className="hp-pillar__links">
              <Link className="btn btn--grad" href="/app-development">
                Mobile app development <Icon name="arrowRight" size={16} />
              </Link>
              <Link className="hp-link" href="/web-application-development">
                Web applications <Icon name="arrowRight" size={16} />
              </Link>
              <Link className="hp-link" href="/custom-software-development">
                Custom software <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </div>
          <div data-reveal style={{ "--delay": "90ms" }}>
            <AppScene />
          </div>
        </div>
      </section>

      {/* ---------- 5. What do you want to build? ---------- */}
      <section className="hp-section" id="what-we-build">
        <div className="container">
          <div className="hp-head" data-reveal>
            <span className="hp-label">What we build</span>
            <h2>What do you want to build?</h2>
            <p>Pick a project to see what it usually includes and how long it takes, then plan it with us in two minutes.</p>
          </div>
          <div data-reveal>
            <BuildPicker />
          </div>
        </div>
      </section>

      {/* ---------- 6. Why us ---------- */}
      <section className="hp-section hp-section--blue" id="why-webdigigrow">
        <div className="container hp-why">
          <div className="hp-why__rating" data-reveal>
            <span className="hp-label">Why WebDigiGrow</span>
            <h2>Why businesses in Delhi choose us</h2>
            <a className="hp-score" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
              <span className="hp-score__top">
                <Icon name="google" size={20} /> Google reviews
              </span>
              <strong>{business.googleRating.toFixed(1)}</strong>
              <Stars size={18} />
              <span>Rated by {business.googleReviewCount} clients</span>
              <span className="hp-link">
                Read the reviews <Icon name="arrowUpRight" size={16} />
              </span>
            </a>
          </div>
          <ul className="hp-why__list">
            {[
              ["fileText", "A fixed quote, in writing", "Scope, timeline and one price agreed before any work starts. No surprises on the bill."],
              ["calendar", "A preview link every week", "You click through real progress every week and change direction early, not after launch."],
              ["key", "Everything in your name", "Domain, hosting, source code and app store accounts belong to you from day one."],
              ["gauge", "Fast and ready for Google", "Mobile-first, quick to load and built with SEO basics, so customers can find you."],
              ["headphones", "Support from the same team", "Fixes, updates and new features from the people who built it, usually the same day."],
              ["shield", "Secure by default", "HTTPS, safe logins, role-based access and backups, with an NDA whenever you need one."]
            ].map(([icon, title, text], i) => (
              <li key={title} data-reveal style={{ "--delay": `${(i % 2) * 80}ms` }}>
                <span className="hp-why__icon">
                  <Icon name={icon} size={20} />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 7. Process ---------- */}
      <section className="hp-section" id="process">
        <div className="container">
          <div className="hp-head" data-reveal>
            <span className="hp-label">How we work</span>
            <h2>From first call to launch in four steps</h2>
            <p>You always know what is happening this week, what comes next and what it costs.</p>
          </div>
          <ol className="hp-steps">
            {[
              ["Day 1", "Discovery call", "We learn how your business works and what the website or app must achieve. Free, with no obligation."],
              ["Within days", "Scope & fixed quote", "Pages or features, timeline and cost, written down and agreed before work begins."],
              ["Every week", "Design & build", "You approve the design first, then click through a working preview every week."],
              ["Launch", "Go live & support", "We test on real phones, launch, set up Search Console and analytics, and stay for updates."]
            ].map(([when, title, text], i) => (
              <li key={title} data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <span className="hp-steps__num">0{i + 1}</span>
                <small>{when}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 8. How to choose ---------- */}
      <section className="hp-section hp-section--soft" id="how-to-choose">
        <div className="container hp-choose">
          <div className="hp-choose__intro" data-reveal>
            <span className="hp-label">Choosing a partner</span>
            <h2>How to choose the best website and application development company in Delhi</h2>
            <p className="hp-lead">
              Every agency says it is the best. These six questions separate a good partner from an expensive mistake. Ask them
              of anyone you are considering, us included. Here are our answers.
            </p>
            <button type="button" className="btn btn--grad" data-quote>
              Ask us anything <Icon name="arrowRight" size={16} />
            </button>
          </div>
          <ol className="hp-choose__list">
            {chooseItems.map(([q, a], i) => (
              <li key={q} data-reveal style={{ "--delay": `${(i % 2) * 70}ms` }}>
                <span className="hp-choose__num">{i + 1}</span>
                <h3>{q}</h3>
                <p>{a}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 9. Delhi and beyond ---------- */}
      <section className="hp-section" id="delhi">
        <div className="container hp-local">
          <div className="hp-local__map" data-reveal>
            <NcrMap />
          </div>
          <div className="hp-local__copy" data-reveal style={{ "--delay": "90ms" }}>
            <span className="hp-label">Where we work</span>
            <h2>Serving businesses across Delhi, NCR and beyond</h2>
            <p className="hp-lead">
              From the industrial units of Wazirpur to offices in Netaji Subhash Place and clinics in Rohini, we build websites and
              apps for businesses all over Delhi. Most projects run over calls and WhatsApp, so where you are matters less than
              what you need.
            </p>
            <div className="hp-areas">
              {delhiAreas.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.areas.join(" · ")}</p>
                </div>
              ))}
            </div>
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
              <li>
                <Link href={INDIA_PATH}>Across India</Link>
              </li>
              <li>
                <Link href={HUB_PATH}>Clients abroad</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ContactBlock heading="Tell us what you want to build" />

      <Faq faqs={homeFaqs} title="Questions about website and app development" soft />

      <BlogGrid
        posts={blogPosts.slice(0, 3)}
        soft={false}
        title="Guides from our team"
        intro="Practical advice on websites, apps, CRM and SEO for growing businesses."
      />
    </div>
  );
}
