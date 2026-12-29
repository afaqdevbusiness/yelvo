/* ============================================================
   YELVO — LEGAL DOCUMENTS
   File: src/data/legal.js

   HOW TO UPDATE IN FUTURE
   ─────────────────────────────────────────────────────────────
   • Edit any text here — header dropdown, /legal hub, footer
     links and /legal/:slug pages update automatically.
   • Add a new policy: push a new object to `legalDocs` with
     slug, title, shortTitle, kicker, menuDesc, summary, icon, sections.
   • Each section: { id, heading, paragraphs: [...], list?: [...], note?: "..." }
   • `icon` must be an existing key in src/lib/icons.jsx
     (security, govt, data, writing, arts, books, etc.)
   • Update LEGAL_UPDATED whenever policies change.
   ============================================================ */

export const LEGAL_UPDATED = "December 2026"

export const legalDocs = [
  /* ───────────────────── PRIVACY POLICY ───────────────────── */
  {
    slug: "privacy",
    title: "Privacy Policy",
    shortTitle: "Privacy",
    kicker: "Legal · Privacy",
    menuDesc: "How we handle your data",
    icon: "security",
    summary:
      "How Yelvo handles information when you browse the directory, search websites, or contact the developer.",
    sections: [
      {
        id: "overview",
        heading: "1. Overview",
        paragraphs: [
          "Yelvo is a free, curated directory of links to useful websites. This Privacy Policy explains what information is processed when you visit Yelvo, how it is used, and the choices you have.",
          "By accessing or using Yelvo, you acknowledge the practices described in this policy. If you do not agree, please do not use the website."
        ]
      },
      {
        id: "who-we-are",
        heading: "2. Who we are",
        paragraphs: [
          "Yelvo is independently designed and maintained by Muhammad Afaq, co-founder of Andro Nexa (\"we\", \"us\", \"our\").",
          "For privacy questions or requests, contact us using the WhatsApp button available in the header and footer of the site. Messages sent through WhatsApp are delivered via Meta's platform and are subject to WhatsApp's own privacy terms."
        ]
      },
      {
        id: "what-we-do-not-collect",
        heading: "3. What we do not collect",
        paragraphs: [
          "Yelvo is built to work without accounts, payments, or personal profiles. When you browse Yelvo, we do not ask for:"
        ],
        list: [
          "Your name, email address, or phone number to browse the directory",
          "Account registration or login credentials (there are no accounts)",
          "Payment or billing details (Yelvo does not sell products or subscriptions)",
          "Uploaded files or user-generated content",
          "Precise location or contacts from your device"
        ]
      },
      {
        id: "information-processed-automatically",
        heading: "4. Information processed automatically",
        paragraphs: [
          "Like most websites, our hosting provider processes technical information needed to deliver and protect the site. This may include your IP address, browser type, operating system, device type, referring page, requested URL, and timestamps.",
          "We use privacy-friendly analytics (Vercel Web Analytics and Speed Insights) to understand aggregate traffic and performance — such as page views, referrers, approximate country or region, device category, and loading performance. These tools are designed to measure usage without advertising cookies or cross-site tracking profiles.",
          "Search queries you type on Yelvo are processed entirely inside your browser against the website data bundled with the site. We do not run a backend search database that stores your search history."
        ]
      },
      {
        id: "cookies-and-similar-technologies",
        heading: "5. Cookies and similar technologies",
        paragraphs: [
          "Yelvo does not set advertising or cross-site tracking cookies of its own, and there are no login cookies because there are no accounts.",
          "Some third-party resources (such as web fonts and website icons) may involve requests to third-party servers as described below. For more detail, see our Cookie Policy."
        ]
      },
      {
        id: "third-party-services",
        heading: "6. Third-party services and links",
        paragraphs: [
          "Yelvo relies on a small number of service providers to operate:"
        ],
        list: [
          "Vercel — hosting, Web Analytics, and Speed Insights for delivering and measuring the site",
          "Google Fonts — serves the font files used for typography; Google may receive standard request metadata such as IP address and browser information when fonts load",
          "Google favicon service (google.com/s2/favicons) — used to display each website's icon on cards; requests include the domain of the website whose icon is shown",
          "WhatsApp / Meta — only when you choose to click a \"Chat on WhatsApp\" button, which opens wa.me with a pre-filled message",
          "External websites — clicking a card opens a third-party website in a new tab; those websites have their own privacy policies and terms that we do not control"
        ]
      },
      {
        id: "how-we-use-information",
        heading: "7. How we use information",
        paragraphs: [
          "We use the limited information described above to operate and secure Yelvo, improve the directory and its performance, respond to feedback or removal requests you send us, and comply with legal obligations.",
          "We do not sell personal information, and we do not run third-party advertising networks on Yelvo."
        ]
      },
      {
        id: "legal-bases",
        heading: "8. Legal bases (EEA, UK and similar regions)",
        paragraphs: [
          "Where data protection laws such as the GDPR or UK GDPR apply, we rely on legitimate interests to operate, secure, and improve a free informational directory, and to understand aggregate usage through privacy-friendly analytics.",
          "Where you contact us voluntarily via WhatsApp, we process that communication based on your consent or our legitimate interest in responding. You may object to legitimate-interests processing by contacting us, though we may not be able to identify you if we hold no personal data about you."
        ]
      },
      {
        id: "data-retention",
        heading: "9. Data retention",
        paragraphs: [
          "Server logs are retained only for as long as needed for security, debugging, and operational purposes in line with our hosting provider's configuration.",
          "Analytics data is aggregated and retained according to the analytics provider's standard retention settings.",
          "Messages you send via WhatsApp are kept only as long as necessary to respond and keep a record of requests (for example, a request to correct or remove a listing)."
        ]
      },
      {
        id: "your-rights",
        heading: "10. Your rights and choices",
        paragraphs: [
          "Depending on where you live, you may have rights to access, correct, delete, restrict, or object to certain processing of your personal data, to data portability, to withdraw consent, and to lodge a complaint with your local data protection authority.",
          "Because Yelvo has no user accounts, we generally do not hold information that directly identifies you. If you contacted us through WhatsApp and want your conversation deleted or corrected, contact us using the same channel and we will take reasonable steps to assist, subject to WhatsApp's platform limitations."
        ]
      },
      {
        id: "childrens-privacy",
        heading: "11. Children's privacy",
        paragraphs: [
          "Yelvo is a general-audience directory and is not directed to children under 13 (or under 16 where local law sets a higher age). We do not knowingly collect personal information from children.",
          "If you believe a child has sent us personal information, please contact us and we will delete it as appropriate."
        ]
      },
      {
        id: "international-transfers",
        heading: "12. International data transfers",
        paragraphs: [
          "Our hosting, analytics, font, and messaging providers may process data in countries other than yours. Where required by law, we rely on appropriate safeguards offered by those providers, such as standard contractual clauses.",
          "Because we minimize collection and use aggregated analytics, the scope of any transfer is limited."
        ]
      },
      {
        id: "security",
        heading: "13. Security",
        paragraphs: [
          "We use reasonable technical and organizational measures to protect the site, including HTTPS and reputable hosting infrastructure. However, no method of transmission over the internet is completely secure.",
          "Third-party websites linked from Yelvo are operated independently. Please review their security and privacy practices before sharing personal or financial information."
        ]
      },
      {
        id: "changes",
        heading: "14. Changes to this policy",
        paragraphs: [
          "We may update this Privacy Policy as the directory evolves. The \"Last updated\" date at the top of this page reflects the latest revision. Material changes may also be highlighted on the site.",
          "Continued use of Yelvo after an update means you acknowledge the revised policy."
        ]
      },
      {
        id: "contact",
        heading: "15. Contact",
        paragraphs: [
          "For privacy questions or requests, reach out via the WhatsApp button in the header or footer. Yelvo is developed by Muhammad Afaq, co-founder of Andro Nexa."
        ]
      }
    ]
  },

  /* ───────────────────── TERMS OF USE ───────────────────── */
  {
    slug: "terms",
    title: "Terms of Use",
    shortTitle: "Terms",
    kicker: "Legal · Terms",
    menuDesc: "Rules for using Yelvo",
    icon: "govt",
    summary:
      "The rules and conditions that apply when you access or use the Yelvo directory.",
    sections: [
      {
        id: "acceptance",
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "These Terms of Use (\"Terms\") govern your access to and use of Yelvo, a free curated website directory developed by Muhammad Afaq, co-founder of Andro Nexa.",
          "By visiting, browsing, searching, or otherwise using Yelvo, you agree to be bound by these Terms and our Privacy Policy. If you do not agree, do not use the site."
        ]
      },
      {
        id: "about-service",
        heading: "2. About the Service",
        paragraphs: [
          "Yelvo is an informational directory that curates links to third-party websites and tools across many categories. We organize publicly available links and short descriptions to help users discover useful websites.",
          "Listings are provided for discovery and convenience only. We may add, update, reorder, or remove listings or categories at any time without notice."
        ]
      },
      {
        id: "acceptable-use",
        heading: "3. Acceptable use",
        paragraphs: [
          "You agree to use Yelvo only for lawful, personal, and reasonable purposes. You must not:"
        ],
        list: [
          "Use automated bots, scrapers, or bulk download tools to harvest listings, descriptions, or icons at scale",
          "Attempt to interfere with, overload, probe, or bypass the security or availability of the site",
          "Copy, republish, or resell substantial portions of Yelvo's curated content or design for commercial purposes without written permission",
          "Use the site to distribute malware, spam, or unlawful content",
          "Misrepresent your affiliation with Yelvo or Andro Nexa"
        ]
      },
      {
        id: "no-accounts-fees",
        heading: "4. No accounts, no fees",
        paragraphs: [
          "Yelvo is currently free to use and does not require account registration. We do not process payments. If we introduce optional features in the future, additional terms may apply."
        ]
      },
      {
        id: "intellectual-property",
        heading: "5. Intellectual property",
        paragraphs: [
          "Unless otherwise stated, the original content and materials on Yelvo — including the site design, interface, source code, curation, category structure, descriptions, and Yelvo branding — are owned by or licensed to the developer and are protected by applicable intellectual property laws.",
          "You receive a limited, revocable, non-exclusive, non-transferable license to view and use Yelvo for personal browsing. You may share links to Yelvo pages.",
          "Third-party names, logos, trademarks, favicons, and brand assets displayed on cards belong to their respective owners and are shown for identification and reference only. Their appearance does not imply sponsorship, endorsement, partnership, or affiliation unless expressly stated."
        ]
      },
      {
        id: "third-party-links",
        heading: "6. Third-party websites and links",
        paragraphs: [
          "Cards on Yelvo link to third-party websites that open in a new tab. We do not control those websites and are not responsible for their content, availability, accuracy, terms of service, privacy practices, or security.",
          "Your interactions with third-party websites — including any purchases, subscriptions, job applications, scholarship applications, downloads, or account creation — are solely between you and that third party. Always verify details on the official website before sharing personal or financial information."
        ]
      },
      {
        id: "accuracy-availability",
        heading: "7. Accuracy and availability",
        paragraphs: [
          "We aim to keep listings accurate and useful, but websites change frequently. A linked site may move domains, change ownership, alter its terms, become paid, or shut down without notice.",
          "Yelvo is provided on an \"as is\" and \"as available\" basis. We do not guarantee that the site will be uninterrupted, error-free, or that any listing will remain accurate, safe, legal, or available."
        ]
      },
      {
        id: "no-professional-advice",
        heading: "8. No professional advice",
        paragraphs: [
          "Content on Yelvo is general information for discovery purposes and is not professional advice. See our Disclaimer for important details regarding careers, scholarships, finance, health, and other categories."
        ]
      },
      {
        id: "limitation-of-liability",
        heading: "9. Limitation of liability",
        paragraphs: [
          "To the maximum extent permitted by applicable law, we will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of profits, data, or opportunities arising from your use of Yelvo or third-party websites linked from it.",
          "Because Yelvo is provided free of charge, our total aggregate liability for any claim relating to Yelvo will not exceed the greater of (a) the amount you paid us for using Yelvo in the twelve months before the claim (currently zero), or (b) any minimum amount required by applicable law.",
          "Nothing in these Terms limits liability that cannot be limited by law, such as liability for fraud or for death or personal injury caused by negligence where such limitations are prohibited."
        ]
      },
      {
        id: "indemnity",
        heading: "10. Indemnity",
        paragraphs: [
          "To the extent permitted by law, you agree to indemnify and hold harmless Yelvo, its developer, and Andro Nexa from claims, damages, liabilities, and expenses arising from your misuse of the site, your violation of these Terms, or your use of third-party websites linked from Yelvo."
        ]
      },
      {
        id: "changes",
        heading: "11. Changes to the Service and Terms",
        paragraphs: [
          "We may modify the Service and these Terms at any time. Updated Terms will be reflected by the \"Last updated\" date on this page. Continued use of Yelvo after changes take effect constitutes acceptance of the updated Terms."
        ]
      },
      {
        id: "termination",
        heading: "12. Termination of access",
        paragraphs: [
          "We may restrict, suspend, or block access to Yelvo (in whole or in part) if we reasonably believe you have violated these Terms or engaged in abusive behavior, without prior notice."
        ]
      },
      {
        id: "governing-law",
        heading: "13. Governing law and disputes",
        paragraphs: [
          "These Terms are governed by the laws of Pakistan, without regard to conflict-of-law rules. Any dispute will be subject to the courts of Pakistan, unless mandatory consumer protection laws in your country of residence provide otherwise.",
          "If you have a concern, please contact us first via WhatsApp so we can try to resolve it informally and promptly."
        ]
      },
      {
        id: "general",
        heading: "14. General provisions",
        paragraphs: [
          "If any provision of these Terms is found unenforceable, the remaining provisions will remain in full effect. Failure to enforce a provision is not a waiver. These Terms, together with our Privacy Policy and other legal pages, constitute the entire agreement between you and us regarding use of Yelvo."
        ]
      },
      {
        id: "contact",
        heading: "15. Contact",
        paragraphs: [
          "Questions about these Terms? Contact the developer via the WhatsApp button in the header or footer."
        ]
      }
    ]
  },

  /* ───────────────────── COOKIE POLICY ───────────────────── */
  {
    slug: "cookies",
    title: "Cookie Policy",
    shortTitle: "Cookies",
    kicker: "Legal · Cookies",
    menuDesc: "Cookies & similar tech",
    icon: "data",
    summary:
      "How Yelvo uses cookies, browser storage, and third-party resources — and how you can control them.",
    sections: [
      {
        id: "what-are-cookies",
        heading: "1. What are cookies?",
        paragraphs: [
          "Cookies are small text files stored by your browser. Similar technologies include local storage, session storage, pixels, and SDK identifiers. They are often used for logins, preferences, analytics, and advertising."
        ]
      },
      {
        id: "our-approach",
        heading: "2. Our approach",
        paragraphs: [
          "Yelvo is a static-style directory with no user accounts, no login, and no payment system. We do not set our own advertising or cross-site tracking cookies.",
          "Search and subcategory filtering on Yelvo run inside your browser using bundled data; search text is not sent to a Yelvo server."
        ]
      },
      {
        id: "third-party-technologies",
        heading: "3. Third-party technologies",
        paragraphs: [
          "Some third-party resources used by the site may process technical request data or use storage according to their own policies:"
        ],
        list: [
          "Vercel Web Analytics and Speed Insights — privacy-friendly measurement of aggregate page views and performance; designed to be cookieless and without cross-site advertising profiles",
          "Google Fonts — font CSS and font files loaded from Google servers; Google may receive request metadata such as IP address and browser information",
          "Google favicon service — image requests to google.com/s2/favicons to display site icons; the requested domain is part of the URL",
          "WhatsApp / Meta — if you click the WhatsApp chat button, you leave Yelvo and open WhatsApp, where Meta's cookies and privacy terms apply",
          "External websites — clicking a card takes you to a third-party site that may set its own cookies"
        ]
      },
      {
        id: "browser-storage-and-cache",
        heading: "4. Browser storage and cache",
        paragraphs: [
          "Your browser may cache CSS, JavaScript, fonts, and favicon images to load Yelvo faster. This is normal browser caching, not a Yelvo tracking mechanism.",
          "We do not store persistent user IDs or profile data in cookies or localStorage for advertising. In-memory interface state (such as the current search text) resets when you close or reload the page."
        ]
      },
      {
        id: "managing-cookies",
        heading: "5. Managing cookies",
        paragraphs: [
          "You can control or delete cookies through your browser settings, use private or incognito windows, or block third-party requests. Because Yelvo does not set advertising cookies, we do not show a cookie consent banner for non-essential tracking.",
          "Blocking third-party requests may affect visual details such as web fonts or website icons, but the directory remains usable."
        ]
      },
      {
        id: "do-not-track",
        heading: "6. Do Not Track and Global Privacy Control",
        paragraphs: [
          "Yelvo does not track you across other websites and does not build advertising profiles. Privacy signals such as Do Not Track or Global Privacy Control do not require additional action because we do not conduct cross-site behavioral tracking."
        ]
      },
      {
        id: "changes-contact",
        heading: "7. Changes and contact",
        paragraphs: [
          "We may update this Cookie Policy if the site's technology changes. The \"Last updated\" date reflects revisions. Questions? Contact via WhatsApp."
        ]
      }
    ]
  },

  /* ───────────────────── DISCLAIMER ───────────────────── */
  {
    slug: "disclaimer",
    title: "Disclaimer",
    shortTitle: "Disclaimer",
    kicker: "Legal · Disclaimer",
    menuDesc: "Important info & risks",
    icon: "writing",
    summary:
      "Important information about the links, listings, and third-party websites featured on Yelvo.",
    sections: [
      {
        id: "general-information",
        heading: "1. General information only",
        paragraphs: [
          "The information and links on Yelvo are provided for general informational and discovery purposes only. Nothing on Yelvo constitutes professional advice — including legal, financial, investment, medical, mental health, career, or academic advice."
        ]
      },
      {
        id: "no-endorsement",
        heading: "2. No endorsement or affiliation",
        paragraphs: [
          "Listing a website in Yelvo does not mean we endorse, sponsor, verify, or are affiliated with that website or its operators. Inclusion is based on perceived usefulness to users.",
          "Some categories may include paid or promotional listings in the future; if so, they will be disclosed appropriately."
        ]
      },
      {
        id: "external-links",
        heading: "3. External links and third-party websites",
        paragraphs: [
          "Yelvo links to third-party websites that are outside our control. We are not responsible for their content, accuracy, availability, security, terms of service, privacy policies, or practices.",
          "The internet includes scams, phishing, malware, and misleading sites. Always check the exact URL, use official sources when possible, and never share passwords, one-time codes, or banking details through unverified links."
        ]
      },
      {
        id: "category-specific-notices",
        heading: "4. Category-specific notices",
        paragraphs: [
          "Certain categories require extra caution:"
        ],
        list: [
          "Jobs & Internships — verify the employer or recruiter, never pay fees to get a job, and confirm details on official career pages",
          "Scholarships & Financial Aid — confirm deadlines, eligibility, and application portals on official scholarship websites; legitimate scholarships do not ask for payment to apply",
          "Finance & Investing — markets and crypto assets are volatile and risky; this is not financial advice; do your own research and consider professional guidance",
          "Health & Fitness — content and apps are not a substitute for professional medical or mental health care; consult qualified professionals",
          "AI Tools, Programming & Free Tools — outputs may be inaccurate, biased, or subject to licensing terms; review each tool's terms before commercial use",
          "Travel, Shopping, Food & Services — prices, availability, policies, and quality can change; confirm directly with the provider before booking or paying"
        ]
      },
      {
        id: "accuracy-and-updates",
        heading: "5. Accuracy and updates",
        paragraphs: [
          "Websites change ownership, move domains, alter pricing, or shut down. Descriptions may become outdated. We try to keep the directory useful and welcome corrections or removal requests via WhatsApp."
        ]
      },
      {
        id: "trademarks-logos-favicons",
        heading: "6. Trademarks, logos and favicons",
        paragraphs: [
          "All third-party names, logos, trademarks, and favicons remain the property of their respective owners. They are displayed for identification and reference only, not to suggest endorsement or affiliation. Website icons are fetched using Google's favicon service based on the website's domain.",
          "Rights holders can request updates or removal under our DMCA & Copyright Policy."
        ]
      },
      {
        id: "use-at-your-own-risk",
        heading: "7. Use at your own risk",
        paragraphs: [
          "Your use of Yelvo and any third-party website you visit through it is at your own risk. Yelvo is provided \"as is\" and \"as available\" without warranties of any kind, to the fullest extent permitted by law."
        ]
      },
      {
        id: "contact",
        heading: "8. Contact",
        paragraphs: [
          "To report a broken link, incorrect description, safety concern, or trademark issue, contact the developer via WhatsApp."
        ]
      }
    ]
  },

  /* ───────────────────── DMCA / COPYRIGHT ───────────────────── */
  {
    slug: "dmca",
    title: "DMCA & Copyright Policy",
    shortTitle: "Copyright",
    kicker: "Legal · Copyright",
    menuDesc: "Copyright & takedown",
    icon: "arts",
    summary:
      "How Yelvo respects intellectual property and how rights holders can request corrections or removal.",
    sections: [
      {
        id: "commitment",
        heading: "1. Our commitment",
        paragraphs: [
          "Yelvo respects the intellectual property rights of others and expects users to do the same. This policy explains how we handle copyright and trademark concerns regarding listings, descriptions, icons, and links."
        ]
      },
      {
        id: "yelvo-content",
        heading: "2. Yelvo's own content",
        paragraphs: [
          "The original design, interface, source code, curation, category structure, descriptions, and branding of Yelvo are owned by or licensed to the developer (Muhammad Afaq / Andro Nexa) and protected by applicable laws.",
          "You may link to Yelvo pages and share them, but you may not copy, scrape, republish, or resell substantial parts of Yelvo's curated content or design for commercial purposes without written permission."
        ]
      },
      {
        id: "third-party-marks",
        heading: "3. Third-party trademarks and icons",
        paragraphs: [
          "Third-party website names, logos, trademarks, and favicons displayed on Yelvo belong to their respective owners. They are shown solely for identification and reference to help users recognize the linked website.",
          "Yelvo is not affiliated with, sponsored by, or endorsed by these third parties unless explicitly stated."
        ]
      },
      {
        id: "link-directory",
        heading: "4. Yelvo is a link directory",
        paragraphs: [
          "Yelvo is a link directory. We do not host or distribute third-party copyrighted files, media, or pirated content. We provide short descriptions and outbound links to publicly accessible websites.",
          "If you believe a listing, description, icon, or link on Yelvo infringes your rights, we will review and act on valid requests."
        ]
      },
      {
        id: "report-infringement",
        heading: "5. How to report infringement",
        paragraphs: [
          "To submit a copyright or trademark takedown request, please provide:"
        ],
        list: [
          "Your name and contact details (WhatsApp number or other reachable contact)",
          "Identification of the copyrighted work or trademark you believe is infringed (title, link, or description; registration details if applicable)",
          "The exact Yelvo URL (and the card or listing name) where the material appears",
          "A statement that you have a good-faith belief the use is not authorized by the rights owner, its agent, or the law",
          "A statement that the information in your notice is accurate and that you are the owner or authorized to act on behalf of the owner",
          "Your physical or electronic signature (a typed name is acceptable)"
        ],
        note: "Send the notice using the WhatsApp button on Yelvo (Suggestions · Feedback) addressed to the developer."
      },
      {
        id: "what-happens-next",
        heading: "6. What happens after a valid report",
        paragraphs: [
          "We aim to review complete and valid notices promptly, typically within 7 business days. If the request is valid, we may remove or update the listing, edit the description, replace or remove the icon reference, or disable the link as appropriate.",
          "We will make reasonable efforts to inform the reporter of the action taken."
        ]
      },
      {
        id: "counter-notice",
        heading: "7. Counter-notice",
        paragraphs: [
          "If you believe material was removed by mistake or misidentification, you may send a counter-notice including:"
        ],
        list: [
          "Your contact details",
          "Identification of the removed material and where it appeared on Yelvo",
          "A statement under penalty of perjury that you have a good-faith belief the material was removed as a result of mistake or misidentification",
          "Your consent to the jurisdiction of an appropriate court (if applicable)",
          "Your physical or electronic signature"
        ],
        note: "We may restore the material if appropriate after reviewing a valid counter-notice."
      },
      {
        id: "repeat-infringers",
        heading: "8. Repeat infringers and link removal",
        paragraphs: [
          "We may refuse or remove links to sources that repeatedly raise valid infringement complaints, and we may update or block related listings without prior notice."
        ]
      },
      {
        id: "false-claims",
        heading: "9. False claims warning",
        paragraphs: [
          "Knowingly submitting a false infringement notice or counter-notice may create legal liability. Please ensure your request is accurate and made in good faith."
        ]
      },
      {
        id: "contact",
        heading: "10. Contact",
        paragraphs: [
          "Questions about this policy? Contact the developer via the WhatsApp button in the header or footer."
        ]
      }
    ]
  }
]