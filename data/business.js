// Single source of truth for the business's name, phone, service area, hours,
// social links and Google Business Profile URL. structuredData.js, the
// header, footer, forms and "Find us on Google" card all read from here, so a
// correction only needs to be made in one place.
//
// WebDigiGrow is listed as a service-area business: it serves clients across
// Delhi NCR and India and does not publish a street address. Keep it that way
// here and on the Google Business Profile ("hide address" + service areas).

export const SITE_URL = "https://webdigigrow.com";

export const business = {
  // The business name, written the same way everywhere: on the website, the
  // Google Business Profile and every other listing or social profile.
  name: "WebDigiGrow Website & App Development",
  // Short form for tight spaces (page titles, app name).
  shortName: "WebDigiGrow",
  tagline: "Build Fast. Grow Smart.",
  shortDescription:
    "WebDigiGrow Website & App Development is a website and mobile app development company serving Delhi NCR, businesses across India and clients worldwide, including the USA, UK, Europe, Canada, Australia and the UAE. We build business websites, e-commerce stores, Android and iOS apps, CRM systems and the SEO that brings customers to them.",

  phone: "+917303763053",
  phoneDisplay: "+91 73037 63053",
  whatsapp: "917303763053",
  email: "info@webdigigrow.com",
  altEmail: "webdigigrowsol@gmail.com",

  // Shown wherever a street address used to be.
  serviceAreaLabel: "Serving India & clients worldwide",
  // Short form of the hours below, for the top contact strip.
  hoursLabel: "Mon–Sat, 10 am – 7 pm IST",
  address: {
    locality: "New Delhi",
    region: "Delhi",
    country: "IN"
  },
  areaServed: [
    "Delhi",
    "New Delhi",
    "Noida",
    "Greater Noida",
    "Gurugram",
    "Ghaziabad",
    "Faridabad",
    "India",
    "United States",
    "United Kingdom",
    "Germany",
    "Canada",
    "Australia",
    "United Arab Emirates"
  ],

  // The link from Google Business Profile > Share.
  googleMapsUrl: "https://share.google/v1S4IihhSCKWy47F9",
  // Shown on the site as a trust badge. Update when the profile changes.
  googleRating: 5.0,
  googleReviewCount: 27,
  yearsInBusiness: 4,

  hours: [
    { day: "Monday", opens: "10:00", closes: "19:00" },
    { day: "Tuesday", opens: "10:00", closes: "19:00" },
    { day: "Wednesday", opens: "10:00", closes: "19:00" },
    { day: "Thursday", opens: "10:00", closes: "19:00" },
    { day: "Friday", opens: "10:00", closes: "19:00" },
    { day: "Saturday", opens: "10:00", closes: "19:00" }
  ],

  social: {
    facebook: "https://www.facebook.com/webdigigrow",
    linkedin: "https://www.linkedin.com/company/webdigigrow",
    instagram: "https://www.instagram.com/webdigigrow/",
    twitter: "https://twitter.com/webdigigrow"
  },

  // The services that have pages on the site today.
  services: [
    { name: "Website Development", path: "/website-development" },
    { name: "Mobile App Development", path: "/app-development" },
    { name: "CRM & Automation Development", path: "/crm-development" },
    { name: "Custom Software Development", path: "/custom-software-development" },
    { name: "AI, ML & Intelligent Automation", path: "/ai-ml-automation" },
    { name: "Branding & Design", path: "/branding-design" },
    { name: "Digital Marketing & SEO", path: "/digital-marketing-seo" }
  ]
};

export function googleMapsLink() {
  if (business.googleMapsUrl) return business.googleMapsUrl;
  const query = encodeURIComponent(`${business.name}, Delhi`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

const COUNTRIES = new Set(["India", "United States", "United Kingdom", "Germany", "Canada", "Australia", "United Arab Emirates"]);

// The service area as schema.org places, for structured data.
export function areaServedSchema() {
  return business.areaServed.map((name) => ({ "@type": COUNTRIES.has(name) ? "Country" : "City", name }));
}

// The message used when a WhatsApp button has no page-specific text. When a
// visitor taps such a button, components/common/Analytics.jsx adds the page
// they were reading, so each chat shows where it started.
export const DEFAULT_WA_TEXT = "Hello WebDigiGrow, I want to discuss a website or app project.";

export function whatsappLink(text = DEFAULT_WA_TEXT) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
}
