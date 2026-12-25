// Technologies shown on the home page. Every one is named on a service page
// (data/servicePages/). Logo shapes come from Simple Icons (CC0) and live in
// public/assets/img/tech/logos.svg; entries without a shape show letters.
// use: what we do with it, in one line.
// wide: the logo is a wordmark, so it is drawn larger to stay readable.
export const LOGOS = "/assets/img/tech/logos.svg";

// Groups of keys on the keyboard (components/home/Keyboard.jsx). tone colours
// the keys, text shows on its small screen.
export const techGroups = [
  { id: "all", label: "All", tone: "turquoise", title: "43 tools, one team", text: "We pick what fits your project and budget, not what is in fashion. Point at a key to see what we use it for." },
  { id: "web", label: "Websites", tone: "red", title: "Websites and online stores", text: "Next.js and React when speed and custom design matter, WordPress or Shopify when your team edits every day." },
  { id: "app", label: "Mobile apps", tone: "pink", title: "Android and iOS apps", text: "Flutter or React Native for one app on both stores, Kotlin and Swift when a phone's own features matter most." },
  { id: "data", label: "Backend & data", tone: "violet", title: "The part nobody sees", text: "Secure databases and APIs that keep logins, orders and reports quick as your business grows." },
  { id: "ai", label: "AI & WhatsApp", tone: "lime", title: "AI and WhatsApp automation", text: "Assistants, chatbots and document reading, connected through the official WhatsApp Business API." },
  { id: "tools", label: "Payments & tools", tone: "yellow", title: "Payments, accounts and CRM", text: "Take payments and keep Tally, Zoho, HubSpot and Google Sheets up to date without typing anything twice." },
  { id: "seo", label: "SEO & ads", tone: "green", title: "SEO, ads and reports", text: "See which pages, searches and ads bring calls and enquiries, in one clear report." },
  { id: "design", label: "Design", tone: "orange", title: "Design before code", text: "You approve every screen in Figma first, when changes are still quick and easy." }
];

export const tech = [
  { id: "nextdotjs", label: "Next.js", use: "Fast websites and web apps that Google reads easily", color: "#0b1138", group: "web", logo: "nextdotjs" },
  { id: "react", label: "React", use: "Interactive screens, portals and dashboards", color: "#0a9bc4", group: "web", logo: "react" },
  { id: "typescript", label: "TypeScript", use: "Safer code with fewer surprises after launch", color: "#3178c6", group: "web", logo: "typescript" },
  { id: "tailwindcss", label: "Tailwind CSS", use: "Neat, consistent design on every screen size", color: "#0891b2", group: "web", logo: "tailwindcss" },
  { id: "wordpress", label: "WordPress", use: "Websites your team can edit without a developer", color: "#21759b", group: "web", logo: "wordpress" },
  { id: "shopify", label: "Shopify", use: "Online stores with payments and shipping built in", color: "#5e8e3e", group: "web", logo: "shopify" },
  { id: "woocommerce", label: "WooCommerce", use: "Online stores on your own WordPress website", color: "#7f54b3", group: "web", logo: "woocommerce", wide: true },
  { id: "react-native", label: "React Native", use: "One app for Android and iPhone, built with React", color: "#0a9bc4", group: "app", logo: "react" },
  { id: "flutter", label: "Flutter", use: "One smooth app for Android and iPhone", color: "#0468d7", group: "app", logo: "flutter" },
  { id: "kotlin", label: "Kotlin", use: "Native Android apps", color: "#7f52ff", group: "app", logo: "kotlin" },
  { id: "swift", label: "Swift", use: "Native iPhone and iPad apps", color: "#f05138", group: "app", logo: "swift" },
  { id: "jetpackcompose", label: "Jetpack Compose", use: "Modern screens for native Android apps", color: "#4285f4", group: "app", logo: "jetpackcompose" },
  { id: "android", label: "Android", use: "Apps for Android phones, on the Play Store", color: "#12a150", group: "app", logo: "android" },
  { id: "apple", label: "iOS", use: "Apps for iPhone and iPad, on the App Store", color: "#0b1138", group: "app", logo: "apple" },
  { id: "firebase", label: "Firebase", use: "Logins, push notifications and live data for apps", color: "#dd2c00", group: "app", logo: "firebase" },
  { id: "nodedotjs", label: "Node.js", use: "The engine behind web apps, portals and APIs", color: "#3f8f3a", group: "data", logo: "nodedotjs" },
  { id: "python", label: "Python", use: "Automation, data work and AI features", color: "#3776ab", group: "data", logo: "python" },
  { id: "postgresql", label: "PostgreSQL", use: "The main database for CRM and business software", color: "#4169e1", group: "data", logo: "postgresql" },
  { id: "mysql", label: "MySQL", use: "A dependable database for websites and stores", color: "#4479a1", group: "data", logo: "mysql", wide: true },
  { id: "redis", label: "Redis", use: "Keeps busy pages and dashboards quick", color: "#e0321f", group: "data", logo: "redis" },
  { id: "graphql", label: "GraphQL", use: "Apps load only the data a screen needs", color: "#d6008a", group: "data", logo: "graphql" },
  { id: "docker", label: "Docker", use: "The same setup on every server, so updates go smoothly", color: "#2496ed", group: "data", logo: "docker" },
  { id: "openai", label: "OpenAI API", use: "Chat assistants, summaries and smart replies", color: "#0b1138", group: "ai", mono: "AI" },
  { id: "claude", label: "Claude API", use: "Assistants that read long documents and answer from them", color: "#c8603d", group: "ai", logo: "claude" },
  { id: "whatsapp", label: "WhatsApp API", use: "Order updates, reminders and chatbots on WhatsApp", color: "#12a150", group: "ai", logo: "whatsapp" },
  { id: "meta", label: "Meta Cloud API", use: "The official connection to WhatsApp Business", color: "#0467df", group: "ai", logo: "meta" },
  { id: "ocr", label: "Document OCR", use: "Reads bills and forms straight into your software", color: "#1f4fff", group: "ai", mono: "Oc" },
  { id: "razorpay", label: "Razorpay", use: "Cards, UPI and net banking for Indian customers", color: "#0c2451", group: "tools", logo: "razorpay" },
  { id: "stripe", label: "Stripe", use: "Card payments from customers abroad", color: "#635bff", group: "tools", logo: "stripe" },
  { id: "upi", label: "UPI", use: "Payments from any UPI app", color: "#0a9f6b", group: "tools", mono: "UPI" },
  { id: "zoho", label: "Zoho", use: "Keeps leads, invoices and contacts in step", color: "#e42527", group: "tools", logo: "zoho", wide: true },
  { id: "hubspot", label: "HubSpot", use: "Sends website leads straight to your sales team", color: "#f0583a", group: "tools", logo: "hubspot" },
  { id: "tally", label: "Tally", use: "Sales, stock and GST entries reach Tally by themselves", color: "#1f4fff", group: "tools", mono: "Ty" },
  { id: "googlemaps", label: "Google Maps", use: "Store finders, routes and live team location", color: "#1a73e8", group: "tools", logo: "googlemaps" },
  { id: "googlesheets", label: "Google Sheets", use: "Reports in the sheets your team already uses", color: "#188038", group: "tools", logo: "googlesheets" },
  { id: "googlesearchconsole", label: "Search Console", use: "Shows which searches bring people to you", color: "#458cf5", group: "seo", logo: "googlesearchconsole" },
  { id: "googleanalytics", label: "Analytics 4", use: "Shows which pages lead to calls and forms", color: "#e37400", group: "seo", logo: "googleanalytics" },
  { id: "googleads", label: "Google Ads", use: "Search ads with every enquiry tracked", color: "#4285f4", group: "seo", logo: "googleads" },
  { id: "googletagmanager", label: "Tag Manager", use: "Tracking for calls, forms and WhatsApp clicks", color: "#246fdb", group: "seo", logo: "googletagmanager" },
  { id: "looker", label: "Looker Studio", use: "One live report for SEO, ads and enquiries", color: "#4285f4", group: "seo", logo: "looker" },
  { id: "figma", label: "Figma", use: "Clickable designs you approve before we build", color: "#f24e1e", group: "design", logo: "figma" },
  { id: "illustrator", label: "Illustrator", use: "Logos and icons that stay sharp at any size", color: "#d96b00", group: "design", mono: "Ai" },
  { id: "photoshop", label: "Photoshop", use: "Photos, banners and product pictures", color: "#1473e6", group: "design", mono: "Ps" }
];

export const techById = Object.fromEntries(tech.map((t) => [t.id, t]));
