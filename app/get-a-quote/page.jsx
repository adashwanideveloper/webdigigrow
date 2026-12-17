import Link from "next/link";
import ProjectPlanner from "@/components/planner/ProjectPlanner";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { business, googleMapsLink, SITE_URL, whatsappLink } from "@/data/business";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Get a Quote for Your Website or App | WebDigiGrow",
  description:
    "Plan your website, app or software project in four short steps and get a fixed quote, usually the same working day. Free, no obligation.",
  path: "/get-a-quote",
  keywords: ["website development quote", "app development quote", "get a quote for website", "project planner"]
});

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Get a quote" }
  ]
};

const next = [
  { icon: "fileText", title: "We read your brief", text: "Usually the same working day, India time." },
  { icon: "phone", title: "A short call", text: "15–20 minutes to clarify goals and must-haves." },
  { icon: "check", title: "Written scope & fixed quote", text: "Pages or features, timeline and one price, in writing." }
];

export default function GetAQuotePage() {
  return (
    <PageShell>
      <div className="hm-page sx">
        <JsonLd data={breadcrumb} />
        <section className="hm-hero sx-hero pp-hero">
          <div className="container">
            <ol className="sx-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Get a quote</li>
            </ol>
            <p className="hm-hero__kicker">
              <Icon name="fileText" size={16} /> Free · about 2 minutes
            </p>
            <h1>Plan your project and get a fixed quote</h1>
            <p className="hm-hero__lead">
              Four short steps tell us what you want to build. We reply with questions or a written scope and a fixed price, with no
              obligation to go ahead.
            </p>
          </div>
        </section>

        <section className="hm-section pp-section">
          <div className="container pp-layout">
            <ProjectPlanner />

            <aside className="pp-aside">
              <div className="sx-summary pp-next">
                <h3>What happens next</h3>
                <ol>
                  {next.map((n, i) => (
                    <li key={n.title}>
                      <span className="pp-next__num">{i + 1}</span>
                      <span>
                        <strong>{n.title}</strong>
                        <small>{n.text}</small>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <a className="hm-rating pp-rating" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
                <span className="hm-rating__top">
                  <Icon name="google" size={20} /> Google reviews
                </span>
                <strong>{business.googleRating.toFixed(1)}</strong>
                <span className="hm-stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star" size={14} />
                  ))}
                </span>
                <span className="hm-rating__count">Rated by {business.googleReviewCount} clients</span>
              </a>

              <div className="pp-talk">
                <p>Prefer to talk?</p>
                <a className="btn btn--wa btn--block" href={whatsappLink("Hello WebDigiGrow, I want a quote for a project.")} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> WhatsApp us
                </a>
                <a className="btn btn--ghost btn--block" href={`tel:${business.phone}`}>
                  <Icon name="phone" size={18} /> {business.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
