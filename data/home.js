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

// The pinned "what we build" story: one full-colour sheet per service.
export const stories = [
  { key: "web", tone: "cobalt", title: "Website development", text: "A customer on a phone is comparing you with two others. As a website development company in Delhi, we build the page that loads first, says what you do and where, and puts Call and WhatsApp under their thumb.", points: ["Business and corporate websites", "Landing pages for Google and Meta ads", "Redesigns that keep your rankings"], time: "4 to 6 weeks", href: "/website-development", more: [["Web applications", "/web-application-development"]] },
  { key: "app", tone: "marigold", title: "Mobile app development", text: "Usually an app replaces a phone call, a paper register or a WhatsApp group. We build Android and iPhone apps from one codebase, test them on real phones and publish them under your own store accounts.", points: ["Ordering, booking and loyalty apps", "Delivery and field staff apps", "Admin panel for your team"], time: "8 to 12 weeks for a first version", href: "/app-development", more: [["Android", "/android-app-development"], ["iOS", "/ios-app-development"], ["Startup MVPs", "/mvp-development"]] },
  { key: "crm", tone: "vermilion", title: "CRM and business software", text: "When leads live in five phones and stock lives in one person's head, growth gets stuck. We build CRM, billing and inventory software around how your team already works, connected to Tally and WhatsApp.", points: ["Leads, follow-ups and quotations", "Orders, stock and GST billing", "Live dashboards for owners"], time: "6 to 10 weeks", href: "/crm-development", more: [["Custom software", "/custom-software-development"], ["Dashboards", "/dashboard-development"]] },
  { key: "store", tone: "pink", title: "E-commerce websites", text: "Online stores on Shopify, WooCommerce or a custom build, with what Indian shoppers expect: UPI first, cash on delivery, pin-code checks, GST invoices and order updates on WhatsApp.", points: ["UPI, cards, wallets and COD", "Courier and shipping links", "Product pages built for search"], time: "3 to 6 weeks", href: "/ecommerce-website-development", more: [] },
  { key: "chat", tone: "leaf", title: "WhatsApp and AI automation", text: "The first business to reply usually wins the enquiry. We set up instant replies, reminders and order updates on the official WhatsApp Business API, and AI that answers common questions and hands the rest to your team.", points: ["Replies day and night", "Appointment and payment reminders", "Every chat saved to your CRM"], time: "2 to 5 weeks", href: "/whatsapp-business-api-automation", more: [["AI and automation", "/ai-ml-automation"]] },
  { key: "seo", tone: "cobalt", title: "SEO and digital marketing", text: "A website nobody finds is a brochure in a drawer. We work on local SEO, your Google Business Profile, content and ads, then report in plain language: which searches, how many calls, what it cost.", points: ["Local SEO for Delhi NCR", "Google and Meta ads", "Call and WhatsApp tracking"], time: "Monthly", href: "/digital-marketing-seo", more: [["Branding and UI/UX", "/branding-design"]] }
];

// "Live build": one browser window that goes from a first message to enquiries.
export const buildSteps = [
  { name: "Brief", when: "Day 1", title: "You explain it in plain words", text: "A free call about your buyers and what the website has to do. We write it down and send it back." },
  { name: "Wireframe", when: "Week 1", title: "We agree the structure", text: "Every page as simple boxes, so the order is right before anyone picks a colour." },
  { name: "Design", when: "Week 2", title: "You approve the look", text: "Your colours, your photos, on phone and desktop. Changes are free at this stage." },
  { name: "Build", when: "Weeks 2 to 5", title: "You click through it every week", text: "A private preview link, updated weekly. Share it with your team and tell us what to fix." },
  { name: "Launch", when: "Launch week", title: "It goes live, ready for Google", text: "HTTPS, sitemap, Search Console and Analytics, all registered in your name." },
  { name: "Grow", when: "After launch", title: "Enquiries reach your phone", text: "Calls, forms and WhatsApp chats tracked by page, with the same team on support." }
];

// Trade cards: name, what they usually need, link, photo (pastel/<id>.webp), alt.
export const trades = [
  ["Manufacturers and B2B", "Catalogues, dealer portals and quote requests with size and quantity filled in.", "/blog/manufacturer-exporter-website", "pipes", "Stacked steel pipes against an orange-red pastel wall"],
  ["Clinics and doctors", "Appointments, patient records, billing and WhatsApp reminders before every visit.", "/clinic-management-software", "stethoscope", "A stethoscope and a blank notebook against a green pastel wall"],
  ["Schools and coaching", "Admission enquiries, batch pages, student apps and fee reminders.", "/blog/crm-for-education-institutes", "teacher", "A smiling teacher holding notebooks"],
  ["Real estate", "Project pages, site-visit booking and every lead routed to a salesperson.", "/blog/best-crm-for-real-estate-india", "house-keys", "A white model house with brass keys"],
  ["Retail and online stores", "Fast product pages, UPI and COD checkout, courier booking and GST invoices.", "/ecommerce-website-development", "kurtas", "Folded block-print kurtas beside a parcel box"],
  ["Restaurants and cafés", "Your own menu and ordering app, without a commission on every plate.", "/blog/food-delivery-app-development", "chef", "A restaurant owner in a red apron"],
  ["Logistics and delivery", "Driver apps, live tracking links for customers and a dispatch board for the office.", "/custom-software-development", "delivery-truck", "A white delivery truck against a yellow pastel wall"],
  ["Field sales teams", "GPS visits, orders taken at the counter, attendance and a live view for managers.", "/field-sales-tracking-app", "scooter", "A mint-green scooter with a leather satchel"]
];

// Honest drivers and timelines, no made-up prices.
export const costRows = [
  ["Business website", "4 to 6 weeks", "Number of pages, custom design or theme, copywriting, languages", "/blog/website-development-cost-india", "Website cost guide"],
  ["Online store", "3 to 6 weeks", "Size of the catalogue, payment and shipping rules, Tally or ERP links", "/blog/ecommerce-website-cost-india", "Store cost guide"],
  ["Mobile app", "8 to 12 weeks", "Number of screens, logins and payments, offline use, the admin panel", "/blog/app-development-cost-india", "App cost guide"],
  ["CRM or software", "6 to 10 weeks", "User roles, moving old data, integrations, reports", "/blog/custom-crm-development-cost", "CRM cost guide"]
];

// "How to choose the best website and application development company".
export const chooseItems = [
  ["Do they give a fixed, written quote?", "Yes. You get the scope, timeline and one price in writing before any work starts. New ideas are quoted separately, never added quietly to the bill."],
  ["Can you see progress while they build?", "Every week you get a preview link to click through, so problems are caught in days, not at launch."],
  ["Who owns the code, domain and accounts?", "You do, from day one. Domain, hosting, source code and app store accounts are registered in your name."],
  ["Will it be fast and ready for Google?", "Mobile-first design, Core Web Vitals, clean page structure and SEO basics are part of every build, not an add-on."],
  ["What happens after launch?", "Fixes, updates and new features come from the same team that built it, usually with a reply the same working day."],
  ["What do their clients say?", "Check genuine reviews, not just a portfolio. We are rated 5.0 on Google by our clients."]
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
    "The best company for you is the one that gives a fixed written quote, shows you progress every week, hands over all code and accounts, and has genuine client reviews. WebDigiGrow does all four and is rated 5.0 on Google by its clients. Compare two or three companies on these points before you decide."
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
