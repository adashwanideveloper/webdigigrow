import "@/styles/letter.css";
import Letter from "@/components/home/Letter";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// The enquiry form as a letter next to a post box. Styles: styles/letter.css
// (lt-). The form itself is components/common/EnquiryForm.jsx.
export default function Contact() {
  return (
    <section className="lt" id="contact">
      <Letter>
        <h2>Have a website or app in mind? Let&apos;s build it properly.</h2>
        <p>Tell us what you want to build. You get a clear plan, a timeline and one fixed quote, usually the same working day.</p>
        <ol>
          {[
            ["We read your brief", "And reply with questions or ideas.", "red"],
            ["A short call", "15 to 20 minutes about goals and must-haves.", "violet"],
            ["A fixed quote", "Scope, timeline and one price, in writing.", "green"]
          ].map(([a, b, tone], i) => (
            <li key={a} className={`tone-${tone}`}>
              <i>{i + 1}</i>
              <span>
                <b>{a}</b> {b}
              </span>
            </li>
          ))}
        </ol>
        <div className="lt-ways">
          <a className="hx-btn is-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={22} /> WhatsApp
          </a>
          <a className="hx-btn lt-call" href={`tel:${business.phone}`}>
            <Icon name="phone" size={19} /> {business.phoneDisplay}
          </a>
          <a className="lt-mail" href={`mailto:${business.email}`}>
            <Icon name="mail" size={20} /> {business.email}
          </a>
        </div>
      </Letter>
    </section>
  );
}
