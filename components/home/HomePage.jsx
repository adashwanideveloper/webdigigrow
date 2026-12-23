import Image from "next/image";
import Link from "next/link";
import "@/styles/home-screens.css";
import "@/styles/homepage.css";
import EnquiryForm from "@/components/common/EnquiryForm";
import FirstPaint from "@/components/home/FirstPaint";
import HomeMotion from "@/components/home/HomeMotion";
import LiveBuild from "@/components/home/LiveBuild";
import Rail from "@/components/home/Rail";
import {
  ChatPhone,
  ClinicPhone,
  ClinicScreen,
  CodeCard,
  CrmPhone,
  CrmScreen,
  DashPhone,
  DashScreen,
  FieldPhone,
  FieldScreen,
  FlowScreen,
  Laptop,
  StorePhone,
  StoreScreen
} from "@/components/home/Screens";
import Strips from "@/components/home/Strips";
import Tabs from "@/components/home/Tabs";
import TechGrid from "@/components/home/TechGrid";
import TechMark from "@/components/home/TechMark";
import WorldMap from "@/components/home/WorldMap";
import EnquiryFields from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blogPosts";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { aiInputs, aiOutputs, buildOptions, challenges, chooseItems, costRows, delhiAreas, homeFaqs, homeServices, industriesHome, products } from "@/data/home";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { tech, techById, techGroups } from "@/data/tech";

// The home page. Text and links: data/home.js. Styles: styles/homepage.css
// (wd-) and styles/home-screens.css (the drawn devices and software).
// Motion: HomeMotion.jsx, ScrollScenes.jsx and the small client components
// imported above; everything is readable without any of them.

const PHOTO = "/assets/img/home/tech";
const MAX_WEEKS = 12;

const guides = ["website-development-cost-india", "how-to-choose-software-development-company", "local-seo-google-business-profile-delhi"]
  .map((slug) => blogPosts.find((p) => p.slug === slug))
  .filter(Boolean);
const guidePhotos = ["guide-cost", "guide-choose", "guide-maps"];

const screens = {
  crm: [CrmScreen, CrmPhone],
  field: [FieldScreen, FieldPhone],
  clinic: [ClinicScreen, ClinicPhone],
  dash: [DashScreen, DashPhone],
  store: [StoreScreen, StorePhone],
  flow: [FlowScreen, ChatPhone]
};

const stats = [
  [`${business.googleRating.toFixed(1)}`, "rated by clients on Google"],
  [`${business.yearsInBusiness}+`, "years building websites and apps"],
  [`${services.length + solutions.length}`, "services from one team"],
  [`${regions.length + 1}`, "countries we work with"],
  [`${blogPosts.length}`, "free guides for businesses"]
];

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

function Stars({ size = 16 }) {
  return (
    <span className="wd-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" size={size} style={{ "--i": i }} />
      ))}
    </span>
  );
}

// A figure whose digits roll into place. Screen readers get the plain text.
function Roll({ value }) {
  return (
    <b className="wd-roll">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {[...value].map((c, i) => (/\d/.test(c) ? <i key={i} style={{ "--d": c, "--i": i }} /> : <s key={i}>{c}</s>))}
      </span>
    </b>
  );
}

function Quote({ children = "Get a free quote" }) {
  return (
    <button type="button" className="wd-btn" data-quote>
      {children} <Icon name="arrowRight" size={19} />
    </button>
  );
}

function WhatsApp({ children = "WhatsApp us" }) {
  return (
    <a className="wd-btn is-line" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
      <Icon name="whatsapp" size={20} /> {children}
    </a>
  );
}

function Go({ href, children }) {
  return (
    <Link href={href} className="wd-go">
      {children} <Icon name="arrowRight" size={17} />
    </Link>
  );
}

// A row of flow lines between the AI chip and its cards. side: -1 left, 1 right.
function flowLine(i, side) {
  const y = 58.5 + i * 117;
  const x0 = side < 0 ? 0 : 600;
  const x1 = side < 0 ? 172 : 428;
  const end = 234 + (i - 1.5) * 34;
  const mid = (x0 + x1) / 2;
  return side < 0 ? `M${x0} ${y}C${mid} ${y} ${mid} ${end} ${x1} ${end}` : `M${x1} ${end}C${mid} ${end} ${mid} ${y} ${x0} ${y}`;
}

/* ---------- Page ---------- */

export default function HomePage() {
  return (
    <div className="wd" suppressHydrationWarning>
      <FirstPaint />

      {/* ---------- 1. Hero ---------- */}
      <section className="wd-hero" data-live>
        <Image className="wd-hero__bg" src={`${PHOTO}/hero-office.webp`} alt="" width={1536} height={864} preload decoding="sync" sizes="100vw" />
        <div className="container wd-hero__grid">
          <div className="wd-hero__copy">
            <a className="wd-rate" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="google" size={16} /> <b>{business.googleRating.toFixed(1)}</b> <Stars size={15} /> rated by clients on Google
            </a>
            <h1>
              Website &amp; Application Development Company <em>in Delhi</em>
            </h1>
            <p className="wd-hero__lead">
              We design, build and look after the systems a growing business runs on, from the website a customer finds first to the
              software that handles the order.
            </p>
            <p className="wd-build-line">
              We build{" "}
              <span>
                <span>
                  {["business websites", "Android and iOS apps", "CRM and ERP software", "online stores", "WhatsApp automation"].map((t) => (
                    <b key={t}>{t}</b>
                  ))}
                  <b aria-hidden="true">business websites</b>
                </span>
              </span>
            </p>
            <div className="wd-actions">
              <Quote />
              <WhatsApp />
            </div>
            <ul className="wd-ticks">
              {["Fixed, written quote", "Weekly preview link", "You own the code"].map((t) => (
                <li key={t}>
                  <Icon name="check" size={16} /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="wd-cluster" aria-hidden="true" data-tilt>
            <div className="wd-cluster__scene">
              <div className="wd-cluster__win">
                <div className="dv-screen">
                  <DashScreen />
                </div>
              </div>
              <div className="wd-cluster__code">
                <CodeCard />
              </div>
              <div className="wd-cluster__phone">
                <ChatPhone />
              </div>
              <ul className="wd-toasts">
                {[
                  ["google", "New enquiry", "From your website, just now", "blue"],
                  ["check", "Payment received", "Rs 5,298 by UPI", "green"],
                  ["truck", "Order dispatched", "Tracking sent on WhatsApp", "amber"]
                ].map(([icon, a, b, tone], i) => (
                  <li key={a} className={`is-${tone}`} style={{ "--i": i }}>
                    <i>
                      <Icon name={icon} size={17} />
                    </i>
                    <span>
                      <b>{a}</b>
                      <small>{b}</small>
                    </span>
                  </li>
                ))}
              </ul>
              {["react", "nextdotjs", "flutter", "nodedotjs", "whatsapp"].map((id, i) => (
                <span key={id} className="wd-orb" style={{ "--i": i, "--c": techById[id].color }}>
                  <TechMark t={techById[id]} size={26} />
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="container">
          <ul className="wd-stats">
            {stats.map(([value, label]) => (
              <li key={label}>
                <Roll value={value} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 2. Technology strip ---------- */}
      <div className="wd-logos" aria-hidden="true" data-live>
        <div>
          {[0, 1].map((n) => (
            <ul key={n}>
              {tech
                .filter((t) => t.logo)
                .map((t) => (
                  <li key={t.id} style={{ "--c": t.color }}>
                    <TechMark t={t} size={24} /> {t.label}
                  </li>
                ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ---------- 3. Services ---------- */}
      <section className="wd-sec is-soft" id="services">
        <div className="container">
          <Head
            title={
              <>
                Website and application development <em>services in Delhi</em>
              </>
            }
          >
            <p>
              Nine things we design, build and run for businesses in Delhi NCR, across India and abroad. Pick one to see what you get,
              what it is built with and how long it takes.
            </p>
          </Head>
          <Tabs
            id="service"
            label="Services"
            className="is-side"
            tabs={homeServices.map(({ key, name, icon, tone }) => ({ key, name, icon, tone }))}
            panels={homeServices.map((s) => (
              <article key={s.key} className={`wd-svc is-${s.tone}`}>
                <div className="wd-svc__copy">
                  <h3>{s.name}</h3>
                  <p>{s.lead}</p>
                  <ul className="wd-checks">
                    {s.points.map((p, i) => (
                      <li key={p} style={{ "--i": i }}>
                        <Icon name="check" size={16} /> {p}
                      </li>
                    ))}
                  </ul>
                  <ul className="wd-techs" aria-label="Built with">
                    {s.tech.map((id) => (
                      <li key={id} style={{ "--c": techById[id].color }}>
                        <TechMark t={techById[id]} size={18} /> {techById[id].label}
                      </li>
                    ))}
                  </ul>
                  <div className="wd-links">
                    <Link className="wd-btn is-blue-fill" href={s.href}>
                      {s.name} <Icon name="arrowRight" size={18} />
                    </Link>
                    <Go href={s.more[1]}>{s.more[0]}</Go>
                  </div>
                </div>
                <div className="wd-svc__photo">
                  <Image src={`${PHOTO}/${s.photo}.webp`} alt={s.alt} width={1024} height={768} sizes="(max-width: 700px) 92vw, 880px" />
                  <p>
                    <Icon name="clock" size={22} />
                    <span>
                      Usual time <b>{s.time}</b>
                    </span>
                  </p>
                </div>
              </article>
            ))}
          />
        </div>
      </section>

      {/* ---------- 4. AI and automation ---------- */}
      <section className="wd-sec is-ink" id="ai-automation">
        <div className="container">
          <Head
            title={
              <>
                AI and WhatsApp automation that <em>does the busywork</em>
              </>
            }
          >
            <p>
              Messages, forms and documents go in. Replies, reminders and clean data come out, on the official WhatsApp Business API,
              with a person one tap away.
            </p>
          </Head>
          <div className="wd-ai" data-live>
            <ul>
              {aiInputs.map(([icon, a, b], i) => (
                <li key={a} style={{ "--i": i }}>
                  <i>
                    <Icon name={icon} size={24} />
                  </i>
                  <span>
                    <b>{a}</b>
                    <small>{b}</small>
                  </span>
                </li>
              ))}
            </ul>
            <div className="wd-ai__core">
              <svg viewBox="0 0 600 468" aria-hidden="true">
                {[-1, 1].map((side) =>
                  [0, 1, 2, 3].map((i) => (
                    <g key={`${side}${i}`} className={side < 0 ? "is-in" : "is-out"} style={{ "--i": i }}>
                      <path d={flowLine(i, side)} />
                      <path className="wd-ai__pulse" pathLength="1" d={flowLine(i, side)} />
                    </g>
                  ))
                )}
              </svg>
              <div className="wd-ai__chip">
                <Image src={`${PHOTO}/ai-core.webp`} alt="A glowing glass microchip on a circuit board" width={1024} height={1024} sizes="260px" />
              </div>
              <p>
                <b>Your assistant</b> <small>trained on your own content</small>
              </p>
            </div>
            <ul className="is-out">
              {aiOutputs.map(([icon, a, b], i) => (
                <li key={a} style={{ "--i": i }}>
                  <i>
                    <Icon name={icon} size={24} />
                  </i>
                  <span>
                    <b>{a}</b>
                    <small>{b}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="wd-foot-links" data-reveal>
            <Link className="wd-btn is-blue-fill" href="/whatsapp-business-api-automation">
              WhatsApp automation <Icon name="arrowRight" size={18} />
            </Link>
            <Go href="/ai-ml-automation">AI and machine learning</Go>
            <Go href="/blog/custom-crm-development-cost">What a CRM costs</Go>
          </div>
        </div>
      </section>

      {/* ---------- 5. Industries ---------- */}
      <section className="wd-sec" id="industries">
        <div className="container">
          <Head
            title={
              <>
                Websites, apps and software <em>for your industry</em>
              </>
            }
          >
            <p>
              A steel trader, a dentist and a coaching centre need different things. We start from the questions your customers ask and
              the work your team repeats.
            </p>
          </Head>
          <Strips items={industriesHome} />
        </div>
      </section>

      {/* ---------- 6. Live build ---------- */}
      <LiveBuild />

      {/* ---------- 7. Products ---------- */}
      <section className="wd-sec is-cobalt" id="software">
        <div className="container">
          <Head
            title={
              <>
                CRM, apps and dashboards <em>your team will open every day</em>
              </>
            }
          >
            <p>
              Six systems businesses ask us for, built around how you work and linked to Tally, WhatsApp and your other tools. Names on
              screen are examples.
            </p>
          </Head>
          <Tabs
            id="product"
            label="Business software"
            className="is-top"
            tabs={products.map(({ key, name, icon }) => ({ key, name, icon }))}
            panels={products.map((p) => {
              const [Screen, Handset] = screens[p.key];
              return (
                <article key={p.key} className="wd-prod">
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <ul className="wd-checks">
                      {p.points.map((t, i) => (
                        <li key={t} style={{ "--i": i }}>
                          <Icon name="check" size={16} /> {t}
                        </li>
                      ))}
                    </ul>
                    <Link className="wd-btn" href={p.href}>
                      {p.cta} <Icon name="arrowRight" size={18} />
                    </Link>
                  </div>
                  <div className="wd-prod__art" aria-hidden="true">
                    <Laptop>
                      <Screen />
                    </Laptop>
                    <Handset />
                  </div>
                </article>
              );
            })}
          />
        </div>
      </section>

      {/* ---------- 8. Problems and fixes ---------- */}
      <section className="wd-sec" id="problems">
        <div className="container">
          <Head
            title={
              <>
                Problems we hear every week, <em>and how we fix them</em>
              </>
            }
          >
            <p>If two of these sound familiar, your website or software is costing you customers. All six can be fixed.</p>
          </Head>
          <Rail label="Problems and fixes" count={challenges.length}>
            {challenges.map((c) => (
              <li key={c.problem} className="wd-fix">
                <Image src={`${PHOTO}/${c.photo}.webp`} alt={c.alt} width={1024} height={768} sizes="(max-width: 700px) 84vw, 410px" />
                <h3>{c.problem}</h3>
                <p>{c.pain}</p>
                <p className="wd-fix__how">
                  <Icon name="check" size={18} /> <span>{c.fix}</span>
                </p>
                <Go href={c.href}>{c.cta}</Go>
              </li>
            ))}
          </Rail>
        </div>
      </section>

      {/* ---------- 9. Technology ---------- */}
      <section className="wd-sec is-soft" id="technology">
        <div className="container">
          <Head
            title={
              <>
                The technology <em>behind our websites and apps</em>
              </>
            }
          >
            <p>Proven, widely used tools, so any good developer can take your project forward. Pick a group to see what we use where.</p>
          </Head>
          <TechGrid groups={techGroups} items={tech}>
            <li className="wd-tech__more">
              <Link href="/custom-software-development">
                Something else in use? We connect to it <Icon name="arrowRight" size={18} />
              </Link>
            </li>
          </TechGrid>
        </div>
      </section>

      {/* ---------- 10. Banner ---------- */}
      <section className="wd-ask" data-live>
        <div className="container">
          <div data-reveal>
            <h2>Not sure what to build first? Tell us the problem.</h2>
            <p>
              Describe what slows you down or where customers drop off. We reply with the simplest thing that fixes it, what it costs and
              how long it takes.
            </p>
            <div className="wd-actions">
              <a className="wd-btn is-ink-fill" href={`tel:${business.phone}`}>
                <Icon name="phone" size={19} /> {business.phoneDisplay}
              </a>
              <WhatsApp>Chat on WhatsApp</WhatsApp>
            </div>
          </div>
          <div className="wd-ask__art" aria-hidden="true">
            <Image src={`${PHOTO}/cta-person.webp`} alt="" width={688} height={969} sizes="(max-width: 700px) 70vw, 380px" />
            {[
              ["phone", "Free first call"],
              ["fileText", "Plan in writing"],
              ["shield", "No obligation"]
            ].map(([icon, t], i) => (
              <span key={t} style={{ "--i": i }}>
                <Icon name={icon} size={18} /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 11. How to choose ---------- */}
      <section className="wd-sec" id="how-to-choose">
        <div className="container">
          <Head
            long
            title={
              <>
                How to choose the <em>best website and application development company in Delhi</em>
              </>
            }
          >
            <p>Every agency says it is the best. Ask any of them these six questions, us included. Here are our answers.</p>
          </Head>
          <div className="wd-choose">
            <div className="wd-choose__photo" data-reveal="left">
              <Image src={`${PHOTO}/meeting.webp`} alt="A client and a project lead going over page sketches at a desk" width={1024} height={768} sizes="(max-width: 1080px) 92vw, 980px" />
              <a href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
                <strong>{business.googleRating.toFixed(1)}</strong>
                <span>
                  <Stars size={20} />
                  Read our Google reviews
                </span>
              </a>
            </div>
            <ul>
              {chooseItems.map(([icon, q, a], i) => (
                <li key={q} data-reveal style={{ "--delay": `${(i % 2) * 90}ms` }}>
                  <i>
                    <Icon name={icon} size={21} />
                  </i>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- 12. Cost and time ---------- */}
      <section className="wd-sec is-soft" id="cost">
        <div className="container">
          <Head
            long
            title={
              <>
                What website and app development costs in Delhi, <em>and how long it takes</em>
              </>
            }
          >
            <p>
              Two companies can quote very different prices for the same line, because the line hides the work. This is what moves the
              price, and the usual time for each project.
            </p>
          </Head>
          <div className="wd-cost">
            <table data-live>
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">
                    Usual time
                    <span className="wd-cost__axis" aria-hidden="true">
                      {[0, 4, 8, 12].map((w) => (
                        <i key={w} style={{ left: `${(w / MAX_WEEKS) * 100}%` }}>
                          {w === MAX_WEEKS ? `${w} weeks` : w}
                        </i>
                      ))}
                    </span>
                  </th>
                  <th scope="col">What moves the price</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((r, i) => (
                  <tr key={r.type}>
                    <th scope="row">
                      <i>
                        <Icon name={r.icon} size={21} />
                      </i>
                      <span>
                        {r.type}
                        <Link href={r.href}>{r.link}</Link>
                      </span>
                    </th>
                    <td>
                      <b>
                        {r.from} to {r.to} weeks
                      </b>
                      <span className="wd-cost__bar" aria-hidden="true">
                        <i style={{ "--from": r.from / MAX_WEEKS, "--to": r.to / MAX_WEEKS, "--i": i }} />
                      </span>
                    </td>
                    <td>{r.drives}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="wd-plan" data-reveal="right">
              <h3>Get a price for your project</h3>
              <p>Pick what you need. Four short steps, about two minutes, and the quote comes back in writing.</p>
              <ul>
                {buildOptions.map((o) => (
                  <li key={o.key}>
                    <Link href={`/get-a-quote?type=${o.key}`}>
                      <Icon name={o.icon} size={19} /> {o.tab}
                      <Icon name="arrowRight" size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 13. Places ---------- */}
      <section className="wd-sec is-ink wd-where" id="where-we-work">
        <div className="container">
          <Head
            title={
              <>
                Based in Delhi, <em>working across India and abroad</em>
              </>
            }
          >
            <p>One contact, weekly previews and everything in writing, whether you are in Wazirpur or in London.</p>
          </Head>
          <WorldMap />
          <div className="wd-where__lists">
            <div data-reveal>
              <h3>Delhi NCR</h3>
              <ul>
                {cities.map((c) => (
                  <li key={c.slug}>
                    <Link href={cityPath(c.slug)}>Website development in {c.name}</Link>
                  </li>
                ))}
              </ul>
              <Go href={cityPath("delhi")}>What Delhi businesses ask for</Go>
            </div>
            <div data-reveal style={{ "--delay": "90ms" }}>
              <h3>Across India</h3>
              <ul>
                {indiaCities.map((c) => (
                  <li key={c.slug}>
                    <Link href={indiaCityPath(c.slug)}>Website and app development in {c.name}</Link>
                  </li>
                ))}
              </ul>
              <Go href={INDIA_PATH}>All of India</Go>
            </div>
            <div data-reveal style={{ "--delay": "180ms" }}>
              <h3>Worldwide</h3>
              <ul>
                {regions.map((r) => (
                  <li key={r.slug}>
                    <Link href={regionPath(r.slug)}>Web and app development for {r.name}</Link>
                  </li>
                ))}
              </ul>
              <Go href={HUB_PATH}>How we work with clients abroad</Go>
            </div>
          </div>
          <div className="wd-where__areas" data-reveal>
            <h3>
              <Icon name="mapPin" size={22} /> In Delhi we cover
            </h3>
            {delhiAreas.map((g) => (
              <p key={g.title}>
                <b>{g.title}</b> {g.areas.join(", ")}
              </p>
            ))}
          </div>
        </div>
      </section>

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
