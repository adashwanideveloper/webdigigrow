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

// Services explorer: one panel per service. `tech` ids come from data/tech.js,
// photos from public/assets/img/home/services/, `tone` is the colour of the
// service everywhere on the page (styles/hero.css).
export const homeServices = [
  {
    key: "web", tone: "red", icon: "globe", name: "Website development", photo: "panel-web", alt: "One website on a laptop beside a globe on glossy red podiums",
    lead: "As a website design and development company in Delhi, we build sites that load fast on any phone, say clearly what you do, and turn visitors into calls, WhatsApp chats and enquiries.",
    points: ["Business and corporate websites", "Landing pages for Google and Meta ads", "WordPress, Shopify or custom Next.js", "Redesigns that keep your rankings", "On-page SEO and Search Console setup", "Call, WhatsApp and form tracking"],
    tech: ["nextdotjs", "react", "wordpress", "tailwindcss", "googleanalytics"], time: "4 to 6 weeks", href: "/website-development", more: ["Web applications", "/web-application-development"]
  },
  {
    key: "app", tone: "pink", icon: "smartphone", name: "Mobile app development", photo: "panel-app", alt: "A fitness app on a large phone between colourful cubes and earbuds",
    lead: "As an application development company in Delhi, we build Android and iPhone apps from one codebase, test them on real phones and publish them under your own store accounts.",
    points: ["Ordering, booking and loyalty apps", "Field staff and delivery apps", "Logins, payments and maps", "Push notifications", "Admin panel for your team", "Play Store and App Store launch"],
    tech: ["flutter", "react-native", "kotlin", "swift", "firebase"], time: "8 to 12 weeks", href: "/app-development", more: ["MVPs for startups", "/mvp-development"]
  },
  {
    key: "store", tone: "yellow", icon: "cart", name: "E-commerce development", photo: "panel-store", alt: "A red shopping cart full of parcels, a bag and a sneaker beside a card terminal",
    lead: "Online stores on Shopify, WooCommerce or a custom build, with the checkout Indian shoppers expect and an admin your team can run without us.",
    points: ["UPI, cards, wallets and COD", "Courier and shipping links", "GST invoices and order emails", "Product pages built for search", "Stock and catalogue admin", "Ads and conversion tracking"],
    tech: ["shopify", "woocommerce", "nextdotjs", "razorpay", "stripe"], time: "3 to 6 weeks", href: "/ecommerce-website-development", more: ["Store cost guide", "/blog/ecommerce-website-cost-india"]
  },
  {
    key: "crm", tone: "turquoise", icon: "layers", name: "CRM development", photo: "panel-crm", alt: "A follow-up list on a tablet beside a red telephone and a desk bell",
    lead: "Every lead from your website, ads, calls and WhatsApp lands in one pipeline, with owners, reminders and follow-ups that nobody forgets.",
    points: ["Lead capture and assignment", "Pipeline, tasks and reminders", "Quotations and call notes", "WhatsApp chats saved to the lead", "Reports by source and salesperson", "Roles, branches and permissions"],
    tech: ["react", "nodedotjs", "postgresql", "whatsapp", "zoho"], time: "6 to 10 weeks", href: "/crm-development", more: ["CRM cost guide", "/blog/custom-crm-development-cost"]
  },
  {
    key: "software", tone: "orange", icon: "code", name: "Custom software and portals", photo: "panel-software", alt: "Stock software on a monitor inside a tower of colourful building blocks",
    lead: "ERP, billing, inventory and portals built around the way your business already works, in place of spreadsheets that five people edit at once.",
    points: ["ERP, stock and production", "GST billing and payment links", "Customer, dealer and vendor portals", "SaaS products", "Tally and Zoho Books integration", "Old software moved to the cloud"],
    tech: ["nextdotjs", "nodedotjs", "python", "postgresql", "docker"], time: "6 to 10 weeks", href: "/custom-software-development", more: ["Web applications", "/web-application-development"]
  },
  {
    key: "dash", tone: "violet", icon: "barChart", name: "Business dashboards", photo: "panel-dash", alt: "A sales dashboard on a tablet beside large 3D charts",
    lead: "Sales, operations and finance numbers in one live view, built on the data you already have in your CRM, Tally, sheets and ad accounts.",
    points: ["KPIs agreed before we start", "CRM, Tally, sheets and ads connected", "Alerts when a number drops", "Daily summary on WhatsApp", "Access by role and branch", "Desktop, tablet and phone"],
    tech: ["react", "postgresql", "python", "googlesheets", "looker"], time: "3 to 6 weeks", href: "/dashboard-development", more: ["Field sales app", "/field-sales-tracking-app"]
  },
  {
    key: "ai", tone: "lime", icon: "cpu", name: "AI and WhatsApp automation", photo: "panel-ai", alt: "A small white robot beside a phone that answers a WhatsApp chat",
    lead: "Instant replies, reminders and document reading on the official WhatsApp Business API, with AI that hands over to your team when it should.",
    points: ["Chatbots for website and WhatsApp", "Lead capture and instant replies", "Appointment and payment reminders", "Invoices and forms read for you", "One shared team inbox", "Every chat saved to your CRM"],
    tech: ["whatsapp", "openai", "claude", "python", "nodedotjs"], time: "2 to 5 weeks", href: "/whatsapp-business-api-automation", more: ["AI automation", "/ai-ml-automation"]
  },
  {
    key: "seo", tone: "green", icon: "trendingUp", name: "SEO and digital marketing", photo: "panel-seo", alt: "A giant red map pin and a magnifying glass on a miniature city",
    lead: "Local SEO, Google Business Profile, content and ads that bring calls, reported in plain language: which searches, how many calls, what it cost.",
    points: ["Local SEO for Delhi NCR", "Google Business Profile", "Google and Meta ads", "Technical SEO and page speed", "Content and landing pages", "Call and WhatsApp tracking"],
    tech: ["googlesearchconsole", "googleanalytics", "googleads", "meta", "googletagmanager"], time: "Monthly, building over a few months", href: "/digital-marketing-seo", more: ["Local SEO guide", "/blog/local-seo-google-business-profile-delhi"]
  },
  {
    key: "brand", tone: "mint", icon: "penTool", name: "Branding and UI/UX design", photo: "panel-brand", alt: "Paint tins, colour swatches and pencils on a mint background",
    lead: "Logos, brand identity and product screens that make your business look credible from the first glance, on a phone, a box or a signboard.",
    points: ["Three logo directions to choose from", "Colours, type and brand guidelines", "Website and app UI design", "Clickable prototypes", "Packaging and print files", "All final files are yours"],
    tech: ["figma", "illustrator", "photoshop"], time: "Set in your fixed quote", href: "/branding-design", more: ["All services", "/services"]
  }
];

// AI section: the jobs of the busywork machine. What rides in on the belt, what
// the screen of the machine says meanwhile, and what comes out. Pictures of the
// things: public/assets/img/home/machine/.
export const aiJobs = [
  {
    key: "chat", tone: "green",
    from: ["whatsapp", "WhatsApp messages", "From customers, day and night"],
    steps: ["Reading the question", "Finding your answer", "Reply sent"],
    to: ["message", "Instant reply", "Answers from your own content"]
  },
  {
    key: "form", tone: "turquoise",
    from: ["layout", "Website forms and chat", "Quote requests and questions"],
    steps: ["New request received", "Checking need and budget", "Lead assigned"],
    to: ["layers", "Lead saved in the CRM", "Qualified and assigned"]
  },
  {
    key: "mail", tone: "red",
    from: ["mail", "Emails and calls", "Orders, complaints, follow-ups"],
    steps: ["Sorting the request", "Picking a free time", "Reminder set"],
    to: ["calendar", "Reminder scheduled", "Appointments and payments"]
  },
  {
    key: "doc", tone: "violet",
    from: ["fileText", "Invoices and documents", "PDFs, photos, purchase orders"],
    steps: ["Reading the document", "Matching the order", "Entry saved"],
    to: ["check", "Data sent to accounts", "No typing it in twice"]
  }
];

// Industries: the stops of the miniature street, in order. `tone` colours the
// sky, `news` is the small message above the building, `size` belongs to the
// picture in public/assets/img/home/town/.
export const industriesHome = [
  { key: "factory", tone: "orange", icon: "cpu", name: "Manufacturing and B2B", short: "Factories", photo: "stop-factory", size: [1017, 483], news: "New order from the catalogue", points: ["Catalogue sites with quote requests", "Dealer and vendor portals", "Purchase, stock and production ERP", "Barcode scanning and stock alerts", "Tally integration"], href: "/blog/erp-software-for-manufacturing-sme", cta: "ERP for manufacturers" },
  { key: "clinic", tone: "turquoise", icon: "heartPulse", name: "Clinics and hospitals", short: "Clinics", photo: "stop-clinic", size: [1013, 498], news: "Token 14 is called in", points: ["Online booking and token queue", "Patient records and prescriptions", "Billing, packages and UPI", "WhatsApp reminders", "Multi-branch reports"], href: "/clinic-management-software", cta: "Clinic software" },
  { key: "school", tone: "yellow", icon: "bookOpen", name: "Schools and coaching", short: "Schools", photo: "stop-school", size: [935, 569], news: "Demo class booked for Friday", points: ["Admission enquiry CRM", "Course and batch pages", "Student and parent apps", "Fee status and reminders", "Demo class booking"], href: "/blog/school-coaching-website-development", cta: "Websites for institutes" },
  { key: "realty", tone: "green", icon: "home", name: "Real estate", short: "Real estate", photo: "stop-realty", size: [1057, 634], news: "Site visit fixed for 4 pm", points: ["Project and listing websites", "Site-visit scheduling", "Leads routed from portals", "Inventory and broker tracking", "WhatsApp follow-ups"], href: "/blog/real-estate-website-development", cta: "Real estate websites" },
  { key: "retail", tone: "pink", icon: "shoppingBag", name: "Retail and e-commerce", short: "Shops", photo: "stop-retail", size: [980, 419], news: "Order packed, courier booked", points: ["Shopify, WooCommerce or custom", "UPI, cards and cash on delivery", "Courier booking and tracking", "GST invoices", "Ads and conversion tracking"], href: "/ecommerce-website-development", cta: "E-commerce development" },
  { key: "food", tone: "red", icon: "coffee", name: "Restaurants and cafés", short: "Restaurants", photo: "stop-food", size: [879, 589], news: "Three bowls ordered online", points: ["Menu and ordering websites", "Your own delivery app", "No commission on every plate", "UPI payments", "Repeat orders on WhatsApp"], href: "/blog/restaurant-website-online-ordering", cta: "Online ordering" },
  { key: "logistics", tone: "violet", icon: "truck", name: "Logistics and delivery", short: "Logistics", photo: "stop-logistics", size: [1012, 373], news: "Van 2 is 8 minutes away", points: ["Driver apps", "Live order tracking", "Dispatch dashboards", "Inventory across warehouses", "Delivery updates on WhatsApp"], href: "/blog/inventory-management-software", cta: "Inventory software" },
  { key: "field", tone: "lime", icon: "mapPin", name: "Field sales teams", short: "Field sales", photo: "stop-field", size: [1010, 431], news: "Visit checked in with photo", points: ["GPS visits with photo proof", "Orders booked without signal", "Attendance and beat plans", "Collections and expenses", "Live map for managers"], href: "/field-sales-tracking-app", cta: "Field sales app" }
];

// Business software on the turntable; `tone` is the colour of the wall. The
// screens are in components/home/SystemScreens.jsx.
export const products = [
  { key: "crm", tone: "turquoise", icon: "layers", name: "Sales CRM", title: "Every lead has an owner and a next step", text: "Leads from your website, ads, IndiaMART, calls and WhatsApp land in one pipeline. Reminders go out before a follow-up is missed.", points: ["Drag-and-drop pipeline", "WhatsApp chat on every lead", "Quotations and call notes", "Reports by source and person"], href: "/crm-development", cta: "See CRM development" },
  { key: "field", tone: "lime", icon: "mapPin", name: "Field sales app", title: "See the day's visits as they happen", text: "GPS check-ins, orders booked at the counter and expenses with bill photos, even where the signal drops.", points: ["Beat plans and check-ins", "Orders saved offline", "Attendance and distance", "Live map for managers"], href: "/field-sales-tracking-app", cta: "See the field sales app" },
  { key: "clinic", tone: "pink", icon: "heartPulse", name: "Clinic software", title: "Fewer calls at the desk, fewer missed visits", text: "Online booking, a token queue, prescriptions and billing in one screen, with WhatsApp reminders before every appointment.", points: ["Booking and token queue", "Records and prescriptions", "Billing and packages", "WhatsApp reminders"], href: "/clinic-management-software", cta: "See clinic software" },
  { key: "dash", tone: "violet", icon: "barChart", name: "Owner dashboard", title: "The whole business before your first chai", text: "Orders, dues, stock and leads from your CRM, Tally and sheets, on one page that updates on its own.", points: ["KPIs you agree with us", "CRM, Tally, sheets and ads", "Alerts when a number drops", "Daily WhatsApp summary"], href: "/dashboard-development", cta: "See dashboards" },
  { key: "store", tone: "yellow", icon: "cart", name: "Online store", title: "A store that finishes the sale", text: "Quick product pages, a short checkout with UPI first, courier booking and GST invoices without copying anything by hand.", points: ["UPI, cards and COD", "Courier and tracking links", "GST invoices", "Product SEO and ads tracking"], href: "/ecommerce-website-development", cta: "See e-commerce" },
  { key: "flow", tone: "green", icon: "whatsapp", name: "WhatsApp automation", title: "Replies in seconds, handed over when it matters", text: "Flows on the official WhatsApp Business API answer, book and remind. Anything unusual goes to a person, with the full chat.", points: ["Chatbot flows", "Shared team inbox", "Order and payment updates", "Every chat in your CRM"], href: "/whatsapp-business-api-automation", cta: "See WhatsApp automation" }
];

// The signpost: five ways to start. say is an example problem, words are
// what the visitor may type to be pointed that way.
export const firstSteps = [
  { key: "website", sign: "Website", tone: "red", say: "People visit my website, but nobody calls.", title: "Start with your website", text: "A clear offer with one-tap Call and WhatsApp, built to be found on Google.", href: "/website-development", cta: "Website development", words: ["website", "site", "google", "seo", "visit", "rank", "enquir", "traffic", "landing", "domain"] },
  { key: "store", sign: "Online store", tone: "orange", say: "I want to sell my products all over India.", title: "Start with an online store", text: "Products, UPI and card payments, and shipping in one place you can run yourself.", href: "/ecommerce-website-development", cta: "Online store development", words: ["sell", "shop", "store", "product", "cart", "cod", "ecommerce", "catalog", "shopify", "courier"] },
  { key: "app", sign: "Mobile app", tone: "pink", say: "My customers want to book from their phones.", title: "Start with a mobile app", text: "A first version for Android and iPhone with only the screens your customers need.", href: "/app-development", cta: "Mobile app development", words: ["app ", "apps", "android", "iphone", "ios", "play store", "mobile", "book ", "booking", "notification"] },
  { key: "crm", sign: "CRM software", tone: "turquoise", say: "Leads come from five places and get lost.", title: "Start with a simple CRM", text: "Leads, quotes, bills and follow-ups in one place, with a reminder before anything is missed.", href: "/crm-development", cta: "CRM development", words: ["lead", "crm", "follow", "sales team", "stock", "bill", "invoice", "excel", "tally", "register", "staff", "report", "inventory", "software"] },
  { key: "bot", sign: "WhatsApp bot", tone: "green", say: "We answer the same questions all day.", title: "Start with WhatsApp automation", text: "Prices, timings and order status answered at once, and the rest passed to your team.", href: "/whatsapp-business-api-automation", cta: "WhatsApp automation", words: ["whatsapp", "question", "answer", "repl", "chat", "repeat", "message", "bot ", "same", "ask"] }
];

// Problem and fix cards.
export const challenges = [
  { key: "bucket", tones: ["yellow", "turquoise"], problem: "Visitors come, enquiries don't", pain: "People open the site, scroll once and leave without calling.", fix: "A clear offer and one-tap Call and WhatsApp on every screen, with tracking that shows which page brings business.", href: "/website-development", cta: "Website development" },
  { key: "chat", tones: ["red", "violet"], problem: "Leads get lost in WhatsApp", pain: "Five people, five phones, and nobody knows who replied to whom.", fix: "One shared inbox and CRM. Every chat is saved, assigned and followed up on time.", href: "/crm-development", cta: "CRM development" },
  { key: "paper", tones: ["orange", "pink"], problem: "Stock and bills live in registers", pain: "Month-end means days of matching paper with Excel and Tally.", fix: "Billing, inventory and accounts in one system, with GST invoices and Tally integration.", href: "/custom-software-development", cta: "Custom software" },
  { key: "slow", tones: ["violet", "yellow"], problem: "The site is slow on phones", pain: "Customers on 4G give up before the first picture appears.", fix: "A rebuild for phones and Core Web Vitals, with every old address redirected so rankings are kept.", href: "/blog/core-web-vitals-website-speed", cta: "Website speed guide" },
  { key: "team", tones: ["pink", "lime"], problem: "Nobody knows where the team is", pain: "Visits, orders and expenses arrive as calls and photos at night.", fix: "A field app with GPS check-ins, orders and attendance, and a live map for managers.", href: "/field-sales-tracking-app", cta: "Field sales app" },
  { key: "ask", tones: ["turquoise", "green"], problem: "The same questions all day", pain: "Price, timing, address, status. Your best people answer them on repeat.", fix: "A WhatsApp assistant that answers from your own content and hands the rest to your team.", href: "/whatsapp-business-api-automation", cta: "WhatsApp automation" }
];

// "Live build": one project from a first message to enquiries.
export const buildSteps = [
  { name: "Brief", tone: "turquoise", when: "Day 1", icon: "message", title: "You explain it in plain words", text: "A free call about your buyers and what the website has to do. We write it down and send it back.", log: "Call notes shared with you" },
  { name: "Wireframe", tone: "mint", when: "Week 1", icon: "layout", title: "We agree the structure", text: "Every page as simple boxes, so the order is right before anyone picks a colour.", log: "Wireframe version 2 approved" },
  { name: "Design", tone: "pink", when: "Week 2", icon: "palette", title: "You approve the look", text: "Your colours and photos, on phone and desktop. Changes are free at this stage.", log: "Home page design approved" },
  { name: "Build", tone: "orange", when: "Weeks 2 to 5", icon: "code", title: "You click through it every week", text: "A private preview link, updated weekly. Share it with your team and tell us what to fix.", log: "Preview link updated, week 3" },
  { name: "Launch", tone: "violet", when: "Launch week", icon: "rocket", title: "It goes live, ready for Google", text: "HTTPS, sitemap, Search Console and Analytics, all registered in your name.", log: "Website is live" },
  { name: "Grow", tone: "yellow", when: "After launch", icon: "trendingUp", title: "Enquiries reach your phone", text: "Calls, forms and WhatsApp chats tracked by page, with the same team on support.", log: "3 new enquiries today" }
];

// Cost guide: honest drivers and timelines in weeks, no made-up prices.
export const costRows = [
  { type: "Business website", icon: "globe", from: 4, to: 6, drives: "Pages, custom design or theme, copywriting, languages", href: "/blog/website-development-cost-india", link: "Website cost guide" },
  { type: "Online store", icon: "cart", from: 3, to: 6, drives: "Catalogue size, payment and shipping rules, Tally or ERP links", href: "/blog/ecommerce-website-cost-india", link: "Store cost guide" },
  { type: "Mobile app", icon: "smartphone", from: 8, to: 12, drives: "Screens, logins and payments, offline use, the admin panel", href: "/blog/app-development-cost-india", link: "App cost guide" },
  { type: "CRM or software", icon: "layers", from: 6, to: 10, drives: "User roles, moving old data, integrations, reports", href: "/blog/custom-crm-development-cost", link: "CRM cost guide" }
];

// "How to choose the best website and application development company".
export const chooseItems = [
  { key: "contract", tab: "Fixed quote", tone: "red", q: "Do they give a fixed, written quote?", a: "Yes. Scope, timeline and one price in writing before any work starts. New ideas are quoted separately, never added quietly." },
  { key: "calendar", tab: "Weekly progress", tone: "yellow", q: "Can you see progress while they build?", a: "Every week you get a preview link to click through, so problems are caught in days, not at launch." },
  { key: "key", tab: "Who owns it", tone: "turquoise", q: "Who owns the code, domain and accounts?", a: "You do, from day one. Domain, hosting, source code and store accounts are registered in your name." },
  { key: "speed", tab: "Speed and Google", tone: "lime", q: "Will it be fast and ready for Google?", a: "Mobile-first design, Core Web Vitals, clean structure and SEO basics are part of every build." },
  { key: "phones", tab: "Help after launch", tone: "orange", q: "What happens after launch?", a: "Fixes, updates and new features come from the same team, usually with a reply the same working day." },
  { key: "star", tab: "Client reviews", tone: "pink", q: "What do their clients say?", a: "Check genuine reviews, not just a portfolio. We are rated 5.0 on Google by our clients." }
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
    "Do you design websites too, or only develop them?",
    "Both. We plan the layout, wording, colours and photos first, and you approve the website design before we build it. We also redesign old websites and carry the old addresses over, so the Google rankings you already have are protected."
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
