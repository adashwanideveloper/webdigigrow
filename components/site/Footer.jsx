import Link from "next/link";
import { CookieSettingsButton } from "@/components/common/Analytics";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { cities, cityPath } from "@/data/cities";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";

const company = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "All Services" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQs" },
  { href: "/company-overview", label: "Company Brochure" },
  { href: "/get-a-quote", label: "Get a Quote" },
  { href: "/contact", label: "Contact" }
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-reach">
        <div className="footer-reach__text">
          <span className="eyebrow">Let&apos;s build it together</span>
          <h2>Have a website or app in mind?</h2>
          <p>Tell us about it on a call or WhatsApp. You get a clear plan and a fixed quote, free of charge.</p>
        </div>
        <div className="footer-reach__tiles">
          <a className="reach-tile reach-tile--call" href={`tel:${business.phone}`}>
            <span className="reach-tile__icon">
              <Icon name="phone" size={22} />
            </span>
            <span>
              <small>Call us</small>
              <strong>{business.phoneDisplay}</strong>
            </span>
          </a>
          <a className="reach-tile reach-tile--wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <span className="reach-tile__icon">
              <Icon name="whatsapp" size={22} />
            </span>
            <span>
              <small>WhatsApp</small>
              <strong>{business.phoneDisplay}</strong>
            </span>
          </a>
          <a className="reach-tile reach-tile--mail" href={`mailto:${business.email}`}>
            <span className="reach-tile__icon">
              <Icon name="mail" size={22} />
            </span>
            <span>
              <small>Email</small>
              <strong>{business.email}</strong>
            </span>
          </a>
        </div>
      </div>

      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" aria-label="WebDigiGrow home">
            <Logo height={48} />
          </Link>
          <p>
            A website and mobile app development company in Delhi NCR, India, working with businesses across India and
            worldwide. Fast websites, reliable apps, business software and the SEO that brings customers to them.
          </p>
          <div className="footer-mail">
            <a href={`mailto:${business.email}`}>
              {business.email} <Icon name="arrowUpRight" size={15} />
            </a>
            <a href={`tel:${business.phone}`}>
              {business.phoneDisplay} <Icon name="arrowUpRight" size={15} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul className="footer-links">
            {services.map((s) => (
              <li key={s.path}>
                <Link href={s.path}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Solutions</h3>
          <ul className="footer-links">
            {solutions.map((s) => (
              <li key={s.path}>
                <Link href={s.path}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <ul className="footer-links">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Talk to us</h3>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" size={18} />
              <span>
                <strong>Call</strong>
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              </span>
            </li>
            <li>
              <Icon name="whatsapp" size={18} />
              <span>
                <strong>WhatsApp</strong>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  {business.phoneDisplay}
                </a>
              </span>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <span>
                <strong>Email</strong>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </span>
            </li>
            <li>
              <Icon name="mapPin" size={18} />
              <span>
                <strong>Service area</strong>
                <span className="footer-areas">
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
                  <Link href={INDIA_PATH}>&amp; all of India</Link>
                </span>
              </span>
            </li>
            <li>
              <Icon name="globe" size={18} />
              <span>
                <strong>
                  <Link href={HUB_PATH}>Worldwide</Link>
                </strong>
                <span className="footer-areas">
                  {regions.map((r) => (
                    <Link key={r.slug} href={regionPath(r.slug)} title={`Website & app development for ${r.short}`}>
                      {r.short}
                    </Link>
                  ))}
                </span>
              </span>
            </li>
          </ul>
          <a className="footer-review" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={16} />
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={13} />
              ))}
            </span>
            Our Google reviews
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} WebDigiGrow Website &amp; App Development. Serving India &amp; clients worldwide.</p>
        <nav className="footer-legal" aria-label="Legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <CookieSettingsButton />
        </nav>
        <div className="footer-social">
          <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Icon name="facebook" size={16} />
          </a>
          <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Icon name="instagram" size={16} />
          </a>
          <a href={business.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" size={16} />
          </a>
          <a href={business.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
            <Icon name="twitter" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
