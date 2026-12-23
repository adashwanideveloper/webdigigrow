import { areaServedSchema, business, googleMapsLink, SITE_URL } from "./business";

const sameAs = [
  business.social.facebook,
  business.social.linkedin,
  business.social.instagram,
  business.social.twitter
];
if (business.googleMapsUrl) sameAs.push(business.googleMapsUrl);

// Tells Google the site's name, shown above the page title in search results.
export const websiteData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  "name": business.name,
  "alternateName": [business.shortName, "Web Digi Grow", "WebDigiGrow.com"],
  "url": `${SITE_URL}/`,
  "publisher": { "@id": `${SITE_URL}/#business` }
};

// Service-area business: city and region only, no street address or map pin.
export const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  "name": business.name,
  "alternateName": [business.shortName, "Web Digi Grow"],
  "url": `${SITE_URL}/`,
  "logo": `${SITE_URL}/logo.png`,
  "image": `${SITE_URL}/brand/og-image.jpg`,
  "description": business.shortDescription,
  "telephone": business.phone,
  "email": business.email,
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": business.phone,
      "contactType": "sales",
      "areaServed": ["IN", "US", "GB", "DE", "CA", "AU", "AE"],
      "availableLanguage": ["English", "Hindi"]
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": business.address.locality,
    "addressRegion": business.address.region,
    "addressCountry": business.address.country
  },
  "areaServed": areaServedSchema(),
  "hasMap": googleMapsLink(),
  "openingHoursSpecification": business.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": h.day,
    "opens": h.opens,
    "closes": h.closes
  })),
  "priceRange": "₹₹",
  "sameAs": sameAs,
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services",
    "itemListElement": business.services.map((s) => ({
      "@type": "Offer",
      "itemOffered": { "@type": "Service", "name": s.name, "url": `${SITE_URL}${s.path}` }
    }))
  }
};
