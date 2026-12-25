import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// Dark strip above the header on every page. On the left, a few short
// messages take turns (CSS only); every message is in the HTML, so screen
// readers and search engines read them all. On the right, phone, WhatsApp and email.
const messages = [
  "Website & App Development Company in Delhi",
  "Free consultation and a fixed, written quote",
  business.serviceAreaLabel,
  "We usually reply the same working day"
];

export default function TopBar() {
  return (
    <div className="topbar" role="region" aria-label="Quick contact">
      <div className="container topbar__inner">
        <div className="topbar__note">
          <span className="topbar__ticker">
            <span className="topbar__track">
              {messages.map((m) => (
                <span key={m}>{m}</span>
              ))}
              <span aria-hidden="true">{messages[0]}</span>
            </span>
          </span>
        </div>

        <p className="topbar__contact">
          <a href={`tel:${business.phone}`}>
            <span className="topbar__icon is-call">
              <Icon name="phone" size={14} />
            </span>
            <span className="topbar__label">Call</span> {business.phoneDisplay}
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <span className="topbar__icon is-wa">
              <Icon name="whatsapp" size={16} />
            </span>
            WhatsApp
          </a>
          <a className="topbar__mail" href={`mailto:${business.email}`}>
            <span className="topbar__icon">
              <Icon name="mail" size={13} />
            </span>
            {business.email}
          </a>
        </p>
      </div>
    </div>
  );
}
