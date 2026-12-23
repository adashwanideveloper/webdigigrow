import Image from "next/image";
import Link from "next/link";
import BlogGrid from "@/components/blocks/BlogGrid";
import Faq from "@/components/blocks/Faq";
import EnquiryForm from "@/components/common/EnquiryForm";
import LiveBuild from "@/components/home/LiveBuild";
import { IMG, StoryArt } from "@/components/home/Screens";
import EnquiryFields from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import { blogPosts } from "@/data/blogPosts";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { chooseItems, costRows, delhiAreas, homeFaqs, stories, trades } from "@/data/home";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";

// The home page: oil-pastel colour fields, AI-generated photographs and large
// type. Styles: styles/homepage.css (op- for the page, sc- for the drawn
// screens). Scroll motion: components/site/ScrollScenes.jsx.

const guides = ["website-development-cost-india", "how-to-choose-software-development-company", "local-seo-google-business-profile-delhi"]
  .map((slug) => blogPosts.find((p) => p.slug === slug))
  .filter(Boolean);

function Stars({ size = 16 }) {
  return (
    <span className="op-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" size={size} />
      ))}
    </span>
  );
}

function Go({ children, href, ...rest }) {
  const inner = (
    <>
      {children}
      <span className="op-btn__go">
        <Icon name="arrowUpRight" size={18} />
      </span>
    </>
  );
  return href ? (
    <Link className="op-btn" href={href} {...rest}>
      {inner}
    </Link>
  ) : (
    <button type="button" className="op-btn" data-quote {...rest}>
      {inner}
    </button>
  );
}

const ticker = ["Websites", "Android apps", "iOS apps", "CRM software", "Online stores", "Dashboards", "WhatsApp automation", "Local SEO"];

export default function HomePage() {
  return (
    <div className="op">
      {/* ---------- 1. Hero ---------- */}
      <section className="op-hero">
        <div className="container">
          <a className="op-hero__rating" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={17} /> <b>{business.googleRating.toFixed(1)}</b> <Stars /> rated by our clients on Google
          </a>
          <h1>
            Website &amp; Application Development Company in <span className="op-swipe">Delhi</span>
          </h1>
          <p className="op-hero__lead">
            Someone is searching for what you sell right now. We build the website they find, the app they order from and the
            software that keeps up.
          </p>
          <div className="op-hero__actions">
            <Go>Get a free quote</Go>
            <a className="op-btn op-btn--line" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={20} /> WhatsApp us
            </a>
          </div>
        </div>

        <div className="op-wall" data-scene="read" aria-hidden="true">
          <div className="op-tile is-cobalt" style={{ "--d": 1 }}>
            <p>They search</p>
            <div className="op-mini">
              <span className="op-mini__q">
                <Icon name="search" size={16} /> ss pipe supplier wazirpur
              </span>
              <span className="op-mini__hit">
                <b>Kapoor Steel</b>
                <small>Steel pipes, sheets and coils</small>
              </span>
            </div>
          </div>
          <div className="op-tile is-photo" style={{ "--d": 0.45 }}>
            <Image src={`${IMG}/delivery-truck.webp`} alt="" width={1024} height={768} priority sizes="(max-width: 900px) 45vw, 260px" />
            <span className="op-chip">
              <i /> Out for delivery
            </span>
          </div>
          <div className="op-tile is-photo is-main" style={{ "--d": 0 }}>
            <Image src={`${IMG}/owner-steel.webp`} alt="" width={816} height={1024} priority sizes="(max-width: 900px) 92vw, 380px" />
            <span className="op-note">
              <span className="op-note__icon">
                <Icon name="whatsapp" size={20} />
              </span>
              <span>
                <b>New enquiry</b>
                <small>Need 2 tonnes of SS 304 pipe. Rate?</small>
              </span>
            </span>
          </div>
          <div className="op-tile is-photo is-low" style={{ "--d": 0.45 }}>
            <Image src={`${IMG}/dentist.webp`} alt="" width={832} height={1040} sizes="(max-width: 900px) 45vw, 260px" />
            <div className="op-mini">
              <span className="op-mini__slots">
                {["10:00", "11:30", "1:00", "4:15", "5:30", "6:45"].map((t, i) => (
                  <i key={t} className={i === 1 ? "is-on" : undefined}>
                    {t}
                  </i>
                ))}
              </span>
              <b>Saturday, 11:30 am confirmed</b>
            </div>
          </div>
          <div className="op-tile is-photo is-low" style={{ "--d": 1 }}>
            <Image src={`${IMG}/boutique.webp`} alt="" width={832} height={1040} sizes="(max-width: 900px) 45vw, 260px" />
            <span className="op-chip">
              <Icon name="check" size={17} /> Paid by UPI
            </span>
          </div>
        </div>
      </section>

      {/* ---------- 2. Ticker ---------- */}
      <div className="op-ticker" aria-hidden="true">
        <div>
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      {/* ---------- 3. Services: full-colour sheets that slide over each other ---------- */}
      <section className="op-intro">
        <div className="container">
          <h2>Website and application development services in Delhi</h2>
          <p>Six things we build and run, from the page a customer finds first to the system that handles their order.</p>
        </div>
      </section>
      <section className="op-story" id="services" data-scene="pin">
        <div className="op-story__pin">
          {stories.map((s, i) => (
            <article key={s.key} className={`op-sheet is-${s.tone}`} style={{ "--i": i }} id={s.key === "web" ? "website-development" : s.key === "app" ? "application-development" : undefined}>
              <div className="container">
                <div className="op-sheet__copy">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul>
                    {s.points.map((t) => (
                      <li key={t}>
                        <Icon name="check" size={18} /> {t}
                      </li>
                    ))}
                    <li>
                      <Icon name="calendar" size={18} /> {s.time}
                    </li>
                  </ul>
                  <div className="op-sheet__links">
                    <Go href={s.href}>{s.title}</Go>
                    {s.more.map(([label, href]) => (
                      <Link key={href} href={href}>
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className={`op-sheet__art is-${s.key}`} aria-hidden="true">
                  <StoryArt kind={s.key} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- 4. About, in blocks ---------- */}
      <section className="op-about" id="why-webdigigrow">
        <div className="container">
          <div className="op-head" data-reveal>
            <h2>A Delhi team that puts everything in writing</h2>
            <p>
              For more than {business.yearsInBusiness} years we have built websites, apps and business software for manufacturers,
              clinics, coaching institutes, retailers and startups.
            </p>
          </div>
          <div className="op-bento">
            <a className="op-cell is-marigold is-rating" href={googleMapsLink()} target="_blank" rel="noopener noreferrer" data-reveal>
              <strong>{business.googleRating.toFixed(1)}</strong>
              <Stars size={26} />
              <p>Rated by our clients on Google. Read the reviews before you call.</p>
            </a>
            <div className="op-cell is-photo is-wide" data-reveal>
              <Image src={`${IMG}/owner-phone.webp`} alt="A shop owner in a blue kurta smiling at a new enquiry on his phone" width={900} height={900} sizes="(max-width: 900px) 92vw, 620px" />
              <p>Enquiries on your phone, not lost in a spam folder.</p>
            </div>
            <div className="op-cell is-cobalt" data-reveal>
              <strong>100%</strong>
              <p>of the code, domain, hosting and store accounts in your name from day one.</p>
            </div>
            <div className="op-cell is-pink" data-reveal>
              <strong>One price</strong>
              <p>agreed in writing before work starts. Extra ideas are quoted separately.</p>
            </div>
            <div className="op-cell is-leaf" data-reveal>
              <strong>Weekly</strong>
              <p>preview links, so you catch problems in days and not on launch day.</p>
            </div>
            <div className="op-cell is-vermilion" data-reveal>
              <strong>Same team</strong>
              <p>stays on for updates, security and new features after launch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 5. Live build ---------- */}
      <LiveBuild />

      {/* ---------- 6. Trades ---------- */}
      <section className="op-trades" id="industries">
        <div className="container">
          <div className="op-head" data-reveal>
            <h2>Websites and apps built around your trade</h2>
            <p>A steel trader, a dentist and a coaching centre get asked different things. We start from those questions.</p>
          </div>
          <ul>
            {trades.map(([name, text, href, id, alt], i) => (
              <li key={name} data-reveal style={{ "--delay": `${(i % 4) * 70}ms` }}>
                <Link href={href}>
                  <Image src={`${IMG}/${id}.webp`} alt={alt} width={1024} height={768} sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 330px" />
                  <b>{name}</b>
                  <span>{text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 7. How to choose ---------- */}
      <section className="op-choose" id="how-to-choose">
        <div className="container">
          <div className="op-head" data-reveal>
            <h2>How to choose the best website and application development company in Delhi</h2>
            <p>Every agency says it is the best. Ask any of them these six questions, us included. Here are our answers.</p>
          </div>
          <ul>
            {chooseItems.map(([q, a], i) => (
              <li key={q} data-reveal style={{ "--delay": `${(i % 3) * 70}ms` }}>
                <h3>{q}</h3>
                <p>{a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 8. Cost ---------- */}
      <section className="op-cost" id="cost">
        <div className="container">
          <div className="op-head" data-reveal>
            <h2>What website and app development costs in Delhi, and why quotes differ</h2>
            <p>Two companies can quote very different prices for the same line, because the line hides the work. This is what moves it.</p>
          </div>
          <table data-reveal>
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">Usual time</th>
                <th scope="col">What moves the price</th>
                <th scope="col">Read first</th>
              </tr>
            </thead>
            <tbody>
              {costRows.map(([type, time, drives, href, label]) => (
                <tr key={type}>
                  <th scope="row">{type}</th>
                  <td>{time}</td>
                  <td>{drives}</td>
                  <td>
                    <Link href={href}>{label}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- 9. Places ---------- */}
      <section className="op-places" id="where-we-work">
        <div className="container">
          <div className="op-head" data-reveal>
            <h2>Based in Delhi, working across India and abroad</h2>
            <p>One contact, weekly previews and everything in writing, whether you are in Wazirpur or in London.</p>
          </div>
          <div className="op-places__grid">
            <div className="is-vermilion" data-reveal>
              <Image src={`${IMG}/auto-rickshaw.webp`} alt="A green and yellow Delhi auto-rickshaw" width={1024} height={768} sizes="(max-width: 960px) 92vw, 430px" />
              <h3>Delhi NCR</h3>
              {delhiAreas.map((g) => (
                <p key={g.title}>
                  <b>{g.title}:</b> {g.areas.join(", ")}
                </p>
              ))}
              <ul>
                {cities.map((c) => (
                  <li key={c.slug}>
                    <Link href={cityPath(c.slug)}>Website development in {c.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="is-leaf" data-reveal>
              <Image src={`${IMG}/thali.webp`} alt="A steel thali with paneer curry, palak, rice and roti" width={1024} height={768} sizes="(max-width: 960px) 92vw, 430px" />
              <h3>Across India</h3>
              <p>Same time zone, same process. A call or video meeting whenever it helps.</p>
              <ul>
                {indiaCities.map((c) => (
                  <li key={c.slug}>
                    <Link href={indiaCityPath(c.slug)}>Website and app development in {c.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href={INDIA_PATH}>All of India</Link>
                </li>
              </ul>
            </div>
            <div className="is-cobalt" data-reveal>
              <Image src={`${IMG}/globe.webp`} alt="A vintage desk globe on a brass stand" width={1024} height={768} sizes="(max-width: 960px) 92vw, 430px" />
              <h3>Worldwide</h3>
              <p>Calls that overlap with your working day, and an NDA on request.</p>
              <ul>
                {regions.map((r) => (
                  <li key={r.slug}>
                    <Link href={regionPath(r.slug)}>Web and app development for {r.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href={HUB_PATH}>How we work with clients abroad</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Faq faqs={homeFaqs} title="Questions about website and app development" />

      <BlogGrid posts={guides} soft={false} title="Guides from our team" intro="Practical advice on websites, apps, CRM and SEO for growing businesses." />

      {/* ---------- 10. Enquiry ---------- */}
      <section className="op-cta" id="contact">
        <div className="container">
          <div className="op-cta__copy">
            <h2>Have a website or app in mind? Let&apos;s build it properly.</h2>
            <p>Tell us what you want to build. You get a clear plan, a timeline and one fixed quote, usually the same working day.</p>
            <a href={`tel:${business.phone}`}>
              <Icon name="phone" size={22} /> {business.phoneDisplay}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={22} /> Chat on WhatsApp
            </a>
            <a href={`mailto:${business.email}`}>
              <Icon name="mail" size={22} /> {business.email}
            </a>
          </div>
          <div className="op-cta__form">
            <EnquiryForm source="contact-section">
              <EnquiryFields idPrefix="contact" />
            </EnquiryForm>
          </div>
        </div>
      </section>
      <p className="container op-credit">Photographs are AI-generated. Businesses shown in the sample screens are made up.</p>
    </div>
  );
}
