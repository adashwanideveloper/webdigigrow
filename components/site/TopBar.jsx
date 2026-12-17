import Icon from "@/components/ui/Icon";
import { business } from "@/data/business";

// Quiet contact strip above the header on every page: what WebDigiGrow does,
// when it is open, and the phone number and email as plain links. The
// header below carries the call, WhatsApp and quote buttons.
export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <p className="topbar__note">
          <strong>Website &amp; App Development Company in Delhi</strong>
          <span className="topbar__sep" aria-hidden="true">·</span>
          <span>{business.serviceAreaLabel}</span>
          <span className="topbar__sep topbar__hours" aria-hidden="true">·</span>
          <span className="topbar__hours">{business.hoursLabel}</span>
        </p>

        <p className="topbar__contact">
          <a href={`tel:${business.phone}`}>
            <Icon name="phone" size={14} />
            <span className="topbar__label">Call / WhatsApp</span> {business.phoneDisplay}
          </a>
          <a className="topbar__mail" href={`mailto:${business.email}`}>
            <Icon name="mail" size={14} /> {business.email}
          </a>
        </p>
      </div>
    </div>
  );
}
