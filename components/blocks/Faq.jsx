import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import SectionHead from "@/components/ui/SectionHead";
import { business, whatsappLink } from "@/data/business";

// Accordion of [question, answer] pairs with FAQPage structured data.
// art: optional picture shown under the intro (used on the homepage).
export default function Faq({ faqs, title = "Questions we get asked a lot", eyebrow = null, soft = false, id, schema: withSchema = true, art = null }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
  };

  return (
    <section id={id} className={`section${soft ? " section--soft" : ""}`}>
      {withSchema ? <JsonLd data={schema} /> : null}
      <div className="container faq">
        <div className="faq__intro" data-reveal="left">
          <SectionHead eyebrow={eyebrow} title={title} intro="Can't find your answer? Ask us directly. We reply quickly." />
          <div className="faq__ask">
            <a className="btn btn--dark" href={`tel:${business.phone}`}>
              <Icon name="phone" size={18} /> {business.phoneDisplay}
            </a>
            <a className="btn btn--wa" href={whatsappLink("Hello WebDigiGrow, I have a question.")} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> Ask on WhatsApp
            </a>
          </div>
          {art ? <div className="faq__art">{art}</div> : null}
        </div>
        <div className="faq__list" data-reveal="right">
          {faqs.map(([q, a], i) => (
            <details key={q} className="faq__item" open={i === 0}>
              <summary>
                <span>{q}</span>
                <Icon name="plus" size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
