import Link from "next/link";
import CtaBand from "@/components/blocks/CtaBand";
import Faq from "@/components/blocks/Faq";
import LpIndustries from "@/components/landing/LpIndustries";
import LpProcess from "@/components/landing/LpProcess";
import LpServices from "@/components/landing/LpServices";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";

export const metadata = pageMetadata({
  title: "Website, App & Software Development Services | WebDigiGrow",
  description:
    "Website development, Android & iOS apps, e-commerce, CRM, custom software, AI automation, SEO and branding for businesses in Delhi NCR and across India.",
  path: "/services"
});

const tones = ["blue", "green", "violet", "teal", "pink", "orange", "amber"];

const included = [
  {
    icon: "globe",
    tone: "blue",
    title: "Websites & online stores",
    href: "/website-development",
    items: ["Mobile-first design", "Enquiry forms, Call & WhatsApp buttons", "On-page SEO and Google Search Console", "Speed and security setup"]
  },
  {
    icon: "smartphone",
    tone: "green",
    title: "Mobile apps",
    href: "/app-development",
    items: ["Android & iOS from one codebase", "Login, payments and notifications", "Admin panel to manage content", "Play Store & App Store publishing"]
  },
  {
    icon: "layers",
    tone: "violet",
    title: "CRM & custom software",
    href: "/crm-development",
    items: ["Workflow mapping before we build", "Dashboards and role-based access", "WhatsApp, email and payment integrations", "Training and handover"]
  },
  {
    icon: "trendingUp",
    tone: "orange",
    title: "SEO & marketing",
    href: "/digital-marketing-seo",
    items: ["Local SEO and Google Business Profile", "Google Ads and Meta Ads", "Call, WhatsApp and form tracking", "Monthly reporting in plain language"]
  }
];

// The seven services as a quick-jump panel beside the page heading.
function ServiceIndex() {
  return (
    <nav className="svc-index" aria-label="Our services">
      <p className="svc-index__label">Jump to a service</p>
      <ul>
        {services.map((s, i) => (
          <li key={s.path} style={{ "--i": i }}>
            <Link href={s.path} className={`lp-icon--${tones[i]}`}>
              <span className={`lp-icon lp-icon--${tones[i]} lp-icon--sm`}>
                <Icon name={s.icon} size={16} />
              </span>
              <span>
                <strong>{s.name}</strong>
                <small>{s.menuNote}</small>
              </span>
              <Icon name="arrowRight" size={16} className="svc-index__go" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our services"
        icon="grid"
        title="Website, mobile app and software development services"
        current="Services"
        intro="Everything you need to win customers online, from one team: a website that ranks, an app your customers use, and the systems and marketing behind them."
        media={<ServiceIndex />}
      >
        <div className="sp-hero__actions">
          <button type="button" className="btn btn--grad lp-btn-lg" data-quote>
            Get a free quote <Icon name="arrowRight" size={18} />
          </button>
          <a className="btn btn--wa lp-btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp us
          </a>
        </div>
        <a className="lp-hero__call" href={`tel:${business.phone}`}>
          <span className="lp-hero__call-icon">
            <Icon name="phone" size={18} />
          </span>
          <span>
            <small>Call us now</small>
            <strong>{business.phoneDisplay}</strong>
          </span>
        </a>
      </PageHero>

      <LpServices standalone />

      <section className="hm-section hm-section--soft">
        <div className="container">
          <div className="hm-head" data-reveal>
            <span className="lp-eyebrow">Solutions</span>
            <h2>Specific systems we build</h2>
            <p>
              Focused pages for the projects businesses ask us about most, from dashboards and clinic software to Android, iOS and
              e-commerce development.
            </p>
          </div>
          <ul className="hm-solutions">
            {solutions.map((s, i) => (
              <li key={s.path} data-reveal style={{ "--delay": `${(i % 3) * 60}ms` }}>
                <Link href={s.path}>
                  <span className="hm-solutions__icon">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span>
                    <strong>{s.name}</strong>
                    <small>{s.note}</small>
                  </span>
                  <Icon name="arrowRight" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section sp-included sp--blue">
        <div className="container">
          <div className="lp-head lp-head--center" data-reveal>
            <span className="lp-eyebrow">What&apos;s included</span>
            <h2>
              Every project comes <span className="grad-text">ready to bring you business</span>
            </h2>
            <p>These come as standard. No hidden add-ons later.</p>
          </div>
          <ul className="inc-grid">
            {included.map((group, i) => (
              <li key={group.title} className={`inc-card lp-icon--${group.tone}`} data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <span className="inc-card__icon">
                  <Icon name={group.icon} size={24} />
                </span>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={15} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link className="inc-card__link" href={group.href}>
                  Learn more <Icon name="arrowRight" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LpProcess />
      <LpIndustries />
      <Faq faqs={generalFaqs} soft />
      <CtaBand />
    </PageShell>
  );
}
