import Image from "next/image";
import Link from "next/link";
import "@/styles/homepage.css";
import EnquiryForm from "@/components/common/EnquiryForm";
import Automation from "@/components/home/Automation";
import Choose from "@/components/home/Choose";
import Cost from "@/components/home/Cost";
import FirstPaint from "@/components/home/FirstPaint";
import FirstStep from "@/components/home/FirstStep";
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
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blogPosts";
import { business, whatsappLink } from "@/data/business";
import { homeFaqs } from "@/data/home";

// The home page. Text and links: data/home.js. Styles: styles/homepage.css
// (wd-).
// Motion: HomeMotion.jsx, ScrollScenes.jsx and the small client components
// imported above; everything is readable without any of them.

const PHOTO = "/assets/img/home/tech";

const guides = ["website-development-cost-india", "how-to-choose-software-development-company", "local-seo-google-business-profile-delhi"]
  .map((slug) => blogPosts.find((p) => p.slug === slug))
  .filter(Boolean);
const guidePhotos = ["guide-cost", "guide-choose", "guide-maps"];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
};

/* ---------- Small shared pieces ---------- */

function Head({ title, long = false, children }) {
  return (
    <div className={`wd-head${long ? " is-long" : ""}`} data-reveal>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
}

function Go({ href, children }) {
  return (
    <Link href={href} className="wd-go">
      {children} <Icon name="arrowRight" size={17} />
    </Link>
  );
}

/* ---------- Page ---------- */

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
      <section className="wd-sec" id="guides">
        <div className="container">
          <Head
            title={
              <>
                Read this <em>before you hire anyone</em>
              </>
            }
          >
            <p>{blogPosts.length} practical guides on websites, apps, CRM and SEO, written for business owners.</p>
            <Go href="/blog">All guides</Go>
          </Head>
          <div className="wd-guides">
            {guides.map((g, i) => (
              <article key={g.slug} data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <Image src={`${PHOTO}/${guidePhotos[i]}.webp`} alt="" width={1024} height={768} sizes={i ? "(max-width: 900px) 92vw, 260px" : "(max-width: 900px) 92vw, 640px"} />
                <div>
                  <h3>
                    <Link href={`/blog/${g.slug}`}>{g.title}</Link>
                  </h3>
                  <p>{g.excerpt}</p>
                  <span>
                    Read the guide <Icon name="arrowRight" size={17} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 15. Questions ---------- */}
      <section className="wd-sec is-soft" id="faqs">
        <JsonLd data={faqSchema} />
        <div className="container">
          <Head
            title={
              <>
                Questions about <em>website and app development</em>
              </>
            }
          >
            <p>Can&apos;t find yours? Ask on a call or WhatsApp. We usually reply the same working day.</p>
          </Head>
          <div className="wd-faq">
            <div className="wd-faq__photo" data-reveal="left">
              <Image src={`${PHOTO}/support.webp`} alt="A support specialist with a headset answering a client at a desk" width={1024} height={768} sizes="(max-width: 1080px) 92vw, 800px" />
              <p>
                <Icon name="clock" size={18} /> {business.hoursLabel}
              </p>
              <a href={`tel:${business.phone}`}>
                <Icon name="phone" size={20} /> {business.phoneDisplay}
              </a>
              <a href={whatsappLink("Hello WebDigiGrow, I have a question.")} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={20} /> Ask on WhatsApp
              </a>
            </div>
            <div data-reveal>
              {homeFaqs.map(([q, a], i) => (
                <details key={q} name="home-faq" open={i === 0}>
                  <summary>
                    {q} <Icon name="plus" size={20} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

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
