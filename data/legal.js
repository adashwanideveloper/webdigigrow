import { business } from "./business";

// Text for the Privacy Policy and Terms pages. Plain language, no street
// address: WebDigiGrow is a service-area business.
export const LEGAL_UPDATED = "17 December 2026";

export const privacySections = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: [
      `WebDigiGrow ("we", "us", "our") is a website and mobile app development company based in India and serving businesses in India and other countries. This policy explains what personal information we collect through webdigigrow.com, why we collect it, and how we look after it.`,
      `If you have any question about this policy or your information, email us at ${business.email}.`
    ]
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: [
      "We only collect information that helps us reply to you and provide our services:",
      [
        "Enquiry details you send us through a form on this website: your name, phone number, email address, business name and city if you give them, the service you are interested in, your project details and timeline, your budget range, your message, the page you sent it from, and how you found our website (the first page you opened and whether you came from a search engine, an advert or another website). We keep this last detail only in your browser tab until you send a form.",
        "Messages and details you share when you call us, chat with us on WhatsApp or email us.",
        "Project information you give us once we work together, such as content, logins to accounts you ask us to set up, and business details needed for the work.",
        "Basic technical information, such as your IP address and the time you sent a form, which we use to limit repeated submissions and stop spam and abuse of our enquiry form.",
        "Website usage information collected by analytics tools, such as pages viewed, device and browser type, and approximate location (city level). See the cookies section below."
      ],
      "We do not ask for, and you should not send us, sensitive information such as bank card numbers, passwords to personal accounts or health records through our website forms."
    ]
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    body: [
      [
        "To reply to your enquiry and talk to you about your project.",
        "To prepare proposals, quotes and timelines.",
        "To deliver, support and improve the services you hire us for.",
        "To send you updates about your project, invoices and important service messages.",
        "To understand how visitors use our website so we can improve it.",
        "To protect our website and enquiry forms from spam, fraud and misuse.",
        "To meet our legal, tax and accounting obligations."
      ],
      "We do not sell or rent your personal information to anyone, and we do not add you to marketing lists without your permission."
    ]
  },
  {
    id: "consent",
    title: "Your consent",
    body: [
      "When you send us an enquiry, call us, message us on WhatsApp or email us, you agree that we may use the details you share to reply to you and to discuss your project, as described in this policy. We use your information only for these purposes, and for the legal, tax and security purposes listed above.",
      `You can withdraw your consent at any time by emailing ${business.email}. We will then stop using your information, except where we must keep it by law. Withdrawing consent does not affect anything we did with your information before you withdrew it, and if you are a client it may mean we cannot continue the work that needs that information.`
    ]
  },
  {
    id: "sharing",
    title: "When we share information",
    body: [
      "We share information only when it is needed to run our business or when the law requires it:",
      [
        "Service providers that help us operate, such as our website hosting provider, email service and analytics provider. They may only use the information to provide their service to us.",
        "WhatsApp (Meta) and phone or email providers, when you choose to contact us through them.",
        "Third-party platforms involved in your project, such as domain registrars, hosting companies, app stores or payment gateways, when you ask us to set them up for you.",
        "Government or law enforcement authorities, when we are legally required to do so."
      ]
    ]
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    body: [
      "Our website may use Google Analytics to understand how visitors find and use our pages. Google Analytics uses cookies and similar technologies to collect usage information, which is reported to us in an aggregated form that does not identify you personally.",
      "Analytics cookies are only set if you click Accept in the cookie banner. If you decline, no analytics cookies are used. You can change your choice at any time with the Cookie settings link at the bottom of every page. We do not use advertising or tracking cookies from other companies.",
      "You can also block or delete cookies in your browser settings. The website still works if cookies are blocked."
    ]
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: [
      "We keep enquiry details for as long as we need them to respond to you and follow up on your request. Enquiries that do not lead to a project are usually deleted within two years of our last contact with you. If you become a client, we keep project and billing records for as long as needed to provide support and to meet legal and tax requirements. When information is no longer needed, we delete it or make it anonymous."
    ]
  },
  {
    id: "where-stored",
    title: "Where your information is stored",
    body: [
      "Our website runs on a dedicated server in the United Kingdom. Enquiries sent through the website are stored on that server and delivered to our business email account. Server backups are kept by our hosting provider in Germany, in the European Union.",
      "Our email and analytics providers may store and process information in India, the European Union, the United States or other countries. Where information is transferred between countries, we do so only as permitted by the laws that apply, including Indian law and, for visitors from the UK and EU, data protection law there."
    ]
  },
  {
    id: "security",
    title: "How we protect information",
    body: [
      "Our website uses an encrypted (HTTPS) connection, and access to enquiry details and client information is limited to the people who need it to do their work. We use reputable service providers and keep our systems up to date. No method of sending or storing data online is completely secure, but we take reasonable steps to protect your information."
    ]
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    body: [
      "Under Indian law, including the Digital Personal Data Protection Act, 2023 and the rules made under it, you can ask us to:",
      [
        "Tell you what personal information we hold about you, how we use it and who we have shared it with.",
        "Correct, complete or update information that is wrong or incomplete.",
        "Delete your information, where we are not required to keep it by law.",
        "Stop contacting you about your enquiry or our services.",
        "Accept a person you nominate to use these rights for you if you die or become unable to act yourself."
      ],
      `To make a request, email ${business.email}. We may need to confirm your identity first, and we will reply within 30 days.`
    ]
  },
  {
    id: "uk-eu",
    title: "Visitors from the UK and European Union",
    body: [
      "If you are in the United Kingdom or the European Union, the UK GDPR or the EU General Data Protection Regulation also apply to how we handle your information. We rely on these legal bases:",
      [
        "To reply to your enquiry and prepare a quote: steps you ask us to take before a contract, and our legitimate interest in answering business enquiries.",
        "To deliver a project: performance of our contract with you or your company.",
        "For analytics cookies: your consent, which you can withdraw at any time through Cookie settings.",
        "To keep billing and tax records: legal obligations."
      ],
      "You also have the right to access a copy of your information, ask us to correct or delete it, restrict or object to how we use it, and receive it in a portable format. To use these rights, email us and we will reply within one month.",
      "You can also complain to your local data protection authority, for example the Information Commissioner's Office (ICO) in the UK or the supervisory authority in your EU country."
    ]
  },
  {
    id: "grievances",
    title: "Questions and complaints",
    body: [
      `If you have a question or complaint about how we handle your personal information, write to the Grievance Officer, WebDigiGrow, at ${business.email}. We will acknowledge your message within 7 days and aim to resolve it within 30 days.`,
      "If you are not satisfied with our reply, you have the right to complain to the Data Protection Board of India."
    ]
  },
  {
    id: "children",
    title: "Children",
    body: [
      "Our website and services are meant for businesses and adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has sent us their information, please contact us and we will delete it."
    ]
  },
  {
    id: "other-websites",
    title: "Links to other websites",
    body: [
      "Our pages may link to other websites and platforms, such as Google, WhatsApp or social networks. Their own privacy policies apply when you use them, and we are not responsible for how they handle your information."
    ]
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated shown at the top."
    ]
  }
];

export const termsSections = [
  {
    id: "about-these-terms",
    title: "About these terms",
    body: [
      `These terms apply to your use of webdigigrow.com and to the website, mobile app, software, design and marketing services provided by WebDigiGrow ("we", "us", "our"). By using this website or hiring us, you agree to these terms.`,
      "Each project also has its own written quote or proposal. If the quote and these terms say different things, the quote applies for that project."
    ]
  },
  {
    id: "using-this-website",
    title: "Using this website",
    body: [
      "The information on this website is general and is provided to help you understand our services. We try to keep it accurate and up to date, but it may change without notice and does not form an offer or contract on its own.",
      "You agree not to misuse the website, including by trying to break its security, sending spam through its forms or copying its content, design or code for commercial use without our permission."
    ]
  },
  {
    id: "quotes-and-scope",
    title: "Quotes and project scope",
    body: [
      "Before work starts we send a written quote that describes the scope of work, deliverables, timeline and price. Work begins once you approve the quote and any advance payment stated in it is received.",
      "Unless the quote says otherwise, a quote is valid for 30 days. Requests that fall outside the agreed scope are treated as changes: we will tell you about any effect on cost or timeline and only go ahead once you approve."
    ]
  },
  {
    id: "payments",
    title: "Payments",
    body: [
      "Payments are due as set out in your quote, usually in milestones linked to stages of the project. Invoices are payable within the time stated on them.",
      "If a payment is overdue, we may pause work until it is received, and the timeline will move accordingly. Fees paid to third parties on your behalf, such as domains, hosting, app store accounts, paid plugins or advertising spend, are payable as agreed and are usually not refundable once purchased."
    ]
  },
  {
    id: "your-responsibilities",
    title: "Your responsibilities",
    body: [
      [
        "Provide content, information, feedback and approvals on time, so the project can stay on schedule.",
        "Make sure you have the right to use any text, images, logos or other material you give us.",
        "Review and test work when we share it, and tell us about any issues promptly.",
        "Keep your own copies of important business data and passwords."
      ],
      "Delays in content, feedback or approvals may change the delivery timeline."
    ]
  },
  {
    id: "ownership",
    title: "Ownership",
    body: [
      "Once the project has been paid for in full, you own the final website, app, designs, content and source code created specifically for you, and we hand over the files and account access.",
      "We may use general tools, code libraries and know-how that we have developed or that are openly available, and these remain available for us to use in other work. Third-party software, fonts, plugins, images and open-source components remain subject to their own licences.",
      "We will not publicly show or share your project, your business name or your data without your permission."
    ]
  },
  {
    id: "third-party-services",
    title: "Third-party services",
    body: [
      "Projects often rely on services run by other companies, such as hosting providers, domain registrars, Google, app stores, payment gateways and messaging platforms. Their own terms, fees and policies apply, and we are not responsible for their outages, decisions or changes, including app store approval decisions or search engine ranking changes."
    ]
  },
  {
    id: "timelines-and-results",
    title: "Timelines and results",
    body: [
      "Timelines in our quotes are our best estimate based on the agreed scope and on receiving content and feedback on time.",
      "For SEO and digital marketing, we work to improve your visibility and results, but rankings, traffic and leads depend on search engines, advertising platforms and competition, so we cannot guarantee specific positions or numbers."
    ]
  },
  {
    id: "support",
    title: "Support and maintenance",
    body: [
      "After launch we fix defects in the work we delivered that are reported within the support period stated in your quote. Ongoing maintenance, updates, hosting management and new features are provided under a separate support plan or quote."
    ]
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    body: [
      "We keep your business information, data and account access confidential and use them only to provide our services to you. We ask you to keep our proposals and pricing confidential as well."
    ]
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: [
      "We take care to deliver quality work, but to the extent allowed by law, we are not liable for indirect or consequential losses such as lost profits, lost data or business interruption. Our total liability for any project is limited to the amount you paid us for that project."
    ]
  },
  {
    id: "your-content",
    title: "Content you give us",
    body: [
      "You are responsible for the text, images, logos, product details and other material you give us to use in your project. If a claim is made against us because that material breaks someone else's rights or the law, you agree to cover the reasonable costs and losses that result."
    ]
  },
  {
    id: "events-outside-our-control",
    title: "Events outside anyone's control",
    body: [
      "Neither side is responsible for a delay or failure caused by events beyond reasonable control, such as natural disasters, epidemics, government orders, power or internet outages, or failures of third-party platforms. If this happens, we will tell you as soon as we can and agree a new timeline with you."
    ]
  },
  {
    id: "ending-a-project",
    title: "Ending a project",
    body: [
      "Either side may end a project by giving written notice. You pay for the work completed up to that point and for any third-party costs already incurred, and we hand over the work completed for which payment has been received."
    ]
  },
  {
    id: "notices",
    title: "Notices and messages",
    body: [
      `Approvals, change requests and notices about a project can be given by email or WhatsApp and count as written notice. Our email address for notices is ${business.email}. Please send yours from the email address or phone number you use for the project.`
    ]
  },
  {
    id: "privacy",
    title: "Privacy",
    body: [
      "Our Privacy Policy explains how we collect and use personal information, including the details you send us through this website and during a project."
    ]
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: [
      "These terms are governed by the laws of India. Any dispute will first be discussed in good faith, and if it cannot be resolved, it will be subject to the courts of New Delhi."
    ]
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time. The latest version will always be on this page. Changes do not affect projects already agreed under an earlier quote unless both sides agree."
    ]
  },
  {
    id: "contact",
    title: "Contact us",
    body: [
      `If you have any question about these terms, email us at ${business.email} or call us on ${business.phoneDisplay}.`
    ]
  }
];
