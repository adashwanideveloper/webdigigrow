import Image from "next/image";
import "@/styles/homepage.css";
import EnquiryForm from "@/components/common/EnquiryForm";
import Automation from "@/components/home/Automation";
import Choose from "@/components/home/Choose";
import Cost from "@/components/home/Cost";
import Faqs from "@/components/home/Faqs";
import FirstPaint from "@/components/home/FirstPaint";
import FirstStep from "@/components/home/FirstStep";
import Guides from "@/components/home/Guides";
import Hero from "@/components/home/Hero";
import HomeMotion from "@/components/home/HomeMotion";
import Industries from "@/components/home/Industries";
import LiveBuild from "@/components/home/LiveBuild";
import Services from "@/components/home/Services";
import Places from "@/components/home/Places";
import Problems from "@/components/home/Problems";
import Systems from "@/components/home/Systems";
import Technology from "@/components/home/Technology";
import EnquiryFields from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// The home page. Text and links: data/home.js. Styles: styles/homepage.css
// (wd-).
// Motion: HomeMotion.jsx, ScrollScenes.jsx and the small client components
// imported above; everything is readable without any of them.

const PHOTO = "/assets/img/home/tech";

export default function HomePage() {
  return (
    <div className="wd" suppressHydrationWarning>
      <FirstPaint />

      {/* ---------- 1 and 2. Hero, figures, technology strip ---------- */}
      <Hero />

      {/* ---------- 3. Services ---------- */}
      <Services />

      {/* ---------- 4. AI and automation ---------- */}
      <Automation />

      {/* ---------- 5. Industries ---------- */}
      <Industries />

      {/* ---------- 6. Live build ---------- */}
      <LiveBuild />

      {/* ---------- 7. Products ---------- */}
      <Systems />

      {/* ---------- 8. Problems and fixes ---------- */}
      <Problems />

      {/* ---------- 9. Technology ---------- */}
      <Technology />

      {/* ---------- 10. Banner ---------- */}
      <FirstStep />

      {/* ---------- 11. How to choose ---------- */}
      <Choose />

      {/* ---------- 12. Cost and time ---------- */}
      <Cost />

      {/* ---------- 13. Places ---------- */}
      <Places />

      {/* ---------- 14. Guides ---------- */}
      <Guides />

      {/* ---------- 15. Questions ---------- */}
      <Faqs />

      {/* ---------- 16. Enquiry ---------- */}
      <section className="wd-contact" id="contact">
        <Image className="wd-contact__bg" src={`${PHOTO}/contact-team.webp`} alt="" width={1536} height={864} sizes="100vw" />
        <div className="container">
          <div className="wd-contact__copy" data-reveal>
            <h2>
              Have a website or app in mind? <em>Let&apos;s build it properly.</em>
            </h2>
            <p>Tell us what you want to build. You get a clear plan, a timeline and one fixed quote, usually the same working day.</p>
            <ol>
              {[
                ["We read your brief", "And reply with questions or ideas."],
                ["A short call", "15 to 20 minutes about goals and must-haves."],
                ["A fixed quote", "Scope, timeline and one price, in writing."]
              ].map(([a, b], i) => (
                <li key={a}>
                  <i>{i + 1}</i>
                  <span>
                    <b>{a}</b> {b}
                  </span>
                </li>
              ))}
            </ol>
            <ul>
              <li>
                <a href={`tel:${business.phone}`}>
                  <Icon name="phone" size={20} /> {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={20} /> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`}>
                  <Icon name="mail" size={20} /> {business.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="wd-contact__form" data-reveal="right">
            <h3>Get your free quote</h3>
            <EnquiryForm source="contact-section">
              <EnquiryFields idPrefix="contact" />
            </EnquiryForm>
          </div>
        </div>
      </section>
      <HomeMotion />
    </div>
  );
}
