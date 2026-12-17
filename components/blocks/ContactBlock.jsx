import Link from "next/link";
import EnquiryForm from "@/components/common/EnquiryForm";
import EnquiryFields from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";

// Ways to reach us beside the enquiry form.
export default function ContactBlock({ id = "contact", heading = "Let's talk about your project", as: Tag = "h2" }) {
  const ways = [
    { icon: "phone", tone: "blue", label: "Call us", value: business.phoneDisplay, href: `tel:${business.phone}` },
    { icon: "whatsapp", tone: "green", label: "WhatsApp", value: "Chat with us now", href: whatsappLink(), external: true },
    { icon: "mail", tone: "amber", label: "Email", value: business.email, href: `mailto:${business.email}` }
  ];

  return (
    <section className="section contact" id={id}>
      <div className="container contact__grid">
        <div className="contact__info" data-reveal>
          <span className="eyebrow">Free consultation</span>
          <Tag>{heading}</Tag>
          <p className="lead">
            Share a few details and we will call you back with ideas, a timeline and a fixed quote. Prefer to talk now? Call or
            WhatsApp us.
          </p>
          <ul className="contact__ways">
            {ways.map((w, i) => (
              <li key={w.label} style={{ "--i": i }}>
                <a href={w.href} {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className={`icon-badge icon-badge--${w.tone}`}>
                    <Icon name={w.icon} size={20} />
                  </span>
                  <span>
                    <small>{w.label}</small>
                    <strong>{w.value}</strong>
                  </span>
                  <Icon name="arrowRight" size={18} />
                </a>
              </li>
            ))}
          </ul>
          <ul className="contact__meta">
            <li>
              <Icon name="clock" size={18} /> Mon–Sat, 10am–7pm
            </li>
            <li>
              <Icon name="mapPin" size={18} /> {business.serviceAreaLabel}
            </li>
            <li>
              <a href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="google" size={18} /> {business.googleRating.toFixed(1)} <Icon name="star" size={14} /> from {business.googleReviewCount} Google
                reviews
              </a>
            </li>
          </ul>
        </div>

        <div className="contact__form" data-reveal="scale">
          <h3>Get a free quote</h3>
          <p>We usually reply the same working day.</p>
          <EnquiryForm source={`${id}-section`}>
            <EnquiryFields idPrefix={id} />
          </EnquiryForm>
          <p className="contact__planner">
            Prefer a guided form? <Link href="/get-a-quote">Use the 2-minute project planner</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
