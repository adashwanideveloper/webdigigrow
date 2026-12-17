// Content for the home page (components/home/HomePage.jsx). The page targets
// "website development company in Delhi" and "application development
// company in Delhi" (with "best"), so those phrases lead its main sections.

// "What do you want to build?" picker. Timelines match the service pages.
export const buildOptions = [
  {
    key: "website",
    tab: "Business website",
    icon: "globe",
    title: "A website that brings enquiries",
    text: "A fast, mobile-first website that explains what you do, ranks on Google for your services and area, and puts Call, WhatsApp and an enquiry form one tap away.",
    features: ["Service and location pages", "WhatsApp & call buttons", "Enquiry forms to your inbox", "SEO and Search Console setup", "Edit content yourself"],
    timeline: "4–6 weeks",
    bestFor: "Clinics, manufacturers, consultants, schools and local businesses",
    href: "/website-development"
  },
  {
    key: "store",
    tab: "Online store",
    icon: "cart",
    title: "An online store that sells",
    text: "Shopify, WooCommerce or a custom store with quick product pages, a short checkout, UPI, cards and cash on delivery, shipping and GST invoices.",
    features: ["UPI, cards & COD", "Courier & shipping links", "GST invoices", "Product SEO", "Ads tracking"],
    timeline: "3–6 weeks on Shopify or WooCommerce",
    bestFor: "D2C brands, retailers, wholesalers and exporters",
    href: "/ecommerce-website-development"
  },
  {
    key: "app",
    tab: "Mobile app",
    icon: "smartphone",
    title: "An Android and iOS app",
    text: "Apps for customers, staff or a new product, built once for Android and iPhone, tested on real phones and published on the Play Store and App Store.",
    features: ["Android & iPhone", "Logins & payments", "Push notifications", "Admin panel", "Store publishing"],
    timeline: "8–12 weeks for a first version",
    bestFor: "Ordering, booking, loyalty, field staff and startup apps",
    href: "/app-development"
  },
  {
    key: "webapp",
    tab: "Web app or portal",
    icon: "layout",
    title: "A web application or portal",
    text: "Customer and dealer portals, booking systems, SaaS products and internal tools, with secure logins, roles and the integrations you already use.",
    features: ["Secure logins & roles", "Customer & dealer portals", "Payments & invoices", "API integrations", "Works on any device"],
    timeline: "8–12 weeks for a first version",
    bestFor: "B2B companies, service businesses and SaaS founders",
    href: "/web-application-development"
  },
  {
    key: "software",
    tab: "CRM & business software",
    icon: "layers",
    title: "CRM, ERP and business software",
    text: "Software built around how your business works: leads and follow-ups, orders, stock, billing and approvals, connected to Tally and WhatsApp.",
    features: ["Lead capture & follow-ups", "Orders, stock & billing", "Tally integration", "Role-based access", "Mobile access"],
    timeline: "6–10 weeks for a focused system",
    bestFor: "Sales teams, distributors, manufacturers and clinics",
    href: "/crm-development"
  },
  {
    key: "dashboard",
    tab: "Dashboard",
    icon: "barChart",
    title: "A live business dashboard",
    text: "Sales, operations and finance numbers from your CRM, ERP, Tally and sheets in one live view, with alerts and daily WhatsApp summaries.",
    features: ["Agreed KPIs", "CRM, Tally & sheets", "Alerts", "Daily summaries", "Phone-friendly"],
    timeline: "3–6 weeks",
    bestFor: "Owners and managers who want answers every day",
    href: "/dashboard-development"
  },
  {
    key: "automation",
    tab: "WhatsApp & AI automation",
    icon: "whatsapp",
    title: "WhatsApp and AI automation",
    text: "Instant replies to every enquiry, chatbots, reminders and order updates on the official WhatsApp Business API, with AI where it genuinely saves time.",
    features: ["Instant lead replies", "Chatbot flows", "Team inbox", "CRM connection", "Reminders & updates"],
    timeline: "2–5 weeks",
    bestFor: "Businesses that get many enquiries on WhatsApp",
    href: "/whatsapp-business-api-automation"
  },
  {
    key: "seo",
    tab: "SEO & marketing",
    icon: "trendingUp",
    title: "SEO and digital marketing",
    text: "Local SEO, Google Business Profile, content and Google Ads that bring enquiries from people searching for what you sell, with plain-language reports.",
    features: ["Local SEO", "Google Business Profile", "Content", "Google & Meta Ads", "Call & WhatsApp tracking"],
    timeline: "Monthly, with results building over a few months",
    bestFor: "Businesses that want steady enquiries from Google",
    href: "/digital-marketing-seo"
  }
];

// "How to choose the best website and application development company".
export const chooseItems = [
  ["Do they give a fixed, written quote?", "Yes. You get the scope, timeline and one price in writing before any work starts. New ideas are quoted separately, never added quietly to the bill."],
  ["Can you see progress while they build?", "Every week you get a preview link to click through, so problems are caught in days, not at launch."],
  ["Who owns the code, domain and accounts?", "You do, from day one. Domain, hosting, source code and app store accounts are registered in your name."],
  ["Will it be fast and ready for Google?", "Mobile-first design, Core Web Vitals, clean page structure and SEO basics are part of every build, not an add-on."],
  ["What happens after launch?", "Fixes, updates and new features come from the same team that built it, usually with a reply the same working day."],
  ["What do their clients say?", "Check genuine reviews, not just a portfolio. We are rated 5.0 on Google from 27 client reviews."]
];

// Delhi areas, grouped the way people describe the city.
export const delhiAreas = [
  { title: "North & North-West Delhi", areas: ["Wazirpur", "Ashok Vihar", "Pitampura", "Rohini", "Netaji Subhash Place", "Shalimar Bagh", "Model Town"] },
  { title: "Central & South Delhi", areas: ["Connaught Place", "Karol Bagh", "Lajpat Nagar", "Saket", "Nehru Place", "Okhla"] },
  { title: "West & East Delhi", areas: ["Janakpuri", "Rajouri Garden", "Dwarka", "Laxmi Nagar", "Preet Vihar", "Mayur Vihar"] }
];

export const homeFaqs = [
  [
    "Which is the best website development company in Delhi?",
    "The best company for you is the one that gives a fixed written quote, shows you progress every week, hands over all code and accounts, and has genuine client reviews. WebDigiGrow does all four and is rated 5.0 on Google from 27 reviews. Compare two or three companies on these points before you decide."
  ],
  [
    "Is WebDigiGrow also an application development company?",
    "Yes. Besides websites, we build Android and iOS apps, web applications and customer portals, CRM and ERP systems, dashboards, and WhatsApp and AI automation for businesses in Delhi, across India and abroad."
  ],
  [
    "How much does website or app development cost in Delhi?",
    "It depends on the pages, features and integrations you need. After a free call we send a written scope with one fixed price and a timeline, so you know the full cost before any work starts."
  ],
  [
    "How long does it take to build a website or an app?",
    "A business website usually takes four to six weeks. A first version of a mobile app or web application usually takes eight to twelve weeks. Your quote includes a timeline with clear milestones."
  ],
  [
    "Do you build apps for both Android and iPhone?",
    "Yes. We usually build one app for both platforms with React Native or Flutter, test it on real phones and publish it on the Play Store and App Store under your own accounts."
  ],
  [
    "Will my website show up on Google?",
    "Every website we build is fast, mobile-first and set up with page titles, structured data, a sitemap and Google Search Console. Ranking for competitive searches also needs content and local SEO over time, which we can handle for you."
  ],
  [
    "Will I own my website, app and domain?",
    "Yes. The domain, hosting, source code and app store accounts are in your name from day one. You are free to work with anyone later."
  ],
  [
    "Do you work with businesses outside Delhi?",
    "Yes. We work with businesses across Delhi NCR and India, and with clients in the USA, the UK, Europe, Australia and the UAE, over calls, video and WhatsApp."
  ],
  [
    "Do you provide support after launch?",
    "Yes. We offer monthly support for updates, security, backups and new features, from the same team that built your website or app."
  ]
];
