// India location pages: a hub for the whole country and one page for each
// large city we work with remotely from Delhi. Each city has its own
// industries, projects and questions, so no page is a copy with the name
// swapped. Delhi NCR cities have their own pages in data/cities.js.
//
// Path pattern matches the NCR pages: /website-development-company-<slug>

export const INDIA_PATH = "/website-development-company-india";
export const indiaCityPath = (slug) => `/website-development-company-${slug}`;

export const indiaHub = {
  slug: "india",
  route: INDIA_PATH,
  name: "India",
  title: "Website & App Development in India",
  tone: "blue",
  meta: {
    title: "Website & App Development Company in India | WebDigiGrow",
    description:
      "Website and app development company in India, based in Delhi. Websites, Android and iOS apps, CRM and software for businesses in every state. Fixed quotes.",
    keywords: [
      "website development company in India",
      "app development company in India",
      "website and application development company India",
      "web development company India",
      "mobile app development company India",
      "software development company India",
      "website designer India"
    ]
  },
  hero: {
    kicker: "Based in Delhi · working across India",
    h1: "Website & App Development Company in India",
    lead:
      "We are a website and app development company based in Delhi, working with businesses in every part of India. Websites that bring enquiries, Android and iOS apps, CRM and custom software, planned with you over calls and WhatsApp, with a fixed quote and a preview link every week.",
    whatsapp: "Hello WebDigiGrow, I want to discuss a website or app for my business.",
    board: {
      title: "How every project runs",
      rows: [
        ["Day 1", "Discovery call on video", "done"],
        ["Week 1", "Written scope and fixed price", "done"],
        ["Weekly", "Preview link on WhatsApp", "now"],
        ["Launch", "Go live, training and support", "next"]
      ],
      foot: "Same process in every city"
    },
    note: ["Same time zone", "Calls and WhatsApp in IST"]
  },
  facts: [
    ["Pan-India", "clients in every state, served from Delhi"],
    ["IST", "same working hours as your team"],
    ["Fixed", "written quote before work starts"],
    ["Weekly", "preview links while we build"]
  ],
  overview: {
    title: "One development team for businesses anywhere in India",
    paragraphs: [
      "Most of our projects are planned and delivered without anyone travelling. A factory owner in Pune, a hotel in Jaipur and a startup in Bengaluru all work with us the same way: a discovery call, a written scope with a fixed price, clickable designs, and a preview link every week until launch.",
      "Because we work only in India's time zone, your questions are answered the same day, calls happen during your working hours, and decisions do not wait overnight. We speak English and Hindi, and we understand how Indian customers buy: on budget Android phones, over WhatsApp, with UPI, and with GST invoices that must be right.",
      "We build the full range: business websites and online stores, Android and iOS apps, web applications and portals, CRM and ERP systems, dashboards and automation, and the SEO that helps customers in your city find you. One team handles design, development, hosting and support, so you never have to coordinate several vendors.",
      "If your business is in a smaller city or town, the process is exactly the same. All you need is a phone and an internet connection."
    ],
    summary: [
      "Clients across India, served from Delhi",
      "Same time zone, English and Hindi",
      "UPI, GST, WhatsApp and budget phones built in",
      "Websites, apps, CRM, software and SEO",
      "Fixed quote, weekly previews, you own the code"
    ]
  },
  build: {
    title: "What we build for businesses across India",
    intro: "From a first website to the software your business runs on.",
    items: [
      { icon: "globe", title: "Business websites", text: "Fast, mobile-first websites with service and location pages that rank and bring calls and WhatsApp enquiries.", link: ["Website development", "/website-development"] },
      { icon: "smartphone", title: "Android & iOS apps", text: "Apps for customers, field teams and new products, tested on the phones Indians actually use.", link: ["Mobile app development", "/app-development"] },
      { icon: "cart", title: "E-commerce stores", text: "Shopify, WooCommerce and custom stores with UPI, cash on delivery, shipping and GST invoices.", link: ["E-commerce development", "/ecommerce-website-development"] },
      { icon: "users", title: "CRM & lead management", text: "Every enquiry from your website, ads and WhatsApp tracked to a sale.", link: ["CRM development", "/crm-development"] },
      { icon: "grid", title: "ERP, dashboards & portals", text: "Stock, orders, dealers and reports in one system, connected to Tally.", link: ["Custom software", "/custom-software-development"] },
      { icon: "trendingUp", title: "Local SEO", text: "Google Business Profile, city pages and content so customers in your area find you.", link: ["SEO & digital marketing", "/digital-marketing-seo"] }
    ]
  },
  sectors: {
    title: "Industries we work with across India",
    intro: "We learn how your industry sells before we design anything.",
    items: [
      { icon: "truck", title: "Manufacturers & distributors", text: "Product catalogues, dealer portals, order apps and ERP for factories and trading companies." },
      { icon: "heartPulse", title: "Clinics & healthcare", text: "Appointment booking, clinic software and patient apps for practices and diagnostic centres." },
      { icon: "bookOpen", title: "Schools & institutes", text: "Admission websites, enquiry CRM and learning apps for schools, colleges and coaching." },
      { icon: "home", title: "Real estate & hospitality", text: "Project websites, lead CRM and direct booking websites for builders, brokers and hotels." }
    ]
  },
  faqs: [
    ["Do you work with businesses outside Delhi?", "Yes. We work with businesses across India. Most projects are planned and delivered over calls, video meetings and WhatsApp, with a written scope and weekly preview links."],
    ["Do we need to meet in person?", "No. Our process is designed for remote work. You see real progress every week on a preview link, and you can call or message us during working hours."],
    ["How do you quote for projects in other cities?", "Exactly as for Delhi clients. After a discovery call we send a written scope with one fixed price and a timeline, before any work starts."],
    ["Can you build in Hindi or regional languages?", "Yes. We build websites and apps in English, Hindi and other Indian languages, with proper fonts and SEO for each language."],
    ["Do you provide GST invoices?", "We provide proper invoices for every project. Share your billing details during the quote stage and we will confirm the invoicing details with you."],
    ["Can you rank my business in my own city?", "Yes. Local SEO works the same anywhere: a strong Google Business Profile, location and service pages, reviews and content written for customers in your area."],
    ["What happens after launch?", "We offer monthly support for updates, security, backups and improvements, wherever you are in India."]
  ],
  guides: ["how-to-choose-software-development-company", "website-development-cost-india", "app-development-cost-india"]
};

export const indiaCities = [
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    tone: "blue",
    meta: {
      title: "Website & App Development Company in Mumbai | WebDigiGrow",
      description:
        "Website and app development for Mumbai businesses: D2C stores, real estate lead systems, apps and portals. Delhi-based team, same time zone, fixed quotes.",
      keywords: [
        "website development company in Mumbai",
        "app development company in Mumbai",
        "web development company Mumbai",
        "Shopify developer Mumbai",
        "mobile app developers Mumbai",
        "website designer Mumbai"
      ]
    },
    hero: {
      kicker: "Mumbai, Maharashtra · remote from Delhi",
      h1: "Website & App Development Company for Mumbai Businesses",
      lead:
        "We build websites, online stores, apps and business software for companies across Mumbai, Thane and Navi Mumbai. Our team is in Delhi and works with you over calls, video and WhatsApp, in the same time zone, with a fixed quote and weekly previews.",
      whatsapp: "Hello WebDigiGrow, I have a business in Mumbai and want to discuss a project.",
      board: {
        title: "Mumbai project room",
        rows: [
          ["Week 1", "Brand and catalogue review", "done"],
          ["Week 2", "Store design approved", "done"],
          ["Week 4", "UPI, COD and shipping live", "now"],
          ["Week 6", "Launch and ads tracking", "next"]
        ],
        foot: "Example plan · D2C Shopify store"
      },
      note: ["Preview link updated", "Shared on WhatsApp"]
    },
    facts: [
      ["IST", "same working hours as Mumbai"],
      ["D2C", "stores built to sell, not just to look good"],
      ["Fixed", "written quote before work starts"],
      ["Weekly", "preview links you can share with your team"]
    ],
    overview: {
      title: "Built for how Mumbai buys, sells and competes online",
      paragraphs: [
        "Mumbai is where many of India's consumer brands, agencies, developers and trading houses compete for attention. Buyers here compare quickly, expect a polished experience on their phones and judge a business by its website before they call. A slow page or a confusing checkout loses the sale to the next tab.",
        "We work with Mumbai businesses on the projects that market rewards: D2C stores on Shopify that load fast and convert, project websites and lead management for real estate, portals for wholesalers and distributors, and apps for customers who order again and again.",
        "Our team is based in Delhi, so we do not pretend to have an office in Andheri or Lower Parel. What we offer instead is a clear, remote process that works well with busy founders and managers: short calls at times that suit you, decisions in writing, and a preview link every week, so you always see where your project stands.",
        "Because we are not paying Mumbai office rents, you get senior attention on your project, and you deal directly with the people building it."
      ],
      summary: [
        "D2C stores, real estate lead systems and B2B portals",
        "Remote from Delhi, same time zone",
        "Calls, video and WhatsApp at times that suit you",
        "Fixed quote and weekly previews",
        "You own the code, data and accounts"
      ]
    },
    areas: ["Andheri", "Bandra Kurla Complex", "Lower Parel", "Powai", "Goregaon", "Malad", "Nariman Point", "Fort", "Thane", "Navi Mumbai"],
    build: {
      title: "What we build for Mumbai businesses",
      intro: "The projects Mumbai companies ask us about most.",
      items: [
        { icon: "shoppingBag", title: "D2C & Shopify stores", text: "Fast stores for fashion, beauty, home and food brands, with UPI, COD, shipping and tracking for your ads.", link: ["E-commerce development", "/ecommerce-website-development"] },
        { icon: "home", title: "Real estate websites & lead CRM", text: "Project microsites, enquiry forms and a CRM that assigns every lead and reminds your sales team to follow up.", link: ["CRM development", "/crm-development"] },
        { icon: "briefcase", title: "B2B & wholesale portals", text: "Dealers and retailers log in to see their prices, place orders and download invoices.", link: ["Web application development", "/web-application-development"] },
        { icon: "smartphone", title: "Customer apps", text: "Ordering, booking and loyalty apps for restaurants, salons, gyms and service brands.", link: ["Mobile app development", "/app-development"] },
        { icon: "whatsapp", title: "WhatsApp automation", text: "Instant replies to enquiries, order updates and reminders on the official WhatsApp API.", link: ["WhatsApp automation", "/whatsapp-business-api-automation"] },
        { icon: "trendingUp", title: "SEO for competitive searches", text: "Content, technical SEO and local pages for one of India's most competitive search markets.", link: ["SEO & digital marketing", "/digital-marketing-seo"] }
      ]
    },
    sectors: {
      title: "Mumbai industries we understand",
      intro: "Every sector sells differently. We plan your site around yours.",
      items: [
        { icon: "shoppingBag", title: "Consumer & D2C brands", text: "Product pages, offers and checkout tuned for mobile shoppers and paid traffic." },
        { icon: "home", title: "Real estate developers & brokers", text: "Project pages, site-visit booking and lead tracking from ads to closing." },
        { icon: "truck", title: "Trading, import & logistics", text: "Catalogues, quote requests, dealer ordering and shipment status for B2B buyers." },
        { icon: "briefcase", title: "Professional services & agencies", text: "Credible company websites, client portals and white-label development for agencies." }
      ]
    },
    faqs: [
      ["Do you have an office in Mumbai?", "No. Our team is based in Delhi and works with Mumbai clients remotely over calls, video meetings and WhatsApp, in the same time zone. You get a written scope, weekly previews and direct access to the people building your project."],
      ["Can you build a Shopify store for my Mumbai brand?", "Yes. We set up or customise Shopify stores with Indian payment gateways, UPI, cash on delivery, shipping integrations, GST invoices and tracking for Google and Meta ads."],
      ["Can you build a lead management system for our real estate projects?", "Yes. We build project websites and a CRM that captures leads from your site, portals and ads, assigns them to sales staff, schedules site visits and sends reminders."],
      ["Do you work with Mumbai agencies on white-label projects?", "Yes. We build websites and apps for agencies under their brand, with clear scopes and NDAs on request."],
      ["How long does a website take?", "A business website usually takes three to six weeks, and an online store four to eight weeks, depending on pages, features and content."],
      ["How do we start?", "Call or WhatsApp us, or send the enquiry form. We will set up a short discovery call and send a written scope with a fixed price."]
    ],
    guides: ["ecommerce-website-development-india", "shopify-vs-custom-website", "real-estate-website-development"]
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    tone: "violet",
    meta: {
      title: "Website & App Development Company in Bengaluru | WebDigiGrow",
      description:
        "Website, app and MVP development for Bengaluru startups and businesses. SaaS products, web apps and extra development capacity. Fixed quotes, weekly builds.",
      keywords: [
        "website development company in Bangalore",
        "app development company in Bangalore",
        "website development company in Bengaluru",
        "MVP development Bangalore",
        "SaaS development company Bangalore",
        "mobile app developers Bengaluru"
      ]
    },
    hero: {
      kicker: "Bengaluru, Karnataka · remote from Delhi",
      h1: "Website & App Development for Bengaluru Startups and Businesses",
      lead:
        "We help Bengaluru founders and companies ship: MVPs and SaaS products, web applications, mobile apps and marketing websites, or extra development capacity for a team that is already stretched. Remote from Delhi, same time zone, fixed scope and weekly builds.",
      whatsapp: "Hello WebDigiGrow, I am in Bengaluru and want to discuss a product or website.",
      board: {
        title: "Bengaluru project room",
        rows: [
          ["Week 1", "Product workshop and scope", "done"],
          ["Week 3", "Clickable prototype tested", "done"],
          ["Week 7", "Beta build on TestFlight", "now"],
          ["Week 10", "Launch to first users", "next"]
        ],
        foot: "Example plan · SaaS MVP, web and mobile"
      },
      note: ["Build 14 ready", "Shared with the founders"]
    },
    facts: [
      ["8–12", "weeks for most MVPs"],
      ["Weekly", "builds you can install and test"],
      ["Fixed", "scope and quote for each release"],
      ["Yours", "code, accounts and IP from day one"]
    ],
    overview: {
      title: "A product team for founders who need to move fast",
      paragraphs: [
        "Bengaluru has more startups and product teams than anywhere else in India, and the bar is high. Investors and early users expect a product that works smoothly from the first demo. At the same time, hiring good engineers takes months, and in-house teams are often busy with the core product.",
        "That is where we fit. For early-stage founders we build MVPs: we cut the scope to the journey that proves the idea, design it properly and ship web and mobile versions in weeks, not quarters. For growing companies we take on clearly defined pieces of work, such as an admin panel, a customer portal, a marketing website or a mobile app, so your team stays focused.",
        "We use the same technology your future hires will know: React and Next.js, React Native or Flutter, Node.js or Python, and PostgreSQL. The code is clean, documented and yours, so it is easy to hand over to an in-house team later.",
        "We are based in Delhi and work remotely, in the same time zone, with shared channels, short calls and weekly builds."
      ],
      summary: [
        "MVPs and SaaS products, web and mobile",
        "Admin panels, portals and internal tools",
        "Extra capacity for busy in-house teams",
        "Modern, widely used technology",
        "NDA on request; your company owns the IP"
      ]
    },
    areas: ["Koramangala", "HSR Layout", "Indiranagar", "Whitefield", "Electronic City", "Outer Ring Road", "JP Nagar", "Hebbal", "Peenya", "Yelahanka"],
    build: {
      title: "What we build for Bengaluru teams",
      intro: "From a first version to the pieces a growing product needs.",
      items: [
        { icon: "rocket", title: "MVPs for startups", text: "A focused first version with sign-up, the core journey, analytics and an admin panel.", link: ["MVP development", "/mvp-development"] },
        { icon: "layout", title: "SaaS & web applications", text: "Multi-tenant products, subscriptions, dashboards and integrations.", link: ["Web application development", "/web-application-development"] },
        { icon: "smartphone", title: "Android & iOS apps", text: "Cross-platform apps with React Native or Flutter, or native when needed.", link: ["Mobile app development", "/app-development"] },
        { icon: "grid", title: "Admin panels & internal tools", text: "Operations, support and finance tools so your team stops living in spreadsheets.", link: ["Dashboard development", "/dashboard-development"] },
        { icon: "globe", title: "Marketing websites", text: "Fast Next.js websites for launches and fundraising, with SEO built in.", link: ["Website development", "/website-development"] },
        { icon: "cpu", title: "AI features", text: "Chatbots, document processing and AI features using models such as OpenAI and Claude.", link: ["AI automation", "/ai-ml-automation"] }
      ]
    },
    sectors: {
      title: "Bengaluru sectors we build for",
      intro: "We have built products for the kinds of companies the city is known for.",
      items: [
        { icon: "rocket", title: "SaaS & B2B startups", text: "Products with onboarding, billing, roles and reporting from the first release." },
        { icon: "heartPulse", title: "Health tech", text: "Booking, patient and clinic tools with careful handling of sensitive data." },
        { icon: "bookOpen", title: "Ed tech", text: "Courses, live classes, quizzes and progress tracking on web and mobile." },
        { icon: "cpu", title: "Manufacturing & engineering", text: "Dashboards, ERP modules and portals for companies in Peenya and beyond." }
      ]
    },
    faqs: [
      ["Do you have an office in Bengaluru?", "No. We are based in Delhi and work with Bengaluru teams remotely, in the same time zone, through shared channels, video calls and weekly builds."],
      ["How long does it take to build an MVP?", "Most MVPs take eight to twelve weeks from the product workshop to launch. A clickable prototype can be ready in two to four weeks."],
      ["Can you work alongside our in-house engineers?", "Yes. We can take a clearly defined module, follow your code standards, use your repository and review process, and hand over cleanly."],
      ["Will our company own the code and IP?", "Yes. Your company owns all code, designs and accounts, and we sign an NDA on request."],
      ["Which technology do you use?", "Usually Next.js and React for web, React Native or Flutter for mobile, Node.js or Python for the backend and PostgreSQL for data. We adapt to your stack when needed."],
      ["Do you help after launch?", "Yes. Many founders keep us as their product team for further releases; others hand the code to their own engineers."]
    ],
    guides: ["mvp-app-development", "saas-product-development", "react-native-vs-flutter-business-app"]
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    tone: "teal",
    meta: {
      title: "Website & App Development Company in Pune | WebDigiGrow",
      description:
        "Website, app and software development for Pune manufacturers, institutes and startups: dealer portals, ERP, admission CRM and apps. Fixed quotes.",
      keywords: [
        "website development company in Pune",
        "app development company in Pune",
        "software development company Pune",
        "web development company Pune",
        "ERP software for manufacturers Pune",
        "mobile app developers Pune"
      ]
    },
    hero: {
      kicker: "Pune, Maharashtra · remote from Delhi",
      h1: "Website, App & Software Development for Pune Businesses",
      lead:
        "We build websites, apps and business software for Pune manufacturers, suppliers, institutes and startups: product catalogues that win enquiries, dealer and order portals, ERP and dashboards, and admission systems. Remote from Delhi, same time zone, fixed quotes.",
      whatsapp: "Hello WebDigiGrow, I have a business in Pune and want to discuss a project.",
      board: {
        title: "Pune project room",
        rows: [
          ["Week 1", "Dealer ordering process mapped", "done"],
          ["Week 3", "Portal screens approved", "done"],
          ["Week 6", "Tally sync tested", "now"],
          ["Week 8", "Rollout to 40 dealers", "next"]
        ],
        foot: "Example plan · dealer portal"
      },
      note: ["Order synced to Tally", "Dispatch notified"]
    },
    facts: [
      ["B2B", "catalogues, portals and ERP for manufacturers"],
      ["Tally", "and ERP integrations for orders and stock"],
      ["Fixed", "written quote before work starts"],
      ["Weekly", "preview links while we build"]
    ],
    overview: {
      title: "Software for Pune's factories, suppliers and institutes",
      paragraphs: [
        "Pune's economy runs on engineering: auto component makers, machine builders and suppliers in Chakan, Pimpri-Chinchwad, Bhosari and Talegaon, alongside IT companies in Hinjewadi and Kharadi and one of India's largest groups of colleges and institutes.",
        "For manufacturers and suppliers, the website is often the first thing an OEM buyer or overseas customer checks. We build catalogue websites that present your capabilities, certifications and products clearly, with quote requests that reach the right person. Behind that, we build the systems that remove paperwork: dealer ordering portals, stock and production dashboards, and ERP modules connected to Tally.",
        "For colleges, schools and coaching institutes, we build admission-focused websites and an enquiry CRM, so every lead from your website, ads and education portals is followed up before the next institute calls them.",
        "We are based in Delhi and work with Pune clients remotely: process mapping over video, a written scope and fixed price, and a working preview every week."
      ],
      summary: [
        "Catalogue websites for manufacturers and exporters",
        "Dealer portals, order apps and ERP modules",
        "Tally and ERP integrations",
        "Admission websites and enquiry CRM",
        "Remote from Delhi, same time zone"
      ]
    },
    areas: ["Chakan", "Pimpri-Chinchwad", "Bhosari", "Talegaon", "Hinjewadi", "Kharadi", "Hadapsar", "Baner", "Wakad", "Shivajinagar"],
    build: {
      title: "What we build for Pune businesses",
      intro: "Practical systems that save time and win orders.",
      items: [
        { icon: "globe", title: "Manufacturer & exporter websites", text: "Capabilities, product ranges, certifications and quote requests for OEM and overseas buyers.", link: ["Manufacturer websites", "/blog/manufacturer-exporter-website"] },
        { icon: "briefcase", title: "Dealer & distributor portals", text: "Dealers see their prices, schemes and credit, place orders and track dispatch.", link: ["Web application development", "/web-application-development"] },
        { icon: "grid", title: "ERP & inventory software", text: "Orders, production, stock and invoices in one system, connected to Tally.", link: ["Custom software", "/custom-software-development"] },
        { icon: "barChart", title: "Factory & sales dashboards", text: "Production, dispatch, collections and sales on one live screen.", link: ["Dashboard development", "/dashboard-development"] },
        { icon: "mapPin", title: "Field sales apps", text: "Visits, orders and attendance for sales teams covering Maharashtra and beyond.", link: ["Field sales tracking app", "/field-sales-tracking-app"] },
        { icon: "bookOpen", title: "Admission websites & CRM", text: "Course pages, enquiry tracking and counsellor follow-ups for institutes.", link: ["CRM for education", "/blog/crm-for-education-institutes"] }
      ]
    },
    sectors: {
      title: "Pune industries we understand",
      intro: "We map your process first, then build around it.",
      items: [
        { icon: "cpu", title: "Auto components & engineering", text: "Catalogues, RFQ handling, dealer ordering and production visibility." },
        { icon: "truck", title: "Distributors & suppliers", text: "Order booking, stock, schemes and collections across a dealer network." },
        { icon: "bookOpen", title: "Colleges & institutes", text: "Admissions, enquiry CRM, student portals and learning apps." },
        { icon: "rocket", title: "IT services & startups", text: "Product MVPs, company websites and extra development capacity." }
      ]
    },
    faqs: [
      ["Do you have an office in Pune?", "No. Our team is in Delhi and works with Pune clients remotely through video calls, WhatsApp and weekly preview links, in the same time zone."],
      ["Can you build a dealer ordering portal for our company?", "Yes. Dealers log in to see their prices, schemes and credit limits, place orders and track dispatch. Orders can flow into Tally or your ERP."],
      ["Can your software connect to Tally?", "Yes. We connect to Tally for customers, items, orders and invoices, so your team does not type the same data twice."],
      ["Can you make our website suitable for overseas buyers?", "Yes. We build export-ready websites in clear English, with capabilities, certifications, product data and quote requests, and can add other languages."],
      ["Do you build admission CRMs for institutes?", "Yes. We capture enquiries from your website, ads and portals, assign them to counsellors and track every follow-up until admission."],
      ["How do we start?", "Call or WhatsApp us. We will map your process on a video call and send a written scope with a fixed price."]
    ],
    guides: ["erp-software-for-manufacturing-sme", "manufacturer-exporter-website", "crm-for-education-institutes"]
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    tone: "green",
    meta: {
      title: "Website & App Development Company in Hyderabad | WebDigiGrow",
      description:
        "Website, app and software development for Hyderabad clinics, pharma distributors, real estate firms and startups. Delhi-based team, fixed quotes.",
      keywords: [
        "website development company in Hyderabad",
        "app development company in Hyderabad",
        "web development company Hyderabad",
        "software development company Hyderabad",
        "clinic software Hyderabad",
        "mobile app developers Hyderabad"
      ]
    },
    hero: {
      kicker: "Hyderabad, Telangana · remote from Delhi",
      h1: "Website & App Development for Hyderabad Businesses",
      lead:
        "We build websites, apps and business software for Hyderabad clinics and hospitals, pharma distributors, real estate firms and startups. Planned with you over video and WhatsApp from our Delhi team, in the same time zone, with a fixed quote and weekly previews.",
      whatsapp: "Hello WebDigiGrow, I have a business in Hyderabad and want to discuss a project.",
      board: {
        title: "Hyderabad project room",
        rows: [
          ["Week 1", "Clinic workflow study", "done"],
          ["Week 3", "Booking and queue screens", "done"],
          ["Week 6", "WhatsApp reminders live", "now"],
          ["Week 8", "Staff training and go-live", "next"]
        ],
        foot: "Example plan · clinic software"
      },
      note: ["Reminder sent", "Tomorrow 10:30 · confirmed"]
    },
    facts: [
      ["Healthcare", "clinic software and patient apps"],
      ["B2B", "ordering apps for distributors"],
      ["Fixed", "written quote before work starts"],
      ["Weekly", "preview links while we build"]
    ],
    overview: {
      title: "Websites and software for Hyderabad's healthcare, pharma and property businesses",
      paragraphs: [
        "Hyderabad combines a large healthcare sector, a strong pharma and life sciences industry, a booming property market and a growing community of technology companies around HITEC City and Gachibowli. Each of these needs more than a brochure website.",
        "For clinics and diagnostic centres, we build online booking, queue management, patient records, billing and WhatsApp reminders that cut no-shows. For pharma and medical distributors, we build ordering apps and portals where chemists and hospitals see their prices, schemes and order history. For real estate developers and brokers, we build project websites and lead CRMs that track every enquiry to a site visit.",
        "For startups and IT companies, we build MVPs, SaaS products and marketing websites, or take on defined modules when your own team is busy.",
        "Our team is in Delhi. We work with Hyderabad clients remotely, in the same time zone, and keep you involved with short calls and weekly preview links."
      ],
      summary: [
        "Clinic management software and patient apps",
        "Ordering apps and portals for distributors",
        "Real estate websites and lead CRM",
        "MVPs and SaaS for startups",
        "Remote from Delhi, same time zone"
      ]
    },
    areas: ["HITEC City", "Gachibowli", "Madhapur", "Kondapur", "Banjara Hills", "Jubilee Hills", "Kukatpally", "Secunderabad", "Begumpet", "Ameerpet"],
    build: {
      title: "What we build for Hyderabad businesses",
      intro: "Systems that bring customers and take work off your team.",
      items: [
        { icon: "heartPulse", title: "Clinic management software", text: "Appointments, queue, records, prescriptions, billing and WhatsApp reminders.", link: ["Clinic management software", "/clinic-management-software"] },
        { icon: "cart", title: "Distributor ordering apps", text: "Chemists, hospitals and retailers order from your catalogue with their own prices and schemes.", link: ["Web application development", "/web-application-development"] },
        { icon: "home", title: "Real estate websites & CRM", text: "Project pages, site-visit booking and lead tracking for developers and brokers.", link: ["CRM development", "/crm-development"] },
        { icon: "smartphone", title: "Patient & customer apps", text: "Booking, reports, payments and reminders on Android and iPhone.", link: ["Mobile app development", "/app-development"] },
        { icon: "rocket", title: "MVPs & SaaS", text: "First versions and products for founders around HITEC City and beyond.", link: ["MVP development", "/mvp-development"] },
        { icon: "trendingUp", title: "Local SEO", text: "Rank for searches like clinics, labs and services near patients and buyers.", link: ["SEO & digital marketing", "/digital-marketing-seo"] }
      ]
    },
    sectors: {
      title: "Hyderabad sectors we build for",
      intro: "We plan around how your customers book, order and decide.",
      items: [
        { icon: "heartPulse", title: "Clinics & diagnostics", text: "Booking, records and reminders that keep the front desk calm." },
        { icon: "truck", title: "Pharma & medical distribution", text: "Order booking, schemes, stock and collections for a network of buyers." },
        { icon: "home", title: "Real estate", text: "Project microsites, lead capture and sales follow-up." },
        { icon: "rocket", title: "Startups & IT companies", text: "MVPs, SaaS products and websites built to grow." }
      ]
    },
    faqs: [
      ["Do you have an office in Hyderabad?", "No. Our team is based in Delhi and works with Hyderabad clients remotely through video calls, WhatsApp and weekly preview links, in the same time zone."],
      ["Can you build clinic management software for our practice?", "Yes. We build appointment booking, queue, patient records, prescriptions, billing and WhatsApp reminders around how your clinic works."],
      ["Can you build an ordering app for our pharma distribution business?", "Yes. Chemists and hospitals can order from your catalogue with their own prices, schemes and credit limits, and orders can reach your billing software automatically."],
      ["Is patient data kept secure?", "Yes. We use role-based access, encrypted connections, audit logs and backups, and host on servers you control."],
      ["Can the website be in Telugu as well as English?", "Yes. We build multilingual websites with proper fonts and SEO for each language."],
      ["How do we start?", "Call or WhatsApp us. After a short discovery call we send a written scope with a fixed price and timeline."]
    ],
    guides: ["clinic-management-software", "healthcare-app-development-india", "best-crm-for-real-estate-india"]
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    tone: "orange",
    meta: {
      title: "Website & App Development Company in Chennai | WebDigiGrow",
      description:
        "Website, app and software development for Chennai manufacturers, hospitals, exporters and SaaS startups. Delhi-based team, same time zone, fixed quotes.",
      keywords: [
        "website development company in Chennai",
        "app development company in Chennai",
        "web development company Chennai",
        "software development company Chennai",
        "ERP software Chennai",
        "mobile app developers Chennai"
      ]
    },
    hero: {
      kicker: "Chennai, Tamil Nadu · remote from Delhi",
      h1: "Website, App & Software Development for Chennai Businesses",
      lead:
        "We build websites, apps and business software for Chennai manufacturers and suppliers, hospitals and clinics, exporters and SaaS startups. Remote from our Delhi team, in the same time zone, with a written scope, a fixed quote and a preview every week.",
      whatsapp: "Hello WebDigiGrow, I have a business in Chennai and want to discuss a project.",
      board: {
        title: "Chennai project room",
        rows: [
          ["Week 1", "Production data sources reviewed", "done"],
          ["Week 2", "Dashboard KPIs agreed", "done"],
          ["Week 4", "Plant and dispatch views live", "now"],
          ["Week 6", "Daily WhatsApp summary", "next"]
        ],
        foot: "Example plan · factory dashboard"
      },
      note: ["Data refreshed", "Plant 2 · dispatch on time"]
    },
    facts: [
      ["Factory", "dashboards, ERP and supplier portals"],
      ["Export", "ready websites for overseas buyers"],
      ["Fixed", "written quote before work starts"],
      ["Weekly", "preview links while we build"]
    ],
    overview: {
      title: "Software and websites for Chennai's makers, hospitals and product companies",
      paragraphs: [
        "Chennai is one of India's great manufacturing cities, with automotive plants and their suppliers around Oragadam, Sriperumbudur and Ambattur. It is also a major healthcare destination, a base for exporters, and home to a strong community of SaaS product companies along OMR.",
        "For manufacturers and suppliers, we build the systems that replace spreadsheets and phone calls: production and dispatch dashboards, ERP modules for orders and inventory, supplier and dealer portals, and websites that present your capabilities to OEMs and overseas buyers.",
        "For hospitals and clinics, including those serving patients from other states and countries, we build websites with clear treatment information, enquiry handling in several languages, appointment booking and patient apps.",
        "For SaaS founders and product teams, we build MVPs, customer portals and marketing websites, or take on defined modules. We are based in Delhi and work remotely, in the same time zone, with short calls and weekly previews."
      ],
      summary: [
        "Factory dashboards, ERP and supplier portals",
        "Export-ready catalogue websites",
        "Hospital websites, booking and patient apps",
        "MVPs and SaaS modules",
        "Remote from Delhi, same time zone"
      ]
    },
    areas: ["OMR", "Guindy", "T. Nagar", "Anna Nagar", "Velachery", "Ambattur", "Adyar", "Porur", "Oragadam", "Sriperumbudur"],
    build: {
      title: "What we build for Chennai businesses",
      intro: "From the shop floor to the patient's phone.",
      items: [
        { icon: "barChart", title: "Factory & dispatch dashboards", text: "Production, quality, dispatch and collections on one live screen.", link: ["Dashboard development", "/dashboard-development"] },
        { icon: "grid", title: "ERP & inventory systems", text: "Orders, stock, production planning and invoices, connected to Tally.", link: ["Custom software", "/custom-software-development"] },
        { icon: "globe", title: "Export & manufacturer websites", text: "Capabilities, certifications and product data presented clearly to overseas buyers.", link: ["Manufacturer websites", "/blog/manufacturer-exporter-website"] },
        { icon: "heartPulse", title: "Hospital & clinic systems", text: "Treatment pages, international enquiries, booking and patient apps.", link: ["Clinic management software", "/clinic-management-software"] },
        { icon: "rocket", title: "SaaS MVPs & modules", text: "First versions, portals and admin tools for product companies.", link: ["Web application development", "/web-application-development"] },
        { icon: "mapPin", title: "Field service apps", text: "Jobs, visits, photos and sign-offs for service and installation teams.", link: ["Field sales tracking app", "/field-sales-tracking-app"] }
      ]
    },
    sectors: {
      title: "Chennai sectors we build for",
      intro: "We learn your process before we write any code.",
      items: [
        { icon: "cpu", title: "Automotive & engineering suppliers", text: "Visibility from order to dispatch, and websites that win OEM enquiries." },
        { icon: "heartPulse", title: "Hospitals & clinics", text: "Clear information, multilingual enquiries and smooth booking." },
        { icon: "plane", title: "Exporters", text: "Catalogues, quote requests and buyer portals for international customers." },
        { icon: "rocket", title: "SaaS & product companies", text: "MVPs, portals and extra capacity for busy product teams." }
      ]
    },
    faqs: [
      ["Do you have an office in Chennai?", "No. Our team is based in Delhi and works with Chennai clients remotely through video calls, WhatsApp and weekly preview links, in the same time zone."],
      ["Can you build a production dashboard for our factory?", "Yes. We connect your ERP, Tally, spreadsheets or machine data and show production, quality, dispatch and collections on one screen, with daily summaries."],
      ["Can our website handle enquiries from international patients?", "Yes. We build treatment pages, enquiry forms and WhatsApp flows in several languages, and route each enquiry to the right coordinator."],
      ["Can the website be in Tamil as well as English?", "Yes. We build multilingual websites with proper fonts and SEO for each language."],
      ["Do you work with SaaS companies on defined modules?", "Yes. We can take a module, follow your code standards and repository process, and hand over cleanly to your team."],
      ["How do we start?", "Call or WhatsApp us. After a discovery call we send a written scope with a fixed price and timeline."]
    ],
    guides: ["business-dashboard-development", "erp-software-for-manufacturing-sme", "healthcare-app-development-india"]
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    tone: "pink",
    meta: {
      title: "Website & App Development Company in Jaipur | WebDigiGrow",
      description:
        "Website and app development for Jaipur hotels, jewellers, handicraft exporters and tour operators: direct booking, catalogues and online stores. Fixed quotes.",
      keywords: [
        "website development company in Jaipur",
        "app development company in Jaipur",
        "web development company Jaipur",
        "hotel booking website development Jaipur",
        "jewellery website development",
        "website designer Jaipur"
      ]
    },
    hero: {
      kicker: "Jaipur, Rajasthan · remote from Delhi",
      h1: "Website & App Development for Jaipur Businesses",
      lead:
        "We build websites, booking systems, online stores and apps for Jaipur hotels and tour operators, jewellers, handicraft and textile exporters, and local businesses. Our Delhi team works with you over calls and WhatsApp, with a fixed quote and weekly previews.",
      whatsapp: "Hello WebDigiGrow, I have a business in Jaipur and want to discuss a project.",
      board: {
        title: "Jaipur project room",
        rows: [
          ["Week 1", "Rooms, rates and photos collected", "done"],
          ["Week 3", "Website design approved", "done"],
          ["Week 5", "Direct booking and payments", "now"],
          ["Week 6", "Google Hotel listing linked", "next"]
        ],
        foot: "Example plan · hotel booking website"
      },
      note: ["New direct booking", "2 nights · paid online"]
    },
    facts: [
      ["Direct", "bookings that save OTA commission"],
      ["Export", "catalogues for overseas buyers"],
      ["Fixed", "written quote before work starts"],
      ["Weekly", "preview links while we build"]
    ],
    overview: {
      title: "Websites that bring guests, buyers and orders to Jaipur businesses",
      paragraphs: [
        "Jaipur's businesses sell to the world. Heritage hotels and tour operators host guests from across India and abroad, jewellers and gem traders serve buyers who expect trust and detail, and handicraft, textile and block-print exporters ship to stores in Europe and America. For all of them, the website is often the first and most important impression.",
        "For hotels, homestays and tour operators, we build fast, photo-rich websites with direct booking and online payment, so more guests book with you rather than through travel portals that charge commission. For jewellers, we build catalogues and online stores with clear product details, certificates and enquiry or appointment flows. For exporters, we build B2B catalogues and quote requests in clear English and other languages.",
        "Local businesses, from clinics and schools to showrooms and restaurants, get mobile-first websites, Google Business Profile support and WhatsApp enquiry buttons.",
        "Our team is based in Delhi and works with Jaipur clients remotely, with short calls and weekly preview links."
      ],
      summary: [
        "Hotel and tour websites with direct booking",
        "Jewellery catalogues and online stores",
        "Export catalogues for handicrafts and textiles",
        "Multilingual websites for overseas guests and buyers",
        "Remote from Delhi, same time zone"
      ]
    },
    areas: ["C-Scheme", "MI Road", "Johari Bazaar", "Malviya Nagar", "Vaishali Nagar", "Mansarovar", "Tonk Road", "Sitapura", "Sanganer", "Raja Park"],
    build: {
      title: "What we build for Jaipur businesses",
      intro: "Projects that bring direct bookings, enquiries and orders.",
      items: [
        { icon: "home", title: "Hotel & homestay websites", text: "Rooms, photos, reviews and direct booking with online payment and confirmation emails.", link: ["Online booking systems", "/blog/online-booking-system"] },
        { icon: "plane", title: "Tour & travel booking", text: "Tour packages, departures, enquiries and payments for operators and travel agents.", link: ["Web application development", "/web-application-development"] },
        { icon: "award", title: "Jewellery catalogues & stores", text: "Detailed product pages, certificates, enquiry and appointment booking, or full online sales.", link: ["E-commerce development", "/ecommerce-website-development"] },
        { icon: "shoppingBag", title: "Handicraft & textile export sites", text: "B2B catalogues, minimum orders and quote requests for international buyers.", link: ["Manufacturer & exporter websites", "/blog/manufacturer-exporter-website"] },
        { icon: "globe", title: "Multilingual websites", text: "English, Hindi and international languages for guests and buyers abroad.", link: ["Multilingual websites", "/blog/multilingual-website-hindi-english"] },
        { icon: "trendingUp", title: "Local SEO & Google profile", text: "Rank in Jaipur searches and Google Maps for your area and services.", link: ["SEO & digital marketing", "/digital-marketing-seo"] }
      ]
    },
    sectors: {
      title: "Jaipur sectors we understand",
      intro: "We design around how your guests and buyers decide.",
      items: [
        { icon: "home", title: "Hotels, havelis & homestays", text: "Beautiful, fast pages and booking that works on any phone." },
        { icon: "award", title: "Jewellers & gem traders", text: "Trust, detail and a smooth path from browsing to appointment or purchase." },
        { icon: "scissors", title: "Handicrafts, textiles & block print", text: "Catalogues and quote requests that work for overseas buyers." },
        { icon: "plane", title: "Tour operators & travel agents", text: "Packages, availability, enquiries and payments in one place." }
      ]
    },
    faqs: [
      ["Do you have an office in Jaipur?", "No. Our team is based in Delhi and works with Jaipur clients remotely through calls, video meetings and WhatsApp, with weekly preview links."],
      ["Can our hotel take direct bookings on our own website?", "Yes. We build booking with room types, rates, availability, online payment and confirmations, so more guests book directly instead of through commission-based portals."],
      ["Can you build a jewellery website with certificates and product details?", "Yes. We build catalogues and stores with detailed product data, certificate information, enquiry or appointment booking, and secure online payment if you sell online."],
      ["Can you build an export catalogue for our handicrafts?", "Yes. We build B2B catalogues with product ranges, minimum order details and quote requests, in English and other languages for international buyers."],
      ["Can our website be in other languages for foreign guests?", "Yes. We build multilingual websites with proper translation workflows and SEO for each language."],
      ["How do we start?", "Call or WhatsApp us. After a short discovery call we send a written scope with a fixed price and timeline."]
    ],
    guides: ["online-booking-system", "manufacturer-exporter-website", "multilingual-website-hindi-english"]
  }
];

export function getIndiaCity(slug) {
  return indiaCities.find((c) => c.slug === slug);
}
