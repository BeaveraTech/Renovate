// Copy for the three confirmation emails (from Renovate_emails.pdf).
// Copy lives here, never inside the templates. Colors, links and the social row
// come from the email theme and `siteConfig` / `socialLinks`, not from this file.
//
// Greeting: the template renders `${greeting} ${name},` where `name` is the
// first name derived from the form (see src/lib/email/names.ts). If no usable
// name exists, it renders `${greeting},`.

export type EmailButtonTarget = "home" | "about" | "guide";

export interface EmailSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Optional button shown at the end of this section. */
  button?: { label: string; target: EmailButtonTarget };
}

export interface EmailContent {
  subject: string;
  /** Inbox preview text. Proposed by us, NOT in the original PDF: confirm with the owner. */
  preheader: string;
  greeting: string;
  intro: string[];
  sections: EmailSection[];
  /** Buttons shown after the sections (before the social row). */
  buttons: { label: string; target: EmailButtonTarget }[];
  /** Label above the social links row. */
  socialLabel: string;
  closing: string[];
  signOff: string[];
}

export const emailTagline = "We Transform What Is Possible…";

export const waitlistEmail: EmailContent = {
  subject: "You’re on the List! Welcome to Renovate 🎉",
  preheader: "You’re officially on the Renovate waitlist. Here’s what happens next.",
  greeting: "Hello",
  intro: [
    "You’re officially on the Renovate waitlist!",
    "Thank you for taking the first step towards being part of something exciting. We’re bringing together creativity, entertainment and the power of transformation to reimagine spaces and tell stories that inspire.",
    "Whether you’re hoping to have your space transformed, follow the journey or simply be part of the Renovate community, we’re glad to have you here.",
  ],
  sections: [
    {
      heading: "What’s next?",
      bullets: [
        "Be among the first to receive updates about the show.",
        "Get exclusive announcements about applications and participation opportunities.",
        "Discover inspiring design ideas, transformation stories and expert tips.",
        "Stay informed about exciting opportunities within the Renovate community.",
      ],
    },
    {
      heading: "Here’s a little something for you!",
      paragraphs: [
        "As a member of our waitlist, you’ll get access to our free Renovate Home Inspiration & Transformation Guide, packed with ideas to help you think differently about your space.",
      ],
      // TODO: the PDF promises the guide but gives no link. The button is only shown
      // when the `guide` target has a URL (EMAIL_GUIDE_URL). Label is proposed, confirm with the owner.
      button: { label: "Get the free guide", target: "guide" },
    },
    {
      heading: "Help us spread the word!",
      paragraphs: [
        "Know someone whose home deserves a transformation? Someone who loves beautiful spaces or would enjoy being part of this journey?",
        "Share Renovate with them. Your recommendation could help us discover our next transformation story.",
      ],
      button: { label: "Share Renovate with a friend", target: "home" },
    },
  ],
  buttons: [],
  socialLabel: "Follow us on social media",
  closing: ["The transformation starts here. And we’re glad you’re part of it.", "Welcome to Renovate!"],
  signOff: ["The Renovate Team"],
};

export const partnerEmail: EmailContent = {
  subject: "Thank You for Your Interest in Partnering with Renovate",
  preheader: "Thanks for your interest in partnering with Renovate. Here’s what happens next.",
  greeting: "Hello",
  intro: [
    "Thank you for expressing interest in partnering with Renovate!",
    "We’re excited about the possibility of working together.",
    "Renovate is more than a home transformation show. It is an entertainment and social impact platform bringing together brands, industry professionals, creative talents and families to create meaningful transformation stories.",
    "We believe the right partnerships can create value beyond traditional brand placements, providing opportunities for product visibility, audience engagement, storytelling and meaningful brand association.",
  ],
  sections: [
    {
      heading: "What happens next?",
      paragraphs: [
        "Our partnerships team will review your submission and reach out to discuss your organisation’s interests, objectives and potential areas of collaboration.",
        "In the meantime, we’d love to introduce you to some of the opportunities available through Renovate, including:",
      ],
      bullets: [
        "Category sponsorships.",
        "Product placement and brand integration.",
        "Strategic brand partnerships.",
        "Media and publicity collaborations.",
        "Experiential activations and audience engagement.",
      ],
    },
  ],
  buttons: [{ label: "Explore Renovate", target: "about" }],
  socialLabel: "View our social media",
  closing: ["We look forward to exploring what we can build together."],
  signOff: ["Warm regards,", "Partnerships Team", "Renovate"],
};

export const craftPartnerEmail: EmailContent = {
  subject: "Your Creativity Deserves the Spotlight! Welcome to Renovate",
  preheader: "Thanks for your interest in becoming a Renovate Craft Partner.",
  greeting: "Hello",
  intro: [
    "Thank you for expressing interest in becoming a Craft Partner with Renovate!",
    "We believe every great transformation is made possible by talented people who bring ideas to life.",
    "At Renovate, we’re creating a platform where creativity meets opportunity, and where the people behind beautiful, functional and inspiring spaces get the recognition they deserve.",
    "Whether you’re an interior designer, architect, artisan, furniture maker, installer or skilled craft professional, there’s a place for your talent in the Renovate story.",
  ],
  sections: [
    {
      heading: "What happens next?",
      paragraphs: [
        "Our team will review your submission and reach out regarding potential opportunities to participate in the Renovate ecosystem.",
        // NOTE FOR OWNER: the Craft Partner form does not ask for a portfolio, so this
        // sentence promises something we don't collect. Consider rewording.
        "We look forward to learning more about your expertise, portfolio and the value you can bring to the platform.",
      ],
    },
  ],
  buttons: [{ label: "Explore Renovate", target: "about" }],
  socialLabel: "Follow us on social media",
  closing: [
    "Your hands create. Your ideas transform. Your work deserves to be seen.",
    "Welcome to the Renovate community!",
  ],
  signOff: ["The Renovate Team"],
};

// Footer text shown under every email. PROPOSED, not in the PDF. Needs owner / legal review.
export const emailFooter = {
  reason: {
    waitlist: "You’re receiving this email because you joined the Renovate waitlist on our website.",
    partner: "You’re receiving this email because you requested a partnership with Renovate on our website.",
    craft: "You’re receiving this email because you registered as a Craft Partner on the Renovate website.",
  },
  optOut: "If you no longer want to hear from us, just reply to this email and let us know.",
  company: "Beavera Limited, Lagos, Nigeria",
} as const;
