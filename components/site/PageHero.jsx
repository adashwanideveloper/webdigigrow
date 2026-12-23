import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { SITE_URL } from "@/data/business";
import { field } from "@/data/looks";

// Header block for inner pages, with a visible breadcrumb and the matching
// BreadcrumbList structured data. `crumbs` lists the pages between Home and
// the current page, e.g. [{ href: "/services", label: "Services" }].
// `media` is a panel beside the text and `photo` a picture above it; without
// either the text runs wide. `tone` picks the oil-pastel colour of the band.
export default function PageHero({ eyebrow, icon, title, intro, crumbs = [], current, media, photo = null, tone = "blue", children }) {
  const trail = [{ href: "/", label: "Home" }, ...crumbs];
  const label = current || title;
  const side = Boolean(media || photo);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${SITE_URL}${c.href === "/" ? "/" : c.href}` })),
      { "@type": "ListItem", position: trail.length + 1, name: label }
    ]
  };

  const text = (
    <div className="sp-hero__copy">
      {eyebrow ? (
        <span className="sp-badge">
          <span className="sp-badge__icon">{icon ? <Icon name={icon} size={15} /> : <i className="ph-dot" />}</span>
          {eyebrow}
        </span>
      ) : null}
      <h1>{title}</h1>
      {intro ? <p className="sp-hero__lead">{intro}</p> : null}
      {children ? <div className="ph-extra">{children}</div> : null}
    </div>
  );

  return (
    <section className={`sp-hero ph tx tx--${field(tone)}${side ? "" : " ph--plain"}`}>
      <JsonLd data={schema} />
      <div className="container">
        <ol className="sp-crumbs">
          {trail.map((c) => (
            <li key={c.href}>
              <Link href={c.href}>{c.label}</Link>
            </li>
          ))}
          <li aria-current="page">{label}</li>
        </ol>
        {side ? (
          <div className="sp-hero__grid">
            {text}
            <div className={`ph-side${photo && media ? " ph-side--both" : ""}`}>
              {photo ? <Image className="ph-photo" src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} priority sizes="(max-width: 900px) 92vw, 620px" /> : null}
              {media}
            </div>
          </div>
        ) : (
          <div className="ph-solo">{text}</div>
        )}
      </div>
    </section>
  );
}
