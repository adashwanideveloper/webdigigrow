import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// Always-visible ways to get in touch: a bottom bar on phones, floating call
// and WhatsApp buttons on larger screens. Call is blue and WhatsApp its own
// green everywhere (--call, --wa in styles/site.css).
export default function ContactDock() {
  return (
    <aside aria-label="Call, WhatsApp or quote">
      <div className="dock">
        <a className="dock__call" href={`tel:${business.phone}`}>
          <Icon name="phone" size={18} /> Call
        </a>
        <a className="dock__wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} /> WhatsApp
        </a>
        <button type="button" className="dock__quote" data-quote>
          Get a quote
        </button>
      </div>

      <a className="wa-float is-call" href={`tel:${business.phone}`} aria-label={`Call WebDigiGrow on ${business.phoneDisplay}`}>
        <Icon name="phone" size={25} />
      </a>
      <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with WebDigiGrow on WhatsApp">
        <Icon name="whatsapp" size={30} />
      </a>
    </aside>
  );
}
