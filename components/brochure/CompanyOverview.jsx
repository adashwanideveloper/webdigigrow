import Icon from "@/components/ui/Icon";
import { business } from "@/data/business";
import { industries, processSteps } from "@/data/content";
import { servicePages } from "@/data/servicePages";
import { services } from "@/data/services";
import styles from "./brochure.module.css";

export const BROCHURE_PDF = "/downloads/webdigigrow-company-overview.pdf";

// Company overview brochure. Each <section class=sheet> is one A4 page; the
// same markup is the on-screen page and, through /company-overview/print,
// the PDF. Text comes from the same data files as the website.

const svc = Object.fromEntries(services.map((s) => [s.path.slice(1), s]));
const tones = ["blue", "green", "amber", "red"];

function Sheet({ section, page, children, className = "" }) {
  return (
    <section className={`${styles.sheet} ${className}`}>
      <header className={styles.head}>
        <img src="/brand/webdigigrow-logo-dark.svg" alt="WebDigiGrow" className={styles.headLogo} />
        <span>{section}</span>
      </header>
      <div className={styles.body}>{children}</div>
      <footer className={styles.foot}>
        <span>webdigigrow.com · {business.phoneDisplay}</span>
        <b>{page}</b>
      </footer>
    </section>
  );
}

function Badge({ icon, tone = "blue", size = 18 }) {
  return (
    <span className={`${styles.badge} ${styles[tone]}`}>
      <Icon name={icon} size={size} />
    </span>
  );
}

// A full page for one of the two main services.
function MainService({ slug, page, kicker }) {
  const s = servicePages[slug];
  const info = svc[slug];
  return (
    <Sheet section={kicker} page={page}>
      <div className={styles.svcTop}>
        <div>
          <p className={styles.eyebrow}>{s.title}</p>
          <h2 className={styles.h2}>{s.overview.title}</h2>
          <p className={styles.lead}>{s.hero.lead}</p>
          <ul className={styles.checks}>
            {s.overview.summary.slice(0, 3).map((h) => (
              <li key={h}>
                <Icon name="check" size={14} /> {h}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.svcImg}>
          <img src={info.image} alt={info.imageAlt} />
        </div>
      </div>

      <h3 className={styles.h3}>{s.services.title}</h3>
      <div className={styles.grid3}>
        {s.services.items.map((item, i) => (
          <div key={item.title} className={styles.card}>
            <Badge icon={item.icon} tone={tones[i % 4]} />
            <b>{item.title}</b>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <h3 className={styles.h3}>{s.included.title}</h3>
      <div className={styles.types}>
        {s.included.items.slice(0, 6).map(([title], i) => (
          <div key={title} className={styles.type}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <b>{title}</b>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.tech}>
        <span>Built with</span>
        {s.tech.groups.flatMap((g) => g.items).slice(0, 7).map((t) => (
          <i key={t}>{t}</i>
        ))}
      </div>
    </Sheet>
  );
}

// A compact block for the other services, three or two to a page.
function SmallService({ slug, tone }) {
  const s = servicePages[slug];
  const info = svc[slug];
  return (
    <div className={styles.small}>
      <div className={styles.smallImg}>
        <img src={info.image} alt={info.imageAlt} />
      </div>
      <div className={styles.smallText}>
        <p className={`${styles.eyebrow} ${styles[`t_${tone}`]}`}>{s.title}</p>
        <h3>{s.overview.title}</h3>
        <p>{info.short}</p>
        <ul className={styles.dots}>
          {s.services.items.slice(0, 4).map((item) => (
            <li key={item.title}>{item.title}</li>
          ))}
        </ul>
        <div className={styles.tags}>
          {s.included.items.slice(0, 4).map(([title]) => (
            <span key={title}>{title}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CompanyOverview() {
  return (
    <div className={styles.wrap}>
      <div className={styles.topbar}>
        <a className={styles.back} href="/">
          &larr; Back to website
        </a>
        <a className={styles.download} href={BROCHURE_PDF} download>
          <Icon name="download" size={18} /> Download PDF
        </a>
      </div>

      {/* 1. Cover */}
      <section className={`${styles.sheet} ${styles.cover}`}>
        <div className={styles.aurora} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className={styles.coverInner}>
          <img src="/brand/webdigigrow-logo-dark.svg" alt="WebDigiGrow - Website & App Development" className={styles.coverLogo} />
          <span className={styles.edition}>Company Overview · 2026</span>
          <h1 className={styles.coverTitle}>
            Websites and apps
            <br />
            that <span>grow your business</span>
          </h1>
          <p className={styles.coverSub}>
            WebDigiGrow Website &amp; App Development is a website and mobile app development company serving Delhi NCR and businesses across India. We build
            fast websites, Android and iOS apps, CRM and custom software, and the SEO that brings customers to them.
          </p>
          <div className={styles.pills}>
            {services.map((s, i) => (
              <span key={s.path} className={styles[tones[i % 4]]}>
                <Icon name={s.icon} size={14} /> {s.name}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.coverArt}>
          <img src="/assets/img/home/app-phones.webp" alt="Sample food ordering and booking apps on two phones" />
        </div>
        <div className={styles.coverBar}>
          <div>
            <small>Website</small>
            <b>webdigigrow.com</b>
          </div>
          <div>
            <small>Call / WhatsApp</small>
            <b>{business.phoneDisplay}</b>
          </div>
          <div>
            <small>Serving</small>
            <b>Delhi NCR &amp; all of India</b>
          </div>
        </div>
      </section>

      {/* 2. About */}
      <Sheet section="About us" page="02">
        <p className={styles.eyebrow}>Who we are</p>
        <h2 className={styles.h2}>A website and app development company built around your growth</h2>
        <p className={styles.lead}>
          For more than {business.yearsInBusiness} years WebDigiGrow has built websites, online stores, mobile apps and business
          software for clinics, retailers, schools, service companies and startups across Delhi NCR and India.
        </p>
        <p className={styles.para}>
          Most businesses don&apos;t need a complicated product. They need a website that loads fast and makes it easy to call or
          enquire, an app that makes ordering or booking simple, and a reliable partner to keep it all running. Design,
          development and marketing work under one roof, so you get one team, one plan and results you can measure.
        </p>

        <div className={styles.stats}>
          <div>
            <b>{business.yearsInBusiness}+</b>
            <span>Years building websites &amp; apps</span>
          </div>
          <div>
            <b>{business.googleRating.toFixed(1)}★</b>
            <span>Google rating from {business.googleReviewCount} reviews</span>
          </div>
          <div>
            <b>100%</b>
            <span>Code, domain &amp; account ownership for you</span>
          </div>
        </div>

        <h3 className={styles.h3}>Three teams, one partner</h3>
        <div className={styles.grid3}>
          {[
            ["palette", "amber", "Design", "Brand identity, website and app screens, and clickable prototypes before anything is built."],
            ["code", "blue", "Development", "Fast websites, online stores, Android and iOS apps, CRMs and custom software on proven technology."],
            ["trendingUp", "green", "Growth", "SEO, Google Business Profile, Google and Meta ads, and tracking that shows what brings enquiries."]
          ].map(([icon, tone, title, text]) => (
            <div key={title} className={styles.card}>
              <Badge icon={icon} tone={tone} />
              <b>{title}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <h3 className={styles.h3}>What you can expect from us</h3>
        <div className={styles.values}>
          {[
            ["message", "Plain talk", "Simple words, honest advice and everything in writing."],
            ["shield", "No lock-in", "Domain, hosting, code and store accounts in your name."],
            ["zap", "Speed matters", "Fast pages rank better and sell more, on every build."],
            ["headphones", "Here after launch", "Updates, fixes and new features from the same team."]
          ].map(([icon, title, text]) => (
            <div key={title}>
              <Icon name={icon} size={18} />
              <b>{title}</b>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </Sheet>

      {/* 3. Services at a glance */}
      <Sheet section="Services" page="03">
        <p className={styles.eyebrow}>What we do</p>
        <h2 className={styles.h2}>Everything your business needs online, from one team</h2>
        <p className={styles.lead}>
          Website and mobile app development are our main focus. Around them we build the software, automation, search visibility
          and brand that help a business grow.
        </p>
        <div className={styles.glance}>
          {services.map((s, i) => (
            <div key={s.path} className={`${styles.tile} ${s.featured ? styles.tileBig : ""}`}>
              <div className={styles.tileImg}>
                <img src={s.image} alt={s.imageAlt} />
              </div>
              <div className={styles.tileText}>
                <span className={styles.tileHead}>
                  <Badge icon={s.icon} tone={tones[i % 4]} size={16} />
                  <b>{s.name}</b>
                </span>
                <p>{s.short}</p>
              </div>
            </div>
          ))}
        </div>
      </Sheet>

      {/* 4-5. Main services */}
      <MainService slug="website-development" page="04" kicker="Website development" />
      <MainService slug="app-development" page="05" kicker="Mobile app development" />

      {/* 6. Business software */}
      <Sheet section="Business software" page="06">
        <p className={styles.eyebrow}>Software that runs your business</p>
        <h2 className={styles.h2}>CRM, custom software and AI automation</h2>
        <div className={styles.smallList}>
          <SmallService slug="crm-development" tone="amber" />
          <SmallService slug="custom-software-development" tone="red" />
          <SmallService slug="ai-ml-automation" tone="blue" />
        </div>
      </Sheet>

      {/* 7. Growth and brand */}
      <Sheet section="Growth & design" page="07">
        <p className={styles.eyebrow}>Get found, look established</p>
        <h2 className={styles.h2}>SEO, digital marketing and branding</h2>
        <div className={styles.smallList}>
          <SmallService slug="digital-marketing-seo" tone="green" />
          <SmallService slug="branding-design" tone="amber" />
        </div>
        <div className={styles.note}>
          <Icon name="mapPin" size={18} />
          <span>
            <b>Local SEO for Delhi NCR.</b> We help businesses rank in Google Maps and &ldquo;near me&rdquo; searches across Delhi,
            Noida, Gurugram, Ghaziabad and Faridabad, including service-area businesses without a shopfront.
          </span>
        </div>
        <div className={styles.ask}>
          <div>
            <b>Not sure which services you need?</b>
            <p>
              Book a free consultation. We will look at your business and goals and suggest the right mix of website, app and
              marketing, with a fixed quote.
            </p>
          </div>
          <span className={styles.askPhone}>
            <Icon name="phone" size={16} /> {business.phoneDisplay}
          </span>
        </div>
      </Sheet>

      {/* 8. How we work */}
      <Sheet section="How we work" page="08">
        <p className={styles.eyebrow}>From first call to launch</p>
        <h2 className={styles.h2}>A clear process with your approval at every stage</h2>
        <ol className={styles.steps}>
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <span className={`${styles.stepNum} ${styles[tones[i % 4]]}`}>{i + 1}</span>
              <b>{step.title}</b>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className={styles.promises}>
          {[
            ["fileText", "Fixed, written quote", "Every page or feature listed, with a timeline, before any work starts."],
            ["globe", "Live preview link", "Follow progress every week instead of waiting until the end."],
            ["key", "You own everything", "Code, designs, domain and store accounts are set up in your name."],
            ["headphones", "Support after launch", "Fixes, updates and new features from the team that built it."]
          ].map(([icon, title, text], i) => (
            <div key={title}>
              <Badge icon={icon} tone={tones[i % 4]} />
              <span>
                <b>{title}</b>
                {text}
              </span>
            </div>
          ))}
        </div>

        <h3 className={styles.h3}>Businesses we build for</h3>
        <div className={styles.industries}>
          {industries.map((ind, i) => (
            <div key={ind.name}>
              <Badge icon={ind.icon} tone={tones[i % 4]} size={16} />
              <span>
                <b>{ind.name}</b>
                {ind.text}
              </span>
            </div>
          ))}
        </div>
      </Sheet>

      {/* 9. Contact */}
      <section className={`${styles.sheet} ${styles.closing}`}>
        <div className={styles.aurora} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className={styles.closeInner}>
          <img src="/brand/webdigigrow-logo-dark.svg" alt="WebDigiGrow" className={styles.coverLogo} />
          <span className={styles.edition}>Let&apos;s talk</span>
          <h2 className={styles.coverTitle}>
            Tell us about <span>your project</span>
          </h2>
          <p className={styles.coverSub}>
            Share what you have in mind. We will reply with a clear plan, a timeline and a fixed quote, free of charge and with no
            obligation.
          </p>

          <div className={styles.contacts}>
            <div>
              <Badge icon="phone" tone="blue" size={20} />
              <small>Call</small>
              <b>{business.phoneDisplay}</b>
            </div>
            <div>
              <Badge icon="whatsapp" tone="green" size={20} />
              <small>WhatsApp</small>
              <b>{business.phoneDisplay}</b>
            </div>
            <div>
              <Badge icon="mail" tone="amber" size={20} />
              <small>Email</small>
              <b>{business.email}</b>
            </div>
            <div>
              <Badge icon="globe" tone="red" size={20} />
              <small>Website</small>
              <b>webdigigrow.com</b>
            </div>
          </div>

          <div className={styles.closeMeta}>
            <span>
              <Icon name="mapPin" size={16} /> {business.serviceAreaLabel}
            </span>
            <span>
              <Icon name="clock" size={16} /> Monday to Saturday, 10 am to 7 pm
            </span>
            <span>
              <Icon name="star" size={16} /> {business.googleRating.toFixed(1)} on Google from {business.googleReviewCount} reviews
            </span>
          </div>
        </div>
        <div className={styles.closeBand}>
          <b>Free consultation · Fixed quote · You own the code</b>
          <span>webdigigrow.com</span>
        </div>
      </section>
    </div>
  );
}
