// Technologies shown on the home page. Every one is named on a service page
// (data/servicePages/). Logo shapes come from Simple Icons (CC0) and live in
// public/assets/img/tech/logos.svg; entries without a shape show letters.
// wide: the logo is a wordmark, so it is drawn larger to stay readable.
export const LOGOS = "/assets/img/tech/logos.svg";

export const techGroups = [
  ["all", "All"],
  ["web", "Websites"],
  ["app", "Mobile apps"],
  ["data", "Backend & data"],
  ["ai", "AI & WhatsApp"],
  ["tools", "Payments & tools"],
  ["seo", "SEO & ads"],
  ["design", "Design"]
];

export const tech = [
  { id: "nextdotjs", label: "Next.js", color: "#0b1138", group: "web", logo: "nextdotjs" },
  { id: "react", label: "React", color: "#0a9bc4", group: "web", logo: "react" },
  { id: "typescript", label: "TypeScript", color: "#3178c6", group: "web", logo: "typescript" },
  { id: "tailwindcss", label: "Tailwind CSS", color: "#0891b2", group: "web", logo: "tailwindcss" },
  { id: "wordpress", label: "WordPress", color: "#21759b", group: "web", logo: "wordpress" },
  { id: "shopify", label: "Shopify", color: "#5e8e3e", group: "web", logo: "shopify" },
  { id: "woocommerce", label: "WooCommerce", color: "#7f54b3", group: "web", logo: "woocommerce", wide: true },
  { id: "react-native", label: "React Native", color: "#0a9bc4", group: "app", logo: "react" },
  { id: "flutter", label: "Flutter", color: "#0468d7", group: "app", logo: "flutter" },
  { id: "kotlin", label: "Kotlin", color: "#7f52ff", group: "app", logo: "kotlin" },
  { id: "swift", label: "Swift", color: "#f05138", group: "app", logo: "swift" },
  { id: "jetpackcompose", label: "Jetpack Compose", color: "#4285f4", group: "app", logo: "jetpackcompose" },
  { id: "android", label: "Android", color: "#12a150", group: "app", logo: "android" },
  { id: "apple", label: "iOS", color: "#0b1138", group: "app", logo: "apple" },
  { id: "firebase", label: "Firebase", color: "#dd2c00", group: "app", logo: "firebase" },
  { id: "nodedotjs", label: "Node.js", color: "#3f8f3a", group: "data", logo: "nodedotjs" },
  { id: "python", label: "Python", color: "#3776ab", group: "data", logo: "python" },
  { id: "postgresql", label: "PostgreSQL", color: "#4169e1", group: "data", logo: "postgresql" },
  { id: "mysql", label: "MySQL", color: "#4479a1", group: "data", logo: "mysql", wide: true },
  { id: "redis", label: "Redis", color: "#e0321f", group: "data", logo: "redis" },
  { id: "graphql", label: "GraphQL", color: "#d6008a", group: "data", logo: "graphql" },
  { id: "docker", label: "Docker", color: "#2496ed", group: "data", logo: "docker" },
  { id: "openai", label: "OpenAI API", color: "#0b1138", group: "ai", mono: "AI" },
  { id: "claude", label: "Claude API", color: "#c8603d", group: "ai", logo: "claude" },
  { id: "whatsapp", label: "WhatsApp API", color: "#12a150", group: "ai", logo: "whatsapp" },
  { id: "meta", label: "Meta Cloud API", color: "#0467df", group: "ai", logo: "meta" },
  { id: "ocr", label: "Document OCR", color: "#1f4fff", group: "ai", mono: "Oc" },
  { id: "razorpay", label: "Razorpay", color: "#0c2451", group: "tools", logo: "razorpay" },
  { id: "stripe", label: "Stripe", color: "#635bff", group: "tools", logo: "stripe" },
  { id: "upi", label: "UPI", color: "#0a9f6b", group: "tools", mono: "UPI" },
  { id: "zoho", label: "Zoho", color: "#e42527", group: "tools", logo: "zoho", wide: true },
  { id: "hubspot", label: "HubSpot", color: "#f0583a", group: "tools", logo: "hubspot" },
  { id: "tally", label: "Tally", color: "#1f4fff", group: "tools", mono: "Ty" },
  { id: "googlemaps", label: "Google Maps", color: "#1a73e8", group: "tools", logo: "googlemaps" },
  { id: "googlesheets", label: "Google Sheets", color: "#188038", group: "tools", logo: "googlesheets" },
  { id: "googlesearchconsole", label: "Search Console", color: "#458cf5", group: "seo", logo: "googlesearchconsole" },
  { id: "googleanalytics", label: "Analytics 4", color: "#e37400", group: "seo", logo: "googleanalytics" },
  { id: "googleads", label: "Google Ads", color: "#4285f4", group: "seo", logo: "googleads" },
  { id: "googletagmanager", label: "Tag Manager", color: "#246fdb", group: "seo", logo: "googletagmanager" },
  { id: "looker", label: "Looker Studio", color: "#4285f4", group: "seo", logo: "looker" },
  { id: "figma", label: "Figma", color: "#f24e1e", group: "design", logo: "figma" },
  { id: "illustrator", label: "Illustrator", color: "#d96b00", group: "design", mono: "Ai" },
  { id: "photoshop", label: "Photoshop", color: "#1473e6", group: "design", mono: "Ps" }
];

export const techById = Object.fromEntries(tech.map((t) => [t.id, t]));
