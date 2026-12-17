import Link from "next/link";
import CtaBand from "@/components/blocks/CtaBand";
import LpProcess from "@/components/landing/LpProcess";
import LpWhy from "@/components/landing/LpWhy";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "About WebDigiGrow: Website & App Development Company, Delhi",
  description:
    "WebDigiGrow Website & App Development is a website and mobile app company serving Delhi NCR and India. Learn how we work, what we build and why businesses choose us.",
  path: "/about"
});

const facts = [
  { icon: "award", label: "Experience", value: `${business.yearsInBusiness}+ years building websites & apps` },
  { icon: "rocket", label: "Main focus", value: "Websites · Android & iOS apps" },
  { icon: "layers", label: "Also", value: "CRM, custom software, AI, SEO & branding" },
  { icon: "mapPin", label: "Serving", value: "India & clients worldwide" },
  { icon: "clock", label: "Reply time", value: "Usually the same working day" }
];

const teams = [
  {
    icon: "palette",
    tone: "amber",
    title: "Design",
    text: "Brand identity, website and app screens, and prototypes you can click through before anything is built.",
    href: "/branding-design",
    link: "Branding & UI/UX"
  },
  {
    icon: "code",
    tone: "blue",
    title: "Development",
    text: "Fast websites, online stores, Android and iOS apps, CRMs and custom software, built on modern, proven technology.",
    href: "/website-development",
    link: "Website development"
  },
  {
    icon: "trendingUp",
    tone: "green",
    title: "Growth",
    text: "SEO, Google Business Profile, Google and Meta ads, and the tracking that shows which work brings enquiries.",
    href: "/digital-marketing-seo",
    link: "SEO & marketing"
  }
];

const values = [
  { icon: "message", tone: "blue", title: "Plain talk", text: "We explain options in simple words, tell you what you don't need, and put everything in writing." },
  { icon: "shield", tone: "green", title: "No lock-in", text: "Your domain, hosting, code and app store accounts are in your name. You are always free to leave." },
  { icon: "zap", tone: "orange", title: "Speed matters", text: "Fast pages rank better and sell more, so performance is part of every build, not an extra." },
  { icon: "headphones", tone: "violet", title: "Here after launch", text: "Updates, fixes and new features when you need them, from the same team that built it." }
];

// "Company at a glance" card shown beside the page heading.
function CompanyCard() {
  return (
    <div className="co-card">
      <div className="co-card__head">
        <Logo height={40} />
      </div>
      <ul className="co-card__facts">
        {facts.map((f, i) => (
          <li key={f.label} style={{ "--i": i }}>
            <span className="co-card__icon">
              <Icon name={f.icon} size={18} />
            </span>
            <span>
              <small>{f.label}</small>
              {f.value}
            </span>
          </li>
        ))}
      </ul>
      <a className="co-card__rating" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
        <Icon name="google" size={20} />
        <strong>{business.googleRating.toFixed(1)}</strong>
        <span className="stars" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Icon key={i} name="star" size={15} />
          ))}
        </span>
        <span>{business.googleReviewCount} Google reviews</span>
        <Icon name="arrowUpRight" size={16} />
      </a>
    </div>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About us"
        icon="users"
        title="A website and app development company built around your growth"
        intro="WebDigiGrow Website &amp; App Development designs and builds websites, Android and iOS apps and business software for companies across Delhi NCR and India, along with the SEO and marketing that bring customers to them."
        current="About us"
        media={<CompanyCard />}
      >
        <div className="sp-hero__actions">
          <button type="button" className="btn btn--grad lp-btn-lg" data-quote>
            Start a project <Icon name="arrowRight" size={18} />
          </button>
          <a className="btn btn--wa lp-btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp us
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container about-story">
          <div data-reveal="left">
            <span className="lp-eyebrow">Who we are</span>
            <h2>
              We build for <span className="grad-text">results</span>, not just for launch day
            </h2>
            <p className="sp-lead">
              For more than {business.yearsInBusiness} years we have built websites, online stores, mobile apps and business software
              for clinics, retailers, schools, service companies and startups.
            </p>
            <p>
              Most businesses don&apos;t need a complicated product. They need a website that loads fast and makes it easy to call or
              enquire, an app that makes ordering or booking simple, and a reliable partner to keep it all running. That is what we
              do, with design, development and marketing under one roof.
            </p>
            <p>
              Every project starts with a conversation about your customers and goals, then a written scope and a fixed quote. You
              see progress on a live preview as we build, and you own everything we make for you.
            </p>
          </div>

          <div className="teams" data-reveal="right">
            <p className="teams__label">Three teams, one partner</p>
            {teams.map((t, i) => (
              <Link key={t.title} href={t.href} className={`team lp-ind__card lp-ind__card--${t.tone}`} style={{ "--i": i }}>
                <span className="lp-ind__icon">
                  <Icon name={t.icon} size={24} />
                </span>
                <span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <span className="text-link">
                    {t.link} <Icon name="arrowRight" size={16} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section sp-included sp--blue">
        <div className="container">
          <div className="lp-head lp-head--center" data-reveal>
            <span className="lp-eyebrow">How we work with you</span>
            <h2>
              What you can <span className="grad-text">expect from us</span>
            </h2>
            <p>The same promises on every project, whether it is a five-page website or a full mobile app.</p>
          </div>
          <ul className="sp-bento">
            {values.map((v, i) => (
              <li key={v.title} className={`sp-bento__item lp-icon--${v.tone}`} data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <span className={`lp-icon lp-icon--${v.tone}`}>
                  <Icon name={v.icon} size={22} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LpWhy />
      <LpProcess />
      <CtaBand title="Let's build something your customers love" />
    </PageShell>
  );
}
