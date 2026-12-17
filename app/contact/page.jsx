import ContactBlock from "@/components/blocks/ContactBlock";
import CtaBand from "@/components/blocks/CtaBand";
import Faq from "@/components/blocks/Faq";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Contact WebDigiGrow | Free Website & App Quote in Delhi",
  description:
    "Call, WhatsApp or email us for a free website, e-commerce or mobile app development quote. Serving Delhi NCR, all of India and clients worldwide.",
  path: "/contact"
});

const next = [
  { icon: "message", tone: "blue", title: "We reply", text: "Usually the same working day, by call, WhatsApp or email, whichever you prefer." },
  { icon: "phone", tone: "green", title: "A free call", text: "A short, no-obligation chat about your business, your customers and what you need." },
  { icon: "fileText", tone: "violet", title: "Your plan and fixed quote", text: "A written scope with every page or feature, a timeline and a fixed price to approve." }
];

// The three ways to reach us, as large tiles beside the page heading.
function ContactCard() {
  const ways = [
    { href: `tel:${business.phone}`, icon: "phone", tone: "blue", label: "Call us", value: business.phoneDisplay },
    { href: whatsappLink(), icon: "whatsapp", tone: "green", label: "WhatsApp", value: business.phoneDisplay, external: true },
    { href: `mailto:${business.email}`, icon: "mail", tone: "violet", label: "Email", value: business.email }
  ];
  return (
    <div className="ct-card">
      <p className="ct-card__label">
        <span className="lp-badge__dot" aria-hidden="true" /> Talk to us directly
      </p>
      <ul>
        {ways.map((w, i) => (
          <li key={w.label} style={{ "--i": i }}>
            <a
              href={w.href}
              className={`lp-icon--${w.tone}`}
              {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="ct-card__icon">
                <Icon name={w.icon} size={22} />
              </span>
              <span>
                <small>{w.label}</small>
                <strong>{w.value}</strong>
              </span>
              <Icon name="arrowUpRight" size={18} className="ct-card__go" />
            </a>
          </li>
        ))}
      </ul>
      <div className="ct-card__meta">
        <span>
          <Icon name="clock" size={16} /> {business.hoursLabel}
        </span>
        <span>
          <Icon name="mapPin" size={16} /> {business.serviceAreaLabel}
        </span>
        <a href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="google" size={16} /> {business.googleRating.toFixed(1)} rating on Google
        </a>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        icon="message"
        title="Get a free quote for your website or app"
        intro="Call, WhatsApp or send the form below. Tell us what you want to build and we will come back with ideas, a timeline and a fixed quote."
        current="Contact"
        tone="green"
        media={<ContactCard />}
      >
        <div className="sp-hero__actions">
          <a className="btn btn--grad lp-btn-lg" href="#enquiry">
            Send your requirement <Icon name="arrowRight" size={18} />
          </a>
          <a className="btn btn--wa lp-btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp us
          </a>
        </div>
      </PageHero>

      <ContactBlock id="enquiry" heading="Send us your requirement" />

      <section className="section sp-process sp--blue">
        <div className="container">
          <div className="lp-head lp-head--center" data-reveal>
            <span className="lp-eyebrow">What happens next</span>
            <h2>
              From your message to <span className="grad-text">a clear plan</span>
            </h2>
            <p>No pressure and no jargon. Just a quick conversation and a written plan you can compare.</p>
          </div>
          <div className="sp-steps" data-reveal style={{ "--n": next.length }}>
            <span className="sp-steps__line" aria-hidden="true">
              <span />
            </span>
            <ol className="sp-steps__list">
              {next.map((n, i) => (
                <li key={n.title} className={`sp-step lp-icon--${n.tone}`} style={{ "--i": i }}>
                  <span className="sp-step__num">
                    <Icon name={n.icon} size={24} />
                  </span>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Faq faqs={generalFaqs.slice(1, 7)} schema={false} soft />
      <CtaBand title="Prefer to talk it through?" text="Call or WhatsApp us during working hours. A quick chat is often the fastest way to a clear plan." tone="green" />
    </PageShell>
  );
}
