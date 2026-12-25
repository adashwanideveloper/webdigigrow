import Image from "next/image";
import Link from "next/link";
import "@/styles/footer.css";
import { CookieSettingsButton } from "@/components/common/Analytics";
import FooterSign from "@/components/site/FooterSign";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";

// The footer of every page. Styles: styles/footer.css (ft-). The yellow band on
// top hides itself on pages that end with their own contact section.

const company = [
  { path: "/about", name: "About Us" },
  { path: "/services", name: "All Services" },
  { path: "/blog", name: "Blog" },
  { path: "/faq", name: "FAQs" },
  { path: "/company-overview", name: "Company Brochure" },
  { path: "/get-a-quote", name: "Get a Quote" },
  { path: "/contact", name: "Contact" }
];

const social = [
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["linkedin", "LinkedIn"],
  ["twitter", "X (Twitter)"]
];

function Links({ title, items }) {
  return (
    <div className="ft-links">
      <h3>{title}</h3>
      <ul>
        {items.map((l) => (
          <li key={l.path}>
            <Link href={l.path}>{l.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer ft">
      <div className="ft-band">
        <div className="ft-wide">
          <div>
            <h2>Have a website or app in mind?</h2>
            <p>Tell us about it on a call or WhatsApp. You get a clear plan and a fixed quote, free of charge.</p>
          </div>
          <Link className="ft-btn" href="/get-a-quote">
            Get a free quote <Icon name="arrowRight" size={19} />
          </Link>
        </div>
      </div>

      <div className="ft-wide ft-main">
        <div className="ft-brand">
          <Link href="/" aria-label="WebDigiGrow home">
            <Logo height={46} />
          </Link>
          <p>
            A website and mobile app development company in Delhi NCR, India, working with businesses across India and worldwide. Fast
            websites, reliable apps, business software and the SEO that brings customers to them.
          </p>
          <div className="ft-social">
            {social.map(([key, name]) => (
              <a key={key} href={business.social[key]} target="_blank" rel="noopener noreferrer" aria-label={name}>
                <Icon name={key} size={18} />
              </a>
            ))}
          </div>
        </div>
        <Links title="Services" items={services} />
        <Links title="Solutions" items={solutions} />
        <Links title="Company" items={company} />
        <div className="ft-talk">
          <h3>Talk to us</h3>
          <a className="ft-btn is-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={22} /> WhatsApp us
          </a>
          <a className="ft-btn is-call" href={`tel:${business.phone}`}>
            <Icon name="phone" size={19} /> {business.phoneDisplay}
          </a>
          <a className="ft-btn" href={`mailto:${business.email}`}>
            <Icon name="mail" size={20} /> {business.email}
          </a>
          <p>
            <Icon name="clock" size={17} /> {business.hoursLabel}
          </p>
          <a className="ft-review" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={17} />
            <span aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={14} />
              ))}
            </span>
            Google reviews
          </a>
        </div>
      </div>

      <div className="ft-wide ft-places">
        <p>
          <b>
            <Icon name="mapPin" size={18} /> Service area
          </b>
          {cities.map((c) => (
            <Link key={c.slug} href={cityPath(c.slug)} title={`Website & app development in ${c.name}`}>
              {c.name}
            </Link>
          ))}
          {indiaCities.map((c) => (
            <Link key={c.slug} href={indiaCityPath(c.slug)} title={`Website & app development in ${c.name}`}>
              {c.name}
            </Link>
          ))}
          <Link href={INDIA_PATH}>All of India</Link>
        </p>
        <p>
          <b>
            <Icon name="globe" size={18} /> Abroad
          </b>
          {regions.map((r) => (
            <Link key={r.slug} href={regionPath(r.slug)} title={`Website & app development for ${r.short}`}>
              {r.short}
            </Link>
          ))}
          <Link href={HUB_PATH}>Worldwide</Link>
        </p>
      </div>

      <FooterSign>
        <Image className="ft-word" src="/assets/img/footer/wordmark.webp" alt="" width={2000} height={288} sizes="(max-width: 1320px) 96vw, 1280px" />
        <div className="ft-van">
          <Image src="/assets/img/home/town/van.webp" alt="" width={420} height={225} sizes="150px" />
          {[15.5, 83.8].map((x) => (
            <Image key={x} src="/assets/img/home/town/wheel.webp" alt="" width={160} height={160} sizes="32px" style={{ left: `${x}%` }} />
          ))}
        </div>
      </FooterSign>

      <div className="ft-legal">
        <div className="ft-wide">
          <p>
            © {new Date().getFullYear()} WebDigiGrow Website &amp; App Development. Serving India &amp; clients worldwide.
          </p>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            <CookieSettingsButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
