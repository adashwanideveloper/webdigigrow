// Focused solution pages, each built from a search people already make
// (Search Console showed impressions for these topics with no page that
// answered them). They use the same template as the main service pages and
// appear in the services menu, the footer and the sitemap. `guides` are the
// blog posts that send readers to each page.
export const solutions = [
  {
    path: "/web-application-development",
    name: "Web Application Development",
    note: "Portals, SaaS and web apps",
    icon: "layout",
    parent: "/website-development",
    short: "Customer portals, SaaS products, booking systems and internal tools, built secure and fast.",
    guides: ["customer-portal-development", "saas-product-development", "progressive-web-app-business", "online-booking-system"]
  },
  {
    path: "/ecommerce-website-development",
    name: "E-commerce Website Development",
    note: "Shopify, WooCommerce and custom stores",
    icon: "cart",
    parent: "/website-development",
    short: "Shopify, WooCommerce and custom stores with UPI payments, shipping and GST invoices.",
    guides: ["ecommerce-website-development-india", "shopify-vs-custom-website", "ecommerce-website-cost-india", "ecommerce-product-page-seo", "ecommerce-app-vs-mobile-website"]
  },
  {
    path: "/android-app-development",
    name: "Android App Development",
    note: "Apps for India's most used phones",
    icon: "smartphone",
    parent: "/app-development",
    short: "Android apps tested on real phones and published on Google Play.",
    guides: ["android-app-development-business"]
  },
  {
    path: "/ios-app-development",
    name: "iOS App Development",
    note: "iPhone and iPad apps",
    icon: "smartphone",
    parent: "/app-development",
    short: "iPhone and iPad apps built to Apple's guidelines, with App Store approval handled.",
    guides: ["ios-app-development-india"]
  },
  {
    path: "/mvp-development",
    name: "MVP Development for Startups",
    note: "A focused first version, fast",
    icon: "rocket",
    parent: "/app-development",
    short: "A focused first version of your product, built in weeks and ready for real users.",
    guides: ["mvp-app-development", "app-requirements-document"]
  },
  {
    path: "/dashboard-development",
    name: "Business Dashboard Development",
    note: "Live sales, operations and finance data",
    icon: "barChart",
    parent: "/custom-software-development",
    short: "Live sales, operations and finance dashboards built on the data you already have.",
    guides: ["business-dashboard-development"]
  },
  {
    path: "/field-sales-tracking-app",
    name: "Field Sales Tracking App",
    note: "Visits, orders and attendance on the go",
    icon: "mapPin",
    parent: "/custom-software-development",
    short: "GPS visits, orders, attendance and expenses, with a live dashboard for managers.",
    guides: ["field-sales-tracking-app"]
  },
  {
    path: "/clinic-management-software",
    name: "Clinic Management Software",
    note: "Appointments, records and billing",
    icon: "heartPulse",
    parent: "/custom-software-development",
    short: "Appointments, patient records, billing and WhatsApp reminders for your clinic.",
    guides: ["clinic-management-software", "healthcare-app-development-india"]
  },
  {
    path: "/whatsapp-business-api-automation",
    name: "WhatsApp Business API Automation",
    note: "Replies, reminders and lead routing",
    icon: "whatsapp",
    parent: "/ai-ml-automation",
    short: "Instant replies, chatbots, reminders and CRM integration on the official WhatsApp API.",
    guides: ["whatsapp-business-api-lead-automation"]
  }
];

export const getSolution = (path) => solutions.find((s) => s.path === path);

// The solution page a blog post leads to, when the post is one of its guides.
export const solutionForPost = (slug) => solutions.find((s) => s.guides.includes(slug));
