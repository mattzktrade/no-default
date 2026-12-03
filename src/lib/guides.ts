import { foodFooter, foodTerms, SITE } from "./content";

export type GuideFunnel = "food" | "b2b";

export type GuideLink =
  | { label: string; href: string }
  | { label: string; to: "/chat" | "/terms" | "/pubs-restaurants"; hash?: string }
  | { label: string; slug: string };

export type GuideMark = string | GuideLink;
export type GuideText = string | readonly GuideMark[];

export type GuideFaq = { q: string; a: string };

export type GuideTable = {
  columns: readonly [string, string];
  rows: readonly { label: string; cells: readonly [GuideText, GuideText] }[];
};

export type GuideSection = {
  heading: string;
  paragraphs: GuideText[];
  bullets?: GuideText[];
  after?: GuideText[];
  table?: GuideTable;
  // REMOVABLE: competitor names, pending Matt's confirmation
  competitorNote?: GuideText;
};

export type Guide = {
  slug: string;
  funnel: GuideFunnel;
  title: string;
  h1Lead: string;
  h1Ital: string;
  description: string;
  answer: string;
  datePublished: string;
  dateModified?: string;
  cta: { to: "/contact" | "/chat"; label: string };
  ctaDetail?: GuideText;
  ctaAfter?: GuideText[];
  faqs?: GuideFaq[];
  sections: GuideSection[];
};

export function guideTextToString(text: GuideText): string {
  if (typeof text === "string") return text;
  return text.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

const published = "2026-11-26";

// REMOVABLE: competitor names, pending Matt's confirmation.
// Delete this constant and the `competitorNote` field on the
// pub-website-vs-diy-builders guide. The page, schema and tests still work.
export const diyBuilderCompetitorNote: GuideText = [
  `A few UK firms also sell pub-specific website builders or managed plans, at published prices around the same monthly range as DIY software — and below or around our ${foodTerms.price} plan — for example `,
  { label: "Town Member", href: "https://townmember.com/for/pubs" },
  " (£49 a month, 14-day trial, optional table bookings at £29 a month), ",
  { label: "My Place", href: "https://www.my-place.io/" },
  " (£30 a month) and ",
  { label: "Brambla", href: "https://www.brambla.co.uk/website-for-pubs/" },
  " (from £30 a month, or a fixed build from £1,200). Those are different products, with different update models and ownership rules. The comparison that matters is still who does the work, what happens if you stop paying, and whether the domain is in your name.",
];

export const guides: Guide[] = [
  {
    slug: "pub-website-cost-uk",
    funnel: "food",
    title: "How much does a UK pub website cost? | no default",
    h1Lead: "What a pub website",
    h1Ital: "actually costs.",
    description: `UK pub and restaurant websites: agencies often quote thousands up front. Our hands-off plan is ${foodTerms.price} a month, no setup fee, no VAT, ownership after ${foodTerms.ownershipMonths} payments.`,
    answer: `A working UK pub website usually costs either a few thousand pounds up front plus hosting, or a monthly plan. We charge ${foodTerms.price} a month, with no setup fee and no VAT, and the site becomes yours after ${foodTerms.ownershipMonths} monthly payments.`,
    datePublished: published,
    cta: { to: "/chat", label: "Book a free chat" },
    sections: [
      {
        heading: "The three ways pubs pay for a website",
        paragraphs: [
          "I get asked this more than anything else. Owners compare a one-off quote, a DIY builder, and a monthly “we’ll do it for you” plan, and the numbers look like they are measuring different jobs. They are.",
          "A design agency will often quote £2,000 to £5,000 to build a site, then hosting, a booking widget and someone to change the menu on top. A Wix or Squarespace site looks cheap until you count the evenings spent fighting templates. A monthly plan only works if the fee really includes the boring work: hosting, updates, and the search listings people actually use.",
        ],
      },
      {
        heading: "What our £79 covers",
        paragraphs: [
          `${foodTerms.price} a month is the whole job for one place: design and build, hosting, security, backups, support, unlimited small menu/price/hours updates, local SEO basics, Google Business Profile help, a booking or enquiry form and a what’s-on page. There is no setup fee. We are not VAT registered, so there is no VAT to add.`,
          `The price is fixed for the first ${foodTerms.priceLockMonths} months. The minimum term is ${foodTerms.minimumMonths} months, then ${foodTerms.noticeDays} days’ notice. After ${foodTerms.ownershipMonths} monthly payments the website is yours. Leave earlier and the site comes down unless you pay the months left to reach ${foodTerms.ownershipMonths}. Your domain, menus, photos and words stay yours either way.`,
        ],
        bullets: [
          "No setup fee and no VAT on the monthly price",
          "Design, hosting, updates and support in the same fee",
          `Yours to keep after ${foodTerms.ownershipMonths} payments`,
        ],
      },
      {
        heading: "What is not in the monthly fee",
        paragraphs: [
          "Professional photography is not included. Phone photos are fine; we will tell you what to shoot. Premium domains and real mailboxes (Microsoft 365 or Google Workspace) are passed on at cost. New pages, a redesign or extra features are quoted first, so nothing extra is charged unless you agree.",
          "We also do not take a cut of your bookings. Requests go to you. That matters if you have been quoted “free” sites that charge per cover.",
        ],
      },
      {
        heading: "How to compare quotes honestly",
        paragraphs: [
          "Ask who changes the Sunday hours when you decide to close for a wake. Ask who owns the domain. Ask what happens if you stop paying in month six. If those answers are vague, the headline price is not the cost.",
          `If you want the full plain-English version of our plan, it is on the website plan terms. If you just want to know whether ${foodTerms.price} is a fit for your place, that is a twenty-minute chat.`,
        ],
      },
    ],
  },
  {
    slug: "what-a-pub-website-needs",
    funnel: "food",
    title: "What a pub website actually needs | no default",
    h1Lead: "What a pub website",
    h1Ital: "actually needs.",
    description:
      "The pages and details UK diners look for before they visit: today’s menu, hours, phone, events, photos, and a Google listing that matches the site.",
    answer:
      "A pub website has to answer the questions people ask before they leave the house: are you open, what is on the menu, can we book, and is it the kind of place we want. If those answers live only on Facebook, a lot of people never see them.",
    datePublished: published,
    cta: { to: "/chat", label: "Book a free chat" },
    sections: [
      {
        heading: "What people look up before they come in",
        paragraphs: [
          "I have sat with owners who think the website is a brochure. The visits that matter are shorter than that. Someone is standing in the car park, or arguing about where to eat, and they need hours, the food, a phone number and a photo of the room. If any of that is wrong, they pick the place down the road.",
        ],
        bullets: [
          "Today’s hours, including bank holidays and private parties",
          "A menu they can read on a phone, not a PDF from last spring",
          "A number they can tap, and an address that matches Google Maps",
          "What’s on: quiz, live music, Sunday roast, Christmas menu",
          "A way to book or enquire that does not vanish into Messenger",
        ],
      },
      {
        heading: "Facebook is not a website",
        paragraphs: [
          "Facebook is useful for regulars. It is a terrible homepage for anyone who is not already following you. Posts get buried, not everyone has an account, and Google does not treat a Facebook page as a reliable source of opening hours. The site should be the source of truth; social can point at it.",
        ],
      },
      {
        heading: "Google Business Profile has to match the site",
        paragraphs: [
          "If Maps says you close at 11 and the website says 10.30, people trust neither. We help claim or set up the profile and keep hours, photos and the menu link in step with the site. You still have to tell us when something changes. Google’s own verification can take days. Nobody honest can promise a ranking; we can make sure Google is not working from last year’s hours.",
        ],
      },
      {
        heading: "The example on our site is a demo, not a client",
        paragraphs: [
          "The Hare & Lantern on our pub page is a coded mock-up so you can click around a menu, events and a booking form. It is not a live venue we built. When we do build yours, those same pieces are what we actually ship: current food, what’s on, hours, and a form that lands in your inbox.",
        ],
      },
    ],
  },
  {
    slug: "pub-website-vs-diy-builders",
    funnel: "food",
    title: "Pub website vs Wix or Squarespace | no default",
    h1Lead: "Pub website vs",
    h1Ital: "Wix or Squarespace",
    description: `DIY builders are cheaper in software fees, dearer in your time. A hands-off UK pub website is ${foodTerms.price} a month, no setup fee, no VAT, yours after ${foodTerms.ownershipMonths} payments.`,
    answer: `A Wix or Squarespace site is cheaper in software fees and dearer in your time. If you will keep the menu current, use one. If you would rather message a change and get back to the bar, our hands-off plan is ${foodTerms.price} a month, no setup fee, no VAT, and the site is yours after ${foodTerms.ownershipMonths} payments.`,
    datePublished: published,
    dateModified: "2026-12-03",
    cta: { to: "/chat", label: "Book a free chat" },
    ctaDetail: [
      "If you would rather run the pub than a website builder, ",
      { label: "book a free chat", to: "/chat" },
      ". It is about 20 minutes, by video or phone, with Matt, not a call centre. You will come away knowing what we would build and what it costs, including an honest answer if it is not a fit. Or email ",
      { label: SITE.email, href: `mailto:${SITE.email}` },
      ".",
    ],
    ctaAfter: [`${foodFooter.lead} ${foodFooter.payoff}`, foodFooter.about],
    faqs: [
      {
        q: "Is Wix or Squarespace cheaper than paying someone to run a pub website?",
        a: `The software usually is. Wix and Squarespace plans for a UK site are typically in the tens of pounds a month, as set out above. Our hands-off plan is ${foodTerms.price} a month because the fee also covers the build and the updates. If you will do that work yourself, DIY is the cheaper cash cost. If you will not, the time and the stale menu are the real expense.`,
      },
      {
        q: "Should a UK pub use Wix or Squarespace?",
        a: "Yes, if someone will actually keep the site current and you are happy to work inside a template. Use Wix or Squarespace in that case. If you are already behind on the cellar and the rota, paying someone to build it and change the specials for you is usually the better option.",
      },
      {
        q: "How much does a hands-off pub website cost with no default?",
        a: `${foodTerms.price} a month, everything included, with no setup fee and no VAT to add. The price is fixed for the first ${foodTerms.priceLockMonths} months. The minimum term is ${foodTerms.minimumMonths} months, then it is month to month with ${foodTerms.noticeDays} days' notice.`,
      },
      {
        q: "Who updates the menu and opening hours?",
        a: "You send a message. We make the change, usually the same working day. Unlimited small changes — menus, prices, hours, specials, events, photos and wording — are included. You do not log into a website builder.",
      },
      {
        q: "What happens if I cancel before 12 months?",
        a: `Your domain, menus, photos and words stay yours. The website itself comes down unless you pay the months left to reach ${foodTerms.ownershipMonths}, in which case the site is yours to keep. After ${foodTerms.ownershipMonths} monthly payments it is yours anyway.`,
      },
      {
        q: "How long does it take to go live?",
        a: `Usually about ${foodTerms.launchWeeks} weeks once we have your menu, photos and access to your domain.`,
      },
      {
        q: "Do I need any tech skills?",
        a: "No. You do not log in or learn a builder. If you can send a text, you can keep the website up to date.",
      },
    ],
    sections: [
      {
        heading: "When a DIY builder is the honest choice",
        paragraphs: [
          "If you enjoy the builder, have spare evenings, and will actually keep the menu and hours current, a Wix or Squarespace site can be enough. You keep control. You also keep the job of remembering renewals, plugin or app updates, and why the Sunday hours widget broke after a theme change.",
          [
            "That is a fair trade if someone on the team likes doing it. A well-kept DIY site is better than a neglected one that somebody else built and then left behind. If you want the list of pages and details diners look for, that is in ",
            { label: "what a pub website actually needs", slug: "what-a-pub-website-needs" },
            ".",
          ],
        ],
      },
      {
        heading: "Where it quietly costs more than the subscription",
        paragraphs: [
          "The software fee is the obvious number, and it is usually modest. The cost that does not show on the pricing page is your time: writing the pages, choosing photos, getting the menu readable on a phone, and then keeping hours, specials and events right every week.",
          "The pattern I see is the same. A well-meaning nephew builds it, the menu PDF is uploaded once, then six months later nobody has the login. Or the owner has the login and spends Sunday night fighting a drag-and-drop layout instead of going home.",
          "Our plan exists for that person. You message a change; we make it. There is no login for you to lose.",
        ],
      },
      {
        heading: "What Wix and Squarespace actually cost",
        paragraphs: [
          "These are software subscriptions. They do not include someone building the site or updating the Sunday roast for you.",
        ],
        bullets: [
          [
            "Wix, as shown to UK visitors on ",
            { label: "wix.com/plans", href: "https://www.wix.com/plans" },
            " and recorded by UK write-ups in October and November 2026: Light £9 a month, Core £16, Business £25 and Business Elite £119, when you pay for a year up front. Wix says those displayed prices do not include tax, which is set by your billing address, and that the final price is shown at checkout. Light is a basic site plan; Core is the first plan those write-ups describe as including payments and scheduling. Sources: ",
            {
              label: "ContractorUK, checked 8 November 2026",
              href: "https://www.contractoruk.com/websites/wix-pricing-uk/",
            },
            "; ",
            {
              label: "Believe Websites, 29 October 2026",
              href: "https://believewebsites.com/en/blog/believe-websites-vs-wix",
            },
            "; ",
            {
              label: "Hire The Creatives, October 2026",
              href: "https://hirethecreatives.com/wix-website-cost-uk/",
            },
            ".",
          ],
          [
            "Squarespace UK pound prices in its published pricing file (last updated 5 October 2026): Basic £16 a month or £12 a month when billed annually (£144 a year); Core £24 or £17 billed annually (£204 a year); Plus £36 or £29 billed annually; Advanced £89 or £79 billed annually. Source: ",
            {
              label: "Squarespace pricing file",
              href: "https://www.squarespace.com/assets/pricing.txt",
            },
            ", which points to ",
            { label: "squarespace.com/pricing", href: "https://www.squarespace.com/pricing" },
            ". Confirm the figure and any VAT at checkout before you budget, because tax treatment can change and some UK guides disagree about whether VAT is already in the listed price.",
          ],
        ],
        after: [
          "Prices change, and promotional discounts often apply only to the first term. Check the official pages before you compare.",
        ],
      },
      {
        heading: "DIY builders vs a hands-off pub website",
        paragraphs: [],
        table: {
          columns: ["Wix or Squarespace (you build it)", "Hands-off pub website with no default"],
          rows: [
            {
              label: "Software or plan fee",
              cells: [
                "Wix from £9 a month (Light) or £16 a month (Core), billed yearly, tax added at checkout (UK sources above, Oct–Nov 2026). Squarespace Basic from £16 a month, or £12 a month billed annually (official pricing file, 5 Oct 2026).",
                [
                  `${foodTerms.price} a month, no setup fee, no VAT to add. Source: `,
                  { label: "Pub & restaurant websites", to: "/pubs-restaurants" },
                  ".",
                ],
              ],
            },
            {
              label: "Who builds it and keeps it current",
              cells: [
                "You, or whoever still has the login.",
                "We design and build it, then update menus, prices, hours, specials and events when you message us, usually the same working day. Unlimited small changes are included.",
              ],
            },
            {
              label: "Time to go live",
              cells: [
                "However long you spend setting it up.",
                `About ${foodTerms.launchWeeks} weeks once we have your menu, photos and access to your domain.`,
              ],
            },
            {
              label: "Minimum term",
              cells: [
                "A monthly or yearly subscription with the platform; Wix offers a 14-day money-back period on an initial Premium upgrade, according to its plans page.",
                `${foodTerms.minimumMonths} months, then month to month, with ${foodTerms.noticeDays} days' notice. ${foodTerms.price} is fixed for the first ${foodTerms.priceLockMonths} months.`,
              ],
            },
            {
              label: "Domain",
              cells: [
                "Paid plans typically include a custom domain, often with a free first year on annual billing, then a separate renewal.",
                "One standard .co.uk, .uk or .com domain is included and registered to you, plus email forwarding to the inbox you already use.",
              ],
            },
            {
              label: "If you leave",
              cells: [
                "The design usually stays on that platform, so moving often means starting the look of the site again. Your words and images should still be yours; check the platform's terms.",
                [
                  `Your domain, menus, photos and words are always yours. After ${foodTerms.ownershipMonths} monthly payments the website itself is yours to keep or move, free. Leave earlier and the site comes down, or you can buy it by paying the months left to reach ${foodTerms.ownershipMonths}. Details: `,
                  { label: "plan terms", to: "/terms" },
                  ".",
                ],
              ],
            },
            {
              label: "Bookings",
              cells: [
                "You set up a form or connect a booking tool yourself.",
                "A booking or enquiry form is included. Requests come straight to you. We do not take a commission per cover.",
              ],
            },
            {
              label: "Google Business Profile",
              cells: [
                "You set it up and keep it in step with the site.",
                "We help set up or claim it and keep hours, photos and the menu link in step with the website. We cannot promise rankings.",
              ],
            },
          ],
        },
        // REMOVABLE: competitor names, pending Matt's confirmation
        competitorNote: diyBuilderCompetitorNote,
      },
      {
        heading: "Ownership and lock-in",
        paragraphs: [
          "Builders lock design to their platform. If you leave, you often start the site again. That is the comparison that matters, not whether a theme looks pretty on day one.",
          [
            `We register the domain in your name. After ${foodTerms.ownershipMonths} monthly payments we hand over the site. Leave earlier and you can pay the remaining months to keep it, or walk away with your content and domain. The plain-English version is on the `,
            { label: "plan terms", to: "/terms" },
            ".",
          ],
        ],
      },
      {
        heading: `What is, and is not, in the ${foodTerms.price} plan`,
        paragraphs: [
          [
            `The monthly fee is the whole job for one place: design and build, hosting, security, backups, support, unlimited small menu, price and hours updates, local SEO basics, Google Business Profile help, a booking or enquiry form and a what's-on page. There is no setup fee and no VAT to add. Source: `,
            { label: "the pub websites page", to: "/pubs-restaurants" },
            " and ",
            { label: "what a pub website actually costs", slug: "pub-website-cost-uk" },
            ".",
          ],
          "Professional photography is not included. Phone photos are fine; we will tell you what to shoot. Premium domains and proper mailboxes (Microsoft 365 or Google Workspace, about £6 per person a month, passed on at cost) are extra. New pages, a redesign or new features are quoted first.",
          "You still check allergen, menu and price details before they go live. Accuracy stays with you as the food business.",
          [
            "The Hare & Lantern on our ",
            { label: "pub page", to: "/pubs-restaurants", hash: "example" },
            " is a coded demo so you can click around a menu, events and a booking form. It is not a live venue we built.",
          ],
        ],
      },
    ],
  },
  {
    slug: "replace-salesforce-without-another-subscription",
    funnel: "b2b",
    title: "Replace Salesforce without another subscription | no default",
    h1Lead: "Stop renting a CRM",
    h1Ital: "nobody opens.",
    description:
      "How we replaced Salesforce, DocuSign and PandaDoc inside a real UK company with one system the business owns, instead of buying yet another seat licence.",
    answer:
      "If your team has quietly gone back to spreadsheets, another CRM subscription will not fix it. I replaced Salesforce, DocuSign and PandaDoc inside the company I worked for with one system shaped around how that business already sold, then connected the rest.",
    datePublished: published,
    cta: { to: "/contact", label: "Book a free 30-min chat" },
    sections: [
      {
        heading: "What actually happened",
        paragraphs: [
          "This is not a composite case study. I worked there. New systems kept arriving to make us “more organised”. Each one needed training, a champion, and a licence count. Within months the team was back on spreadsheets because the tools did not match the work.",
          "We were paying for Salesforce, DocuSign, PandaDoc, an outreach tool and a ticketing platform, and still re-typing the same customer into four places. I replaced them one at a time, starting with the CRM, because that was the record everything else disagreed with.",
        ],
      },
      {
        heading: "Why “just implement it properly” failed",
        paragraphs: [
          "Salesforce can be made to fit almost any process if you have an admin team and the appetite for it. We did not. Off-the-shelf quoting tools wanted our prices to look like their prices. E-sign lived in someone’s inbox, not on the deal. The cost was not only the subscriptions. It was Friday afternoons spent reconciling who had the latest version.",
        ],
      },
      {
        heading: "What we put in their place",
        paragraphs: [
          "A CRM that followed our sales process. Quotes with live prices and a signature in the same flow, so accepted quotes became orders instead of email attachments. A trade portal so customers could reorder without phoning. Xero for the accounts, connected both ways, with overdue reminders in our voice. Event tickets and PDF brochures generated from the same records. A website that sent enquiries into the same system.",
          "The business owns the code and the data. No per-seat fee. That is the offer I now make to other UK companies who have outgrown the pile of tools.",
        ],
      },
      {
        heading: "What this is not",
        paragraphs: [
          "It is not a productised CRM you log into. Hollis Interiors on our homepage is a demo so you can click the flows, not a client. If an off-the-shelf tool would genuinely do the job, we will say so on the first call. We only build when the mess is real.",
        ],
      },
    ],
  },
  {
    slug: "xero-connected-operations",
    funnel: "b2b",
    title: "Xero connected to operations, without Zapier | no default",
    h1Lead: "Payments should update",
    h1Ital: "the deal itself.",
    description:
      "Connect Xero to the rest of the business so paid invoices update the job, and overdue reminders go out in your voice, without a fragile chain of Zapier steps.",
    answer:
      "Xero is often the one tool a UK business is right to keep. The mess starts when accounts live in Xero and everyone else lives in a spreadsheet, so Friday is spent asking who has paid. The fix is a two-way connection to the system that already holds the job, not another automation plugin.",
    datePublished: published,
    cta: { to: "/contact", label: "Book a free 30-min chat" },
    sections: [
      {
        heading: "Keep Xero. Stop re-typing it.",
        paragraphs: [
          "Accounts teams need a proper ledger. We do not replace Xero with a homemade bookkeeping tool. We connect it so a payment landing in Xero updates the deal, and a job marked complete can raise the invoice without someone copying line items.",
        ],
      },
      {
        heading: "Why Zapier was a poor fit for us",
        paragraphs: [
          "Zapier is fine for a one-off “email me when this form submits”. It is a bad backbone for invoices. When a mapping breaks, nobody notices until a customer is chased for a bill they paid, or not chased for one they did not. The failure is silent, and it always happens on a Friday.",
          "Inside the company I rebuilt, overdue reminders went out on a schedule, in our voice, because the state of the invoice lived next to the state of the job. That is the difference between a connection and a Rube Goldberg machine of zaps.",
        ],
      },
      {
        heading: "What “connected” looks like in practice",
        paragraphs: [
          "Sales can see what is overdue without logging into Xero. Accounts can see which job an invoice belongs to without hunting a spreadsheet. Reminders are boring on purpose: polite, on time, stop when it is paid. If you already have a credit-control process, we shape the reminders around it rather than inventing a new one.",
        ],
      },
    ],
  },
  {
    slug: "trade-portal-instead-of-email-orders",
    funnel: "b2b",
    title: "A trade portal instead of orders by email | no default",
    h1Lead: "Stop taking reorders",
    h1Ital: "by email.",
    description:
      "Wholesale and trade customers already know what they want. A portal with their prices, their products and last time’s order beats another “same as last time” email.",
    answer:
      "If your trade customers email “same as last time” and someone in the office re-keys it, you do not need a storefront. You need their prices, their products and their previous order on a page they can submit themselves.",
    datePublished: published,
    cta: { to: "/contact", label: "Book a free 30-min chat" },
    sections: [
      {
        heading: "The email is the process",
        paragraphs: [
          "Wholesale and trade supply rarely fails because the website is ugly. It fails because the customer’s price list lives in a PDF, last month’s order lives in someone’s inbox, and stock lives in a spreadsheet that is wrong by 10am. The customer did nothing wrong. They used the only channel that works: email and the phone.",
        ],
      },
      {
        heading: "What a portal has to get right",
        paragraphs: [
          "Account pricing, not a public catalogue. Repeat order from last time, with the lines they actually buy. Availability that is honest enough that you are not confirming by phone anyway. A login the warehouse can also see, so the order is not re-typed into a second system.",
          "That is what I built when we replaced the pile of tools at my old employer, and it is a common first stage for the manufacturers and trade suppliers we talk to now.",
        ],
      },
      {
        heading: "What you can skip",
        paragraphs: [
          "You probably do not need a consumer checkout, abandoned-cart emails, or a blog. Those are ecommerce habits. Trade buyers want their list, their price, and a confirmation. If an off-the-shelf B2B platform already fits, we will tell you. If your pricing and packs are too specific, a small portal on top of a system you own is usually less painful than bending Shopify into a trade desk.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function guidesFor(funnel: GuideFunnel): Guide[] {
  return guides.filter((guide) => guide.funnel === funnel);
}

export function guidePath(guide: Guide): string {
  return `/guides/${guide.slug}`;
}

export const guideIndexCopy = {
  title: "Guides | Custom systems and pub websites | no default",
  description: `First-hand notes from ${SITE.founder} on replacing SaaS piles, connecting Xero, trade portals, and what a UK pub website actually needs to cost and contain.`,
  h1Lead: "Written from the work,",
  h1Ital: "not from a template.",
};
