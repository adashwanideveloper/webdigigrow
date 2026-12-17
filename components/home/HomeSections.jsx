import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";

// The home page sections. The tone is deliberately calm: plain labels,
// one-colour headings, white and light-grey bands, and motion limited to a
// soft reveal on scroll and a slow float on the hero phone.

function Label({ children }) {
  return <span className="hm-label">{children}</span>;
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

/* ---------- 1. Hero ---------- */

export function HmHero() {
  return (
    <section className="hm-hero">
      <div className="container hm-hero__inner">
        <div className="hm-hero__copy">
          <p className="hm-hero__kicker">
            <Icon name="mapPin" size={16} /> Delhi, India · Clients across India and worldwide
          </p>
          <h1>Website &amp; App Development Company in Delhi</h1>
          <p className="hm-hero__lead">
            We design and build business websites, online stores, Android and iOS apps, CRMs and custom software. Every project
            starts with a written scope and a fixed quote, you see progress on a preview link every week, and the code, domain
            and accounts are yours from day one.
          </p>

          <div className="hm-hero__actions">
            <button type="button" className="btn btn--grad hm-btn" data-quote>
              Get a free quote <Icon name="arrowRight" size={18} />
            </button>
            <a className="btn hm-btn hm-btn--line" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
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
              <Icon name="lock" size={18} /> NDA on request
            </li>
          </ul>
        </div>

        <div className="hm-hero__visual" aria-hidden="true">
          <div className="hm-hero__screen">
            <Image
              src="/assets/img/home/web-laptop.webp"
              alt=""
              width={1240}
              height={860}
              priority
              sizes="(max-width: 900px) 92vw, 560px"
            />
          </div>
          <div className="hm-hero__badge">
            <Icon name="google" size={18} />
            <strong>{business.googleRating.toFixed(1)}</strong>
            <Stars />
          </div>
          <div className="hm-hero__note">
            <span className="hm-hero__note-icon">
              <Icon name="check" size={16} />
            </span>
            <span>
              <strong>Preview link updated</strong>
              <small>Week 3 · Booking flow ready</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Facts ---------- */

const facts = [
  { value: business.googleRating.toFixed(1), text: `Google rating from ${business.googleReviewCount} client reviews` },
  { value: "Fixed", text: "quote and written scope before any work starts" },
  { value: "Weekly", text: "preview link to click through your project" },
  { value: "100%", text: "of the code, domain and accounts in your name" }
];

export function HmFacts() {
  return (
    <section className="hm-facts" aria-label="At a glance">
      <div className="container">
        <ul className="hm-facts__list">
          {facts.map((f) => (
            <li key={f.value}>
              <strong>{f.value}</strong>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. Services ---------- */

const featured = [
  {
    href: "/website-development",
    icon: "globe",
    title: "Website Development",
    text: "Business websites, online stores, landing pages and web applications, built on Next.js, WordPress or Shopify depending on how you want to manage the site.",
    image: "/assets/img/home/web-laptop.webp",
    width: 1240,
    height: 860,
    alt: "Sample clinic website with online booking on a laptop and a phone",
    points: ["Business & corporate websites", "E-commerce & Shopify stores", "Landing pages for ads", "Web apps & customer portals", "Redesigns & speed fixes"]
  },
  {
    href: "/app-development",
    icon: "smartphone",
    title: "Mobile App Development",
    text: "Android and iPhone apps for bookings, orders, deliveries, field teams and loyalty, together with the admin panel and backend that run them.",
    image: "/assets/img/home/app-phones.webp",
    width: 1000,
    height: 960,
    alt: "Sample food ordering and appointment booking apps on two phones",
    points: ["Android & iOS apps", "React Native & Flutter", "Admin panels & APIs", "Play Store & App Store launch", "Maintenance & updates"]
  }
];

const more = [
  { href: "/crm-development", icon: "layers", tone: "violet", title: "CRM Development", text: "Lead capture, follow-ups, quotes and a sales pipeline built around how your team actually sells." },
  { href: "/custom-software-development", icon: "code", tone: "teal", title: "Custom Software", text: "Portals, dashboards, ERP and inventory tools that replace spreadsheets and manual work." },
  { href: "/ai-ml-automation", icon: "cpu", tone: "pink", title: "AI & Automation", text: "Chatbots, WhatsApp automation and document processing that save your team hours every week." },
  { href: "/digital-marketing-seo", icon: "trendingUp", tone: "orange", title: "SEO & Digital Marketing", text: "Technical SEO, Google Business Profile and content that bring enquiries, not just visits." },
  { href: "/branding-design", icon: "penTool", tone: "amber", title: "Branding & UI/UX Design", text: "Logos, brand identity and interface design that make a new business look established." }
];

export function HmServices() {
  return (
    <section className="hm-section" id="services">
      <div className="container">
        <div className="hm-head hm-head--row" data-reveal>
          <div>
            <Label>Services</Label>
            <h2>Website, app and software development under one roof</h2>
            <p>
              Most clients come to us for a website or a mobile app. Many stay for the CRM, automation and marketing that make it
              pay for itself.
            </p>
          </div>
          <Link className="btn btn--ghost" href="/services">
            All services
          </Link>
        </div>

        <div className="hm-feature">
          {featured.map((s, i) => (
            <article key={s.href} className="hm-feature__card" data-reveal style={{ "--delay": `${i * 90}ms` }}>
              <div className="hm-feature__body">
                <span className="hm-icon">
                  <Icon name={s.icon} size={22} />
                </span>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.text}</p>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" size={16} /> {p}
                    </li>
                  ))}
                </ul>
                <Link className="text-link" href={s.href} aria-label={`More about ${s.title}`}>
                  Learn more <Icon name="arrowRight" size={16} />
                </Link>
              </div>
              <div className="hm-feature__img">
                <Image src={s.image} alt={s.alt} width={s.width} height={s.height} sizes="(max-width: 900px) 90vw, 520px" />
              </div>
            </article>
          ))}
        </div>

        <div className="hm-more">
          {more.map((s, i) => (
            <Link key={s.href} href={s.href} className={`hm-more__card lp-icon--${s.tone}`} data-reveal style={{ "--delay": `${(i % 5) * 70}ms` }}>
              <span className="hm-icon hm-icon--tone">
                <Icon name={s.icon} size={20} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="hm-more__go" aria-hidden="true">
                <Icon name="arrowUpRight" size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Solutions ---------- */

const solutions = [
  { href: "/website-development", icon: "globe", title: "Business websites", text: "Company, service and multi-location sites" },
  { href: "/ecommerce-website-development", icon: "cart", title: "E-commerce & Shopify stores", text: "Catalogue, cart, payments and shipping" },
  { href: "/web-application-development", icon: "layout", title: "Web applications & portals", text: "Customer, dealer and partner portals" },
  { href: "/app-development", icon: "smartphone", title: "Android & iOS apps", text: "Booking, ordering, delivery and loyalty apps" },
  { href: "/dashboard-development", icon: "barChart", title: "Business dashboards", text: "Sales, operations and finance in one view" },
  { href: "/crm-development", icon: "users", title: "CRM & lead management", text: "Every enquiry tracked to a sale" },
  { href: "/clinic-management-software", icon: "heartPulse", title: "Clinic management software", text: "Appointments, records and billing" },
  { href: "/field-sales-tracking-app", icon: "mapPin", title: "Field sales tracking apps", text: "Visits, orders and attendance on the go" },
  { href: "/whatsapp-business-api-automation", icon: "whatsapp", title: "WhatsApp Business API automation", text: "Replies, reminders and lead routing" },
  { href: "/blog/online-booking-system", icon: "calendar", title: "Online booking systems", text: "Slots, payments and reminders" },
  { href: "/mvp-development", icon: "rocket", title: "MVPs for startups", text: "A focused first version, launched fast" },
  { href: "/custom-software-development", icon: "grid", title: "ERP & inventory software", text: "Stock, orders, production and invoices" }
];

export function HmSolutions() {
  return (
    <section className="hm-section hm-section--soft">
      <div className="container">
        <div className="hm-head" data-reveal>
          <Label>What we build</Label>
          <h2>Solutions businesses ask us for</h2>
          <p>
            These are the systems we build most often. If yours is not on the list, describe it to us and we will tell you honestly
            how we would approach it.
          </p>
        </div>
        <ul className="hm-solutions">
          {solutions.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--delay": `${(i % 3) * 60}ms` }}>
              <Link href={s.href}>
                <span className="hm-solutions__icon">
                  <Icon name={s.icon} size={20} />
                </span>
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.text}</small>
                </span>
                <Icon name="arrowRight" size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 5. Process ---------- */

const steps = [
  {
    title: "Discovery call",
    when: "Day 1",
    text: "We listen to how your business works today and what the website or app has to achieve. Free, with no obligation.",
    get: "Honest advice on what you need and what you can skip"
  },
  {
    title: "Written scope & fixed quote",
    when: "Within a few days",
    text: "Pages or screens, features, timeline and cost, written down and agreed before any work begins.",
    get: "A document you can hold us to"
  },
  {
    title: "Design & development",
    when: "Weekly previews",
    text: "You approve the design first. Then we build, and every week you get a link to click through and comment on.",
    get: "No surprises at the end"
  },
  {
    title: "Launch & support",
    when: "Go-live and after",
    text: "We test on real phones and browsers, go live, set up Search Console and Analytics, and stay on for fixes and updates.",
    get: "Code, logins and documentation handed over"
  }
];

export function HmProcess() {
  return (
    <section className="hm-section">
      <div className="container">
        <div className="hm-head" data-reveal>
          <Label>How we work</Label>
          <h2>A clear process from the first call to launch</h2>
          <p>You always know what is happening this week, what comes next and what it costs.</p>
        </div>
        <ol className="hm-steps">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--delay": `${i * 90}ms` }}>
              <span className="hm-steps__num">{String(i + 1).padStart(2, "0")}</span>
              <small>{s.when}</small>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className="hm-steps__get">
                <Icon name="check" size={16} /> {s.get}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 6. Commitments ---------- */

const promises = [
  { icon: "fileText", title: "Written scope and fixed quote", text: "The cost is agreed before work starts. New ideas are quoted separately, never added quietly to the bill." },
  { icon: "layout", title: "A preview link every week", text: "You see real progress, not status reports, so problems are caught in days rather than months." },
  { icon: "key", title: "You own everything", text: "Source code, domain, hosting and app store accounts are registered in your name. No lock-in." },
  { icon: "gauge", title: "Fast and ready for Google", text: "Clean structure, page titles, schema and Core Web Vitals are part of the build, not an add-on." },
  { icon: "shield", title: "Secure by default", text: "HTTPS, hashed passwords, role-based access and backups, with an NDA whenever you need one." },
  { icon: "headphones", title: "Support after launch", text: "Fixes, updates and new features from the same team that built it, usually replied to the same working day." }
];

export function HmPromises() {
  return (
    <section className="hm-section hm-section--soft">
      <div className="container hm-promises">
        <div className="hm-promises__intro" data-reveal>
          <Label>Why WebDigiGrow</Label>
          <h2>What you can hold us to</h2>
          <p>Promises are easy to make. These are the ones we write into every project.</p>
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
          {promises.map((p, i) => (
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
  );
}

/* ---------- 7. Technology ---------- */

const stack = [
  { title: "Websites", items: ["Next.js", "React", "WordPress", "Shopify", "WooCommerce"] },
  { title: "Mobile apps", items: ["React Native", "Flutter", "Android", "iOS"] },
  { title: "Backend & APIs", items: ["Node.js", "Python", "REST APIs", "Admin panels"] },
  { title: "Data & hosting", items: ["PostgreSQL", "MySQL", "Firebase", "Cloud hosting"] },
  { title: "Integrations", items: ["Razorpay & UPI", "Stripe", "WhatsApp API", "Google Maps", "SMS & OTP"] }
];

export function HmStack() {
  return (
    <section className="hm-section">
      <div className="container">
        <div className="hm-head" data-reveal>
          <Label>Technology</Label>
          <h2>Modern, proven technology</h2>
          <p>We choose the stack that fits your project and your budget, not the one that is fashionable this year.</p>
        </div>
        <div className="hm-stack" data-reveal>
          {stack.map((g) => (
            <div key={g.title} className="hm-stack__group">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Where we work ---------- */

const sectors = [
  "Clinics & healthcare",
  "Schools & coaching",
  "Real estate",
  "Restaurants & cafés",
  "Retail & e-commerce",
  "Salons, spas & gyms",
  "Travel & hotels",
  "Logistics & delivery",
  "Manufacturers & exporters",
  "Agencies & startups"
];

export function HmReach() {
  return (
    <section className="hm-section hm-section--soft">
      <div className="container">
        <div className="hm-head" data-reveal>
          <Label>Where we work</Label>
          <h2>Based in Delhi, working across India and worldwide</h2>
        </div>
        <div className="hm-reach">
          <div className="hm-reach__card" data-reveal>
            <span className="hm-icon">
              <Icon name="mapPin" size={20} />
            </span>
            <h3>Delhi NCR and across India</h3>
            <p>
              We work with businesses all over Delhi, from Wazirpur, Ashok Vihar, Pitampura and Rohini to South and West Delhi, and
              across Noida, Gurugram, Ghaziabad and Faridabad. Clients elsewhere in India work with us over calls, video and
              WhatsApp in exactly the same way.
            </p>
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
            <h3>Clients outside India</h3>
            <p>
              Businesses and agencies in the USA, the UK, Germany, Canada, Australia and the UAE work with us on a fixed-price
              project, a dedicated developer or a white-label basis, with an agreed call window in their time zone.
            </p>
            <ul className="hm-links">
              {regions.map((r) => (
                <li key={r.slug}>
                  <Link href={regionPath(r.slug)}>Web &amp; app development for {r.name}</Link>
                </li>
              ))}
              <li>
                <Link href={HUB_PATH}>How we work with clients abroad</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="hm-sectors" data-reveal>
          <h3>Industries we build for</h3>
          <ul>
            {sectors.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
