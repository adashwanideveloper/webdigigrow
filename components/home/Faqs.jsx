import "@/styles/faqs.css";
import GumballMachine from "@/components/home/GumballMachine";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { business, whatsappLink } from "@/data/business";
import { homeFaqs } from "@/data/home";

// Questions and answers, each with its own ball from a gumball machine. Words:
// homeFaqs in data/home.js. Styles: styles/faqs.css (fq-).
const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
};

export default function Faqs() {
  return (
    <section className="fq" id="faqs">
      <JsonLd data={schema} />
      <GumballMachine items={homeFaqs} hours={business.hoursLabel}>
        <h2>Questions about website and app development</h2>
        <p>Can&apos;t find yours? Ask on a call or WhatsApp. We usually reply the same working day.</p>
        <div className="fq-ask">
          <a className="hx-btn is-wa" href={whatsappLink("Hello WebDigiGrow, I have a question.")} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={22} /> Ask on WhatsApp
          </a>
          <a className="hx-btn fq-call" href={`tel:${business.phone}`}>
            <Icon name="phone" size={19} /> {business.phoneDisplay}
          </a>
        </div>
      </GumballMachine>
    </section>
  );
}
