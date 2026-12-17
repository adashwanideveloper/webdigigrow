import Icon from "@/components/ui/Icon";
import { business } from "@/data/business";

// Blue strip above the header on every page. On the left, a few short
// messages take turns (CSS only); every message is in the HTML, so screen
// readers and search engines read them all. On the right, phone and email.
const messages = [
  "Website & App Development Company in Delhi",
  "Free consultation and a fixed, written quote",
  business.serviceAreaLabel,
  business.hoursLabel
];

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__note">
          <span className="topbar__live" aria-hidden="true" />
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
            <span className="topbar__icon">
              <Icon name="phone" size={13} />
            </span>
            <span className="topbar__label">Call / WhatsApp</span> {business.phoneDisplay}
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
