// FAQ page content. All FAQ copy lives here, never in JSX.
//
// An item with `answer: null` has NO approved answer yet. The FAQ page must skip
// these items (and log a development-only warning listing them) until the owner
// supplies real text. Replace `null` with blocks and the item appears automatically.

export type FaqBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: { label?: string; text: string }[] };

export interface FaqItem {
  id: string; // used for deep links, e.g. /faq#application-fee
  question: string;
  answer: FaqBlock[] | null;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export const faqPage = {
  title: "Frequently Asked Questions",
  description:
    "Everything you need to know about Renovate., applications, participation, payments, voting and partnerships.",
  searchPlaceholder: "Find Answers Quickly",
  searchLabel: "Search the FAQ",
  noResults: "No answers found. Try different words, or contact us.",
  metaTitle: "FAQ | Renovate.",
  metaDescription:
    "Answers about Renovate.: applications, eligibility, fees, selection, voting, partnerships and where to watch.",
} as const;

// Layout note: the design shows two columns on desktop. The first three categories
// go in the left column and the last three in the right column, in this order.
export const faqCategories: FaqCategory[] = [
  {
    id: "about",
    title: "About Renovate. FAQ",
    items: [
      {
        id: "what-is-renovate",
        question: "What is Renovate.?",
        answer: [
          {
            type: "p",
            text: "Renovate. is a home-transformation reality show where talented Design Creatives compete to transform real family homes. It combines entertainment, creativity, competition and social impact, while giving viewers the opportunity to watch and participate in the journey.",
          },
        ],
      },
      {
        id: "tv-or-online",
        question: "Is Renovate. a television show or an online show?",
        answer: [
          {
            type: "p",
            text: "Renovate. is a filmed reality entertainment show that will be distributed across digital and broadcast platforms. Official viewing platforms will be announced before the premiere.",
          },
        ],
      },
      {
        id: "projects",
        question: "What are the different projects under Renovate.?",
        answer: [
          { type: "p", text: "Renovate. has three main content projects:" },
          {
            type: "list",
            items: [
              {
                label: "Renovate. Roadshow",
                text: "Community-based home transformation activities and special engagements.",
              },
              {
                label: "The Renovate. Show",
                text: "The main reality competition, presented in two acts: Act I – Competition and Act II – Transformation.",
              },
              {
                label: "Renovate. After",
                text: "Follow-up stories showing the families, homes and impact of the transformations.",
              },
            ],
          },
        ],
      },
      {
        id: "who-can-participate",
        question: "Who can participate in Renovate.?",
        answer: [
          {
            type: "p",
            text: "Renovate. is open to families, Design Creatives and Craft Partners who meet the requirements for their respective categories. Everyone else can also watch, follow and participate as an audience member.",
          },
        ],
      },
    ],
  },
  {
    id: "applications",
    title: "Applications, Registration and Eligibility FAQ",
    items: [
      {
        id: "who-can-apply",
        question: "Who can apply to Renovate.?",
        answer: [
          { type: "p", text: "There are three ways to participate:" },
          {
            type: "list",
            items: [
              {
                label: "Families",
                text: "Apply to have their homes considered for transformation.",
              },
              {
                label: "Design Creatives",
                text: "Apply to compete in the design competition.",
              },
              {
                label: "Craft Partners",
                text: "Register their skills and expertise to be considered for opportunities to contribute to the transformations.",
              },
            ],
          },
          { type: "p", text: "Each category has its own requirements and process." },
        ],
      },
      {
        id: "outside-lagos",
        question: "Can I apply if I live outside Lagos?",
        answer: [
          {
            type: "p",
            text: "Yes. Renovate. accepts applications from eligible families and Design Creatives across Nigeria, including all 36 states and the Federal Capital Territory. Selection will depend on programme requirements and logistics.",
          },
        ],
      },
      {
        id: "design-creative",
        question: "Who qualifies as a Design Creative?",
        answer: [
          {
            type: "p",
            text: "Interior designers, architects, interior architects, decorators, stylists and other individuals with relevant creative and spatial design skills can apply. Both emerging and established creatives are welcome, subject to the eligibility requirements.",
          },
        ],
      },
      {
        id: "craft-partners",
        question: "Who are Craft Partners?",
        answer: [
          {
            type: "p",
            text: "Craft Partners are skilled artisans and tradespeople who contribute practical skills to home transformations. They include carpenters, painters, electricians, plumbers, tilers, furniture makers, masons and other relevant professionals.",
          },
        ],
      },
      {
        id: "become-craft-partner",
        question: "How can I become a Craft Partner?",
        answer: [
          {
            type: "p",
            text: "You can register through the Craft Partners section of the Renovate. website. Provide your details, skills and relevant experience to be considered for opportunities to work on the transformations.",
          },
        ],
      },
      {
        id: "professional-qualifications",
        question: "Do I need professional qualifications to participate?",
        answer: [
          {
            type: "p",
            text: "Not necessarily. Applicants and registrants should demonstrate relevant skills and ability for their respective categories. Specific requirements will be provided during the process.",
          },
        ],
      },
      {
        id: "waitlist-before-applying",
        question: "Can I join the waitlist before applying?",
        answer: [
          {
            type: "p",
            text: "Yes. Joining the Renovate. waitlist is free and allows you to receive updates and application announcements. However, joining the waitlist does not count as submitting an application.",
          },
        ],
      },
    ],
  },
  {
    id: "fees",
    title: "Application Fees and Payments FAQ",
    items: [
      {
        id: "waitlist-free",
        question: "Is joining the Renovate. waitlist free?",
        answer: [{ type: "p", text: "Yes. Waitlist registration is completely free." }],
      },
      {
        id: "application-fee",
        question: "Is submitting an application free?",
        answer: [
          { type: "p", text: "No. Application fees apply to Families and Design Creatives:" },
          {
            type: "list",
            items: [
              { label: "Families", text: "₦5,000." },
              { label: "Design Creatives", text: "₦50,000." },
            ],
          },
          { type: "p", text: "Craft Partner registration is completely free." },
        ],
      },
      {
        id: "why-fee",
        question: "Why do I have to pay an application fee?",
        answer: [
          {
            type: "p",
            text: "The application fee is part of the formal application process. It does not guarantee selection or participation in the show.",
          },
        ],
      },
      {
        id: "how-to-pay",
        question: "How do I pay my application fee?",
        answer: [
          {
            type: "p",
            text: "Payments should be made through the official Renovate. application portal using the available payment options. Avoid making payments to personal accounts or unauthorized individuals.",
          },
        ],
      },
      {
        id: "fee-guarantee",
        question: "Does paying the application fee guarantee selection?",
        answer: [
          {
            type: "p",
            text: "No. Payment only completes the financial requirement for applying. All applications are subject to eligibility checks and the selection process.",
          },
        ],
      },
      {
        // NOTE FOR OWNER: this answer and the next one need to be consistent with each
        // other and with a real, published refund policy.
        id: "refund-unsuccessful",
        question: "Can I get a refund if my application is unsuccessful?",
        answer: [
          {
            type: "p",
            text: "An application fee does not automatically become refundable if an applicant is unsuccessful. Refunds, where applicable, will be handled according to Renovate.’s published refund policy.",
          },
        ],
      },
      {
        id: "refund-after-submit",
        question: "Can I get a refund after submitting my application?",
        answer: [
          {
            type: "p",
            text: "No. All application fees are non-refundable once an application has been submitted. Please review the application requirements carefully before making payment and submitting your application.",
          },
        ],
      },
    ],
  },
  {
    id: "selection",
    title: "Selection and Participation FAQ",
    items: [
      {
        id: "after-submit",
        question: "What happens after I submit my application?",
        answer: [
          {
            type: "p",
            text: "Your application will be reviewed. Shortlisted applicants may be contacted for additional information, verification, interviews or further assessments.",
          },
        ],
      },
      {
        id: "how-selected",
        question: "How are participants selected?",
        answer: [
          {
            type: "p",
            text: "Applicants are assessed according to the requirements of their respective categories. Selection considers factors such as eligibility, suitability, skills and the needs of the production.",
          },
        ],
      },
      {
        id: "home-guarantee",
        question: "Does applying guarantee that my home will be transformed?",
        answer: [
          {
            type: "p",
            text: "No. Submitting an application does not guarantee selection or a home transformation. Selected families will be determined through the official selection process and competition.",
          },
        ],
      },
      {
        id: "on-camera",
        question: "Will selected participants appear on camera?",
        answer: [
          {
            type: "p",
            text: "Yes. Renovate. is a filmed reality show. Selected participants should expect their activities and experiences to be recorded. Further details will be provided in the participation agreements.",
          },
        ],
      },
    ],
  },
  {
    id: "voting",
    title: "Competition and Voting FAQ",
    items: [
      {
        id: "show-structure",
        question: "How is The Renovate. Show structured?",
        answer: [
          { type: "p", text: "The show has two acts:" },
          {
            type: "list",
            items: [
              {
                label: "Act I – Competition",
                text: "Design Creatives take on challenges and compete to demonstrate their creativity and skills.",
              },
              {
                label: "Act II – Transformation",
                text: "The competition moves into the practical transformation of a selected family’s home.",
              },
            ],
          },
        ],
      },
      {
        id: "viewers-vote",
        question: "Can viewers vote during the competition?",
        answer: [
          {
            type: "p",
            text: "Yes. Viewers will have opportunities to participate through the official voting platform during designated voting periods.",
          },
        ],
      },
      {
        id: "voting-free",
        question: "Is voting free?",
        answer: [
          {
            type: "p",
            text: "No. Voting is paid, at ₦100 per vote. Official voting dates, instructions and rules will be announced before voting opens.",
          },
        ],
      },
      {
        id: "voting-guarantee",
        question: "Does voting guarantee that my favourite contestant will win?",
        answer: [
          {
            type: "p",
            text: "No. Voting is one part of audience participation. Winners will be determined according to the official competition and judging rules.",
          },
        ],
      },
      {
        id: "vote-more-than-once",
        question: "Can I vote more than once?",
        answer: [
          {
            type: "p",
            text: "Yes, subject to the voting limits and rules established for each voting period. All votes must be submitted through the official voting platform.",
          },
        ],
      },
    ],
  },
  {
    id: "partnerships",
    title: "Partnerships and Viewing FAQ",
    items: [
      {
        id: "brand-partner",
        question: "How can my brand partner with Renovate.?",
        answer: [
          {
            type: "p",
            text: "Brands and organizations can partner with Renovate. through sponsorships, product placements, materials, services, brand visibility and other collaboration opportunities. Contact our partnerships team through the official website.",
          },
        ],
      },
      {
        id: "production-partner",
        question: "Can I become a production or technical partner?",
        answer: [
          {
            type: "p",
            text: "Yes. Individuals and organizations with relevant products, services or expertise can express interest through the official contact channels.",
          },
        ],
      },
      {
        id: "where-to-watch",
        question: "Where can I watch Renovate.?",
        answer: [
          {
            type: "p",
            text: "Official viewing platforms and release schedules will be announced through the Renovate. website and verified social media channels.",
          },
        ],
      },
      {
        id: "stay-updated",
        question: "How can I stay updated about Renovate.?",
        answer: [
          {
            type: "p",
            text: "Join the free waitlist and follow Renovate.’s official social media platforms for announcements, application updates, voting information and episode releases.",
          },
        ],
      },
      {
        id: "contact",
        question: "How can I contact Renovate.?",
        answer: [
          {
            type: "p",
            text: "For general enquiries, application support or partnership opportunities, use the contact details provided on the official Renovate. website.",
          },
        ],
      },
    ],
  },
];
