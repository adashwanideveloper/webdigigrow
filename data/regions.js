// International pages: a hub for clients outside India and one page per
// target country, each with its own time-zone fit, compliance needs, typical
// projects and questions.
//
// India time is UTC+5:30, without daylight saving.

export const HUB_PATH = "/offshore-development-india";
export const regionPath = (slug) => `/web-app-development-${slug}`;

// Ways to work with us, shown on the hub and every country page.
export const models = [
  {
    icon: "target",
    tone: "blue",
    title: "Fixed-price project",
    text: "A written scope, a fixed quote and milestone payments. Best for websites, apps and MVPs with a clear brief.",
    points: ["Written scope & timeline", "Pay by milestone", "Weekly preview link"]
  },
  {
    icon: "users",
    tone: "green",
    title: "Dedicated developer or team",
    text: "Developers who work on your product every day, in your tools, and report to you. Best for ongoing products.",
    points: ["Monthly engagement", "Your Slack, Jira or Trello", "Daily updates"]
  },
  {
    icon: "briefcase",
    tone: "violet",
    title: "White-label for agencies",
    text: "We design and build under your brand for your clients. You keep the client relationship; we stay invisible.",
    points: ["NDA before you share details", "Your brand on every file", "Clean handover"]
  }
];

export const regions = [
  {
    slug: "usa",
    name: "the USA",
    short: "USA",
    code: "US",
    zones: [
      { city: "New York", tz: "America/New_York", std: -300 },
      { city: "Los Angeles", tz: "America/Los_Angeles", std: -480 }
    ],
    metaTitle: "Offshore Web & App Development for US Businesses | WebDigiGrow",
    metaDescription:
      "Outsource website, mobile app and software development to a team in India. Fixed quotes, weekly previews and updates ready when your US workday starts.",
    keywords: [
      "offshore web development company for US businesses",
      "outsource app development to India from USA",
      "hire Indian developers USA",
      "offshore mobile app development company",
      "white label web development USA"
    ],
    heading: "Website & app development for US businesses",
    intro:
      "Startups, agencies and small businesses across the United States work with offshore teams to build more for their budget. We design and build websites, Android and iOS apps and custom software from India, with a written plan, weekly previews and a clear point of contact.",
    timeFit:
      "Our working day ends as yours begins. We work async: you send feedback in your afternoon, we build overnight, and a written update and preview link are waiting in your inbox the next morning. We agree a regular video call slot that suits both time zones.",
    story: [
      "Hiring developers locally in the US is expensive and slow. Many founders and agencies instead work with a reliable offshore partner for the build, and keep strategy, sales and design decisions in-house.",
      "We make that easy: one person manages your project from start to finish, every phase is written down before work begins, and you see working software every week, not only at the end. You own the code, the accounts and the documentation."
    ],
    compliance: [
      { icon: "users", title: "ADA & WCAG accessibility", text: "We build to WCAG 2.2 AA so your site works with screen readers and keyboards, which lowers ADA risk." },
      { icon: "lock", title: "Privacy choices", text: "Privacy pages and cookie choices that support US state privacy laws like the CCPA and CPRA." },
      { icon: "key", title: "Secure payments", text: "Card payments through Stripe or PayPal, so card data never touches your server." }
    ],
    projects: [
      { icon: "rocket", tone: "blue", title: "Startup MVPs", text: "A focused first version of your web or mobile app, with an admin panel and API, ready to show investors and users." },
      { icon: "briefcase", tone: "violet", title: "Agency overflow", text: "White-label websites, landing pages and apps built to your agency's standards when your team is at capacity." },
      { icon: "cart", tone: "orange", title: "E-commerce stores", text: "Shopify, WooCommerce and custom stores with fast pages, clean checkout and the apps your store needs." },
      { icon: "layers", tone: "teal", title: "Internal tools & CRM", text: "Dashboards, portals and CRMs that replace spreadsheets and connect to the tools your team already uses." }
    ],
    faqs: [
      [
        "How do you handle the time difference with the US?",
        "We work async. You leave feedback during your day, we build during ours, and a written update with a preview link is in your inbox when you start the next morning. We also agree a regular video call that suits both time zones."
      ],
      [
        "Who owns the code and accounts?",
        "You do. Domains, hosting, app store accounts and the source code are set up in your name or handed over at the end, with documentation."
      ],
      [
        "Can you sign an NDA before we share our idea?",
        "Yes. We are happy to sign a non-disclosure agreement before you share details of your product or your clients."
      ],
      [
        "How do payments work for US clients?",
        "Fixed-price projects are paid by milestone, so you only pay as work is delivered and approved. Dedicated developers are billed monthly. Your quote sets out the currency and payment schedule."
      ]
    ]
  },
  {
    slug: "uk",
    name: "the UK",
    short: "UK",
    code: "GB",
    zones: [{ city: "London", tz: "Europe/London", std: 0 }],
    metaTitle: "Website & App Development for UK Businesses | WebDigiGrow",
    metaDescription:
      "Outsource website, app and software development to a team in India with 4–5 hours of overlap with UK working hours. UK GDPR-ready builds and fixed quotes.",
    keywords: [
      "offshore web development company UK",
      "outsource website development to India from UK",
      "app development company for UK businesses",
      "hire developers in India UK",
      "white label web development UK"
    ],
    heading: "Website & app development for UK businesses",
    intro:
      "UK businesses and agencies work with us for fast websites, Android and iOS apps and custom software, built in India with a good overlap with your working day. You get a written plan, weekly previews and builds that respect UK GDPR from the start.",
    timeFit:
      "Your morning overlaps with our afternoon: around four to five hours of shared working time every day, depending on British Summer Time. That leaves room for live calls and quick answers, with work continuing after you log off.",
    story: [
      "Many UK firms find local development rates hard to justify for every project. Working with a reliable team in India lets you build more, faster, while keeping a clear process and direct communication.",
      "We work in plain English, in your tools, with one person responsible for your project. Every phase is written down, you see progress every week, and you own the code and accounts at the end."
    ],
    compliance: [
      { icon: "lock", title: "UK GDPR & PECR", text: "Cookie consent that loads analytics only after a visitor agrees, plus clear privacy pages." },
      { icon: "users", title: "Accessibility", text: "WCAG 2.2 AA builds that help you meet the Equality Act and public-sector accessibility expectations." },
      { icon: "key", title: "Payments & accounting", text: "Stripe, PayPal and GoCardless payments, and integrations with tools like Xero or QuickBooks." }
    ],
    projects: [
      { icon: "briefcase", tone: "violet", title: "White-label for agencies", text: "Design-to-build support for UK agencies, delivered under your brand and to your standards." },
      { icon: "globe", tone: "blue", title: "Business websites", text: "Fast, SEO-ready websites for professional services, trades, clinics and local businesses." },
      { icon: "smartphone", tone: "green", title: "Booking & ordering apps", text: "Android and iOS apps for bookings, orders, memberships and loyalty, with an admin panel." },
      { icon: "layers", tone: "teal", title: "Portals & internal tools", text: "Client portals, dashboards and CRMs that replace spreadsheets and email chains." }
    ],
    faqs: [
      [
        "How much working time overlaps with the UK?",
        "Around four to five hours a day. Our afternoon in India is your morning in the UK, which leaves time for calls and quick decisions every working day."
      ],
      [
        "Are your websites UK GDPR compliant?",
        "We build with UK GDPR and PECR in mind: analytics only loads after consent, forms collect only what is needed, and we add clear privacy and cookie pages. Your own policies and processes remain your responsibility, and we are happy to work with your advisers."
      ],
      [
        "Can you work white-label for our agency?",
        "Yes. We build under your brand, sign an NDA if you need one and never contact your clients directly unless you ask us to."
      ],
      [
        "How do payments work for UK clients?",
        "Fixed-price projects are paid by milestone as work is approved; dedicated developers are billed monthly. Your quote sets out the currency and schedule."
      ]
    ]
  },
  {
    slug: "germany",
    name: "Germany",
    short: "Germany",
    code: "DE",
    zones: [{ city: "Berlin", tz: "Europe/Berlin", std: 60 }],
    metaTitle: "Web & App Development for German Businesses | WebDigiGrow",
    metaDescription:
      "Offshore website, app and software development for companies in Germany and the EU. GDPR (DSGVO)-ready builds, 5–6 hours of overlap and fixed quotes.",
    keywords: [
      "offshore software development Germany",
      "outsource web development to India from Germany",
      "app development company for German businesses",
      "Webentwicklung Outsourcing Indien",
      "App Entwicklung Indien"
    ],
    heading: "Website & app development for businesses in Germany",
    intro:
      "German startups, Mittelstand companies and agencies work with us when they need more development capacity. We build websites, apps and business software with GDPR (DSGVO) and accessibility requirements in mind, and with five to six hours of overlap with your working day.",
    timeFit:
      "Central European time and India time overlap well: from your early morning until mid-afternoon, around five to six hours a day depending on summer time. Calls, reviews and quick decisions fit easily into your normal day.",
    story: [
      "Finding developers in Germany is hard and expensive, and many companies wait months to start a project. An experienced offshore team can start quickly, follow a clear written plan and deliver to the quality you expect.",
      "We work in English, document every phase and share a preview every week. Multilingual sites with German and English versions are no problem: you supply or approve the German text, and we build the structure, SEO and language switching."
    ],
    compliance: [
      { icon: "lock", title: "GDPR (DSGVO) & TDDDG", text: "Consent-based cookies, minimal data collection, Impressum and Datenschutzerklärung pages, and EU hosting on request." },
      { icon: "users", title: "European Accessibility Act", text: "Accessible builds to WCAG 2.2 AA, which online shops and many services in Germany now need under the BFSG." },
      { icon: "key", title: "Payments & invoicing", text: "Stripe, PayPal and SEPA payments, and integrations with tools like DATEV, lexoffice or your ERP." }
    ],
    projects: [
      { icon: "rocket", tone: "blue", title: "Startup products", text: "MVPs, SaaS dashboards and mobile apps for startups in Berlin, Munich, Hamburg and beyond." },
      { icon: "truck", tone: "teal", title: "Mittelstand & industry", text: "Product catalogues, dealer portals and internal tools that replace spreadsheets and paper processes." },
      { icon: "briefcase", tone: "violet", title: "Agency partner", text: "White-label development for German agencies, delivered under your brand." },
      { icon: "cart", tone: "orange", title: "Online shops", text: "Shopify, WooCommerce and custom shops with accessible checkout and multilingual product pages." }
    ],
    faqs: [
      [
        "Do you build GDPR (DSGVO) compliant websites?",
        "We build with GDPR in mind: analytics and other cookies only load after consent, forms collect only what is needed, and we add Impressum and privacy pages with your content. Legal texts should be checked by your own adviser."
      ],
      [
        "Can you build the website in German?",
        "Yes. We build multilingual websites with German and English versions, language switching and correct SEO tags. You supply or approve the German text so it reads naturally."
      ],
      [
        "Can the website be hosted in the EU?",
        "Yes. We can host your website on servers in Germany or elsewhere in the EU, or on your company's existing infrastructure."
      ],
      [
        "How much working time overlaps with Germany?",
        "Around five to six hours a day, from your morning until mid-afternoon. That is plenty of time for calls, reviews and quick decisions."
      ]
    ]
  },
  {
    slug: "canada",
    name: "Canada",
    short: "Canada",
    code: "CA",
    zones: [
      { city: "Toronto", tz: "America/Toronto", std: -300 },
      { city: "Vancouver", tz: "America/Vancouver", std: -480 }
    ],
    metaTitle: "Web & App Development for Canadian Businesses | WebDigiGrow",
    metaDescription:
      "Outsource websites, mobile apps and custom software to a team in India. PIPEDA-aware, bilingual-ready builds, fixed quotes and updates every morning.",
    keywords: [
      "offshore web development company Canada",
      "outsource app development to India from Canada",
      "hire Indian developers Canada",
      "website development for Canadian businesses",
      "white label web development Canada"
    ],
    heading: "Website & app development for Canadian businesses",
    intro:
      "Canadian startups, agencies and small businesses work with us to build websites, Android and iOS apps and custom software for their budget. You get a written plan, weekly previews and updates waiting when your day starts.",
    timeFit:
      "Like the US, Canada's working day starts as ours ends. We work async with written updates and preview links each morning, and agree a regular video call slot that suits both time zones.",
    story: [
      "Canadian businesses compete with US-sized budgets but often have smaller teams. A dependable offshore partner lets you launch and improve products without growing payroll.",
      "We plan every project in writing, share working software every week and hand over the code, accounts and documentation. English and French versions of your site are built in from the start when you need them."
    ],
    compliance: [
      { icon: "lock", title: "PIPEDA & Quebec Law 25", text: "Consent-based analytics, clear privacy pages and forms that collect only what is needed." },
      { icon: "users", title: "AODA accessibility", text: "WCAG 2.x AA builds that help Ontario organisations meet accessibility requirements." },
      { icon: "globe", title: "English & French", text: "Bilingual sites with language switching and the right SEO tags; you supply or approve the French text." }
    ],
    projects: [
      { icon: "rocket", tone: "blue", title: "Startup MVPs", text: "Web and mobile MVPs with an admin panel and API, built to grow after launch." },
      { icon: "briefcase", tone: "violet", title: "Agency overflow", text: "White-label design and development for Canadian agencies." },
      { icon: "globe", tone: "green", title: "Service business websites", text: "Fast, SEO-ready websites for clinics, trades, real estate and professional services." },
      { icon: "layers", tone: "teal", title: "Portals & CRM", text: "Client portals, booking systems and CRMs connected to the tools you use." }
    ],
    faqs: [
      [
        "How do you work across the time difference with Canada?",
        "We work async: you send feedback during your day, we build during ours, and a written update with a preview link is ready the next morning. We also schedule a regular call that suits both sides."
      ],
      [
        "Can you build bilingual English and French websites?",
        "Yes. We build the language structure, switching and SEO tags. You supply or approve the French text so it reads naturally."
      ],
      [
        "Who owns the work?",
        "You do. The source code, domains, hosting and app store accounts are yours, with documentation at handover."
      ],
      [
        "How do payments work for Canadian clients?",
        "Fixed-price projects are paid by milestone as work is approved; dedicated developers are billed monthly. Your quote sets out the currency and schedule."
      ]
    ]
  },
  {
    slug: "australia",
    name: "Australia",
    short: "Australia",
    code: "AU",
    zones: [
      { city: "Sydney", tz: "Australia/Sydney", std: 600 },
      { city: "Perth", tz: "Australia/Perth", std: 480 }
    ],
    metaTitle: "Web & App Development for Australian Businesses | WebDigiGrow",
    metaDescription:
      "Outsource websites, mobile apps and software to a team in India with shared afternoon hours. Fixed quotes, weekly previews and Australian Privacy Act-aware builds.",
    keywords: [
      "offshore web development company Australia",
      "outsource app development to India from Australia",
      "hire Indian developers Australia",
      "website development for Australian businesses",
      "white label web development Australia"
    ],
    heading: "Website & app development for Australian businesses",
    intro:
      "Australian businesses and agencies work with us for websites, Android and iOS apps and custom software, built in India with shared working hours every afternoon. You get a written plan, weekly previews and a clear point of contact.",
    timeFit:
      "Our morning is your afternoon: around two to four hours of shared time on the east coast and more in Perth, depending on daylight saving. Enough for calls and same-day answers, with work continuing into your evening.",
    story: [
      "Australian development rates are among the highest in the world, which makes many good ideas hard to fund. A reliable offshore partner can build the same quality for a more realistic budget.",
      "We work in plain English, document every phase before work starts and share working software every week. You own the code, accounts and documentation at the end."
    ],
    compliance: [
      { icon: "lock", title: "Privacy Act & APPs", text: "Clear privacy pages, consent-based analytics and forms that collect only what is needed." },
      { icon: "users", title: "Accessibility", text: "WCAG 2.2 AA builds that help you meet Disability Discrimination Act expectations." },
      { icon: "key", title: "Payments", text: "Stripe, PayPal and local payment options, with invoices and receipts handled correctly." }
    ],
    projects: [
      { icon: "globe", tone: "blue", title: "Trade & service websites", text: "Fast, SEO-ready websites for trades, clinics and professional services that bring in calls." },
      { icon: "smartphone", tone: "green", title: "Booking apps", text: "Android and iOS apps for bookings, memberships and orders, with an admin panel." },
      { icon: "briefcase", tone: "violet", title: "Agency partner", text: "White-label development for Australian agencies at capacity." },
      { icon: "layers", tone: "teal", title: "Internal tools", text: "Dashboards, job management tools and CRMs that replace spreadsheets." }
    ],
    faqs: [
      [
        "How much working time overlaps with Australia?",
        "Our morning overlaps with your afternoon: around two to four hours a day on the east coast, depending on daylight saving, and more for Perth."
      ],
      [
        "Who owns the code and accounts?",
        "You do. Source code, domains, hosting and app store accounts are in your name or handed over with documentation."
      ],
      [
        "Can you work with our agency under our brand?",
        "Yes. We work white-label, sign an NDA if needed and never contact your clients unless you ask us to."
      ],
      [
        "How do payments work for Australian clients?",
        "Fixed-price projects are paid by milestone as work is approved; dedicated developers are billed monthly. Your quote sets out the currency and schedule."
      ]
    ]
  },
  {
    slug: "uae",
    name: "the UAE",
    short: "UAE",
    code: "AE",
    zones: [{ city: "Dubai", tz: "Asia/Dubai", std: 240 }],
    metaTitle: "Website & App Development for UAE Businesses | WebDigiGrow",
    metaDescription:
      "Website, mobile app and software development for businesses in Dubai, Abu Dhabi and the UAE. Arabic and English, 8+ hours of overlap and fixed quotes.",
    keywords: [
      "website development company for Dubai businesses",
      "app development company UAE",
      "outsource web development to India from Dubai",
      "Arabic English website development",
      "mobile app developers for UAE"
    ],
    heading: "Website & app development for businesses in the UAE",
    intro:
      "Businesses in Dubai, Abu Dhabi and Sharjah work with us for websites, Android and iOS apps and custom software. With almost the same working day as yours, you get fast answers, live calls whenever you need them and a written plan from start to finish.",
    timeFit:
      "The UAE is just 90 minutes behind India, so our working days overlap for around eight hours. Calls, reviews and quick changes happen the same day, just like working with a local team.",
    story: [
      "The UAE market moves fast and customers expect polished, mobile-first experiences in both Arabic and English. We build websites and apps that look premium, load quickly and make WhatsApp, booking and payments effortless.",
      "Every project is planned in writing, you see working software every week, and you own the code and accounts at the end. Our close time zone means you can treat us like an extension of your own team."
    ],
    compliance: [
      { icon: "globe", title: "Arabic & English", text: "Bilingual websites and apps with right-to-left layouts for Arabic; you supply or approve the Arabic text." },
      { icon: "lock", title: "UAE PDPL", text: "Privacy pages, consent-based analytics and careful handling of customer data." },
      { icon: "key", title: "Local payments", text: "Stripe, PayPal and regional gateways like Telr or PayTabs, plus Apple Pay and Google Pay." }
    ],
    projects: [
      { icon: "home", tone: "teal", title: "Real estate", text: "Property listing websites, project microsites and CRMs that route every lead to the right agent." },
      { icon: "cart", tone: "orange", title: "E-commerce & delivery", text: "Online stores and ordering apps with local payments and WhatsApp updates." },
      { icon: "scissors", tone: "pink", title: "Salons, clinics & gyms", text: "Booking apps and websites with memberships, reminders and loyalty." },
      { icon: "plane", tone: "blue", title: "Travel & hospitality", text: "Tour and stay booking sites with enquiry forms, galleries and multilingual pages." }
    ],
    faqs: [
      [
        "How much working time overlaps with the UAE?",
        "Around eight hours a day. The UAE is 90 minutes behind India, so calls and changes happen during your normal working day."
      ],
      [
        "Can you build websites and apps in Arabic?",
        "Yes. We build bilingual Arabic and English sites and apps with proper right-to-left layouts. You supply or approve the Arabic text so it reads naturally."
      ],
      [
        "Which payment gateways can you integrate?",
        "Stripe, PayPal and regional gateways such as Telr or PayTabs, along with Apple Pay and Google Pay where your gateway supports them."
      ],
      [
        "How do payments work for UAE clients?",
        "Fixed-price projects are paid by milestone as work is approved; dedicated developers are billed monthly. Your quote sets out the currency and schedule."
      ]
    ]
  }
];

export function getRegion(slug) {
  return regions.find((r) => r.slug === slug);
}

// Questions for the international hub page.
export const hubFaqs = [
  [
    "Why outsource website or app development to India?",
    "India has one of the world's largest pools of experienced developers. Working with a reliable Indian team lets you build more for your budget and start sooner, while a clear process keeps quality and communication on track."
  ],
  [
    "How do you communicate with clients abroad?",
    "By email, video calls (Google Meet, Zoom or Teams), WhatsApp and your project tools such as Slack, Jira or Trello. One person manages your project and sends a written update every week, with a preview link you can click."
  ],
  [
    "How do you handle different time zones?",
    "UK, European and Middle East clients share several working hours with us every day. For the US, Canada and Australia we work async, with written updates waiting at the start of your day and a regular call slot that suits both sides."
  ],
  [
    "Who owns the code and the accounts?",
    "You do. The source code, domains, hosting and app store accounts are yours, and we hand everything over with documentation."
  ],
  [
    "Can you sign an NDA?",
    "Yes. We are happy to sign a non-disclosure agreement before you share details of your idea, product or clients."
  ],
  [
    "How do payments work?",
    "Fixed-price projects are paid by milestone as work is delivered and approved. Dedicated developers are billed monthly. Your quote sets out the currency and payment schedule."
  ]
];
