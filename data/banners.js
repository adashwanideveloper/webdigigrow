import { costRows } from "@/data/home";

// Text of the banners at the top of the home page. Each one is written around
// the searches for that service. The photographs, colours and software on the
// screens are set in components/home/Hero.jsx under the same key; the dates of
// the festive ones are in lib/festivals.js.

const weeks = (type) => {
  const row = costRows.find((r) => r.type === type);
  return `${row.from} to ${row.to} weeks`;
};

export const MAIN_TITLE = "Website & Application Development Company in Delhi";

export const banners = [
  {
    key: "websites",
    tab: "Business websites",
    note: `Usually ${weeks("Business website")}`,
    rating: true,
    // The page has one H1. It is this title, or the small line of a festive banner.
    title: MAIN_TITLE,
    festiveTitle: "Website Design & Development Company in Delhi",
    lead: "Custom business websites that load fast, rank on Google and turn visitors into calls, WhatsApp chats and enquiries.",
    points: ["SEO-ready pages", "Mobile-first design", "WordPress, Shopify, Next.js"],
    link: ["Website development", "/website-development"]
  },
  {
    key: "stores",
    tab: "Online stores",
    note: `Usually ${weeks("Online store")}`,
    chip: "Online store development in Delhi",
    title: "E-commerce Website Development that sells day and night",
    lead: "Shopify, WooCommerce or custom online stores with a quick checkout, GST invoices and an admin your team can run without us.",
    points: ["UPI, cards and COD", "Courier and stock links", "Product pages built for search"],
    link: ["E-commerce development", "/ecommerce-website-development"]
  },
  {
    key: "crm",
    tab: "CRM and ERP software",
    note: `Usually ${weeks("CRM or software")}`,
    chip: "CRM, ERP and business dashboards",
    title: "Custom CRM & ERP Software Development in Delhi",
    lead: "Leads, stock, billing and follow-ups in one system, built around the way your team works and linked to Tally and WhatsApp.",
    points: ["Sales pipeline", "GST billing and inventory", "Live dashboards"],
    link: ["CRM development", "/crm-development"]
  },
  {
    key: "apps",
    tab: "Android and iOS apps",
    note: `Usually ${weeks("Mobile app")}`,
    chip: "Flutter, React Native, Kotlin and Swift",
    title: "Android & iOS Mobile App Development Company in Delhi",
    lead: "Booking, delivery, field staff and loyalty apps, tested on real phones and published under your own store accounts.",
    points: ["Payments, maps and logins", "Push notifications", "Admin panel for your team"],
    link: ["Mobile app development", "/app-development"]
  }
];

export const festiveBanners = (year) => [
  {
    key: "christmas",
    tab: "Merry Christmas",
    note: "Wishes from our team",
    wish: "Merry Christmas!",
    title: "Gift your business a new website",
    lead: `Warm wishes from all of us at WebDigiGrow. Share your idea over the holidays and start ${year} with a clear plan and a fixed, written quote.`,
    points: ["Websites", "Mobile apps", "Online stores", "CRM software"],
    button: `Plan my ${year} website`
  },
  {
    key: "new-year",
    tab: `Happy New Year ${year}`,
    note: "Start the year online",
    wish: `Happy New Year ${year}!`,
    title: "Launch your website or app this year",
    lead: "Make this the year customers find you on Google, order online and get a reply in seconds. We plan it, build it and look after it.",
    points: [`Website in ${weeks("Business website")}`, `Online store in ${weeks("Online store")}`, `App in ${weeks("Mobile app")}`],
    button: `Start my ${year} project`
  }
];
