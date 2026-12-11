export const partnerContent = {
  hero: {
    title: "Partner With Renovate.",
    wordmark: "Renovate.",
    description:
      "Align your brand with a high-engagement, purpose-driven reality show reaching millions of families, young viewers, Design Creatives, skilled Craftmen/women, real estate enthusiasts, and brands through entertainment, creativity and social impact.",
    buttonLabel: "Request the sponsorship deck",
    portraitsAlt: "Placeholder portraits of Renovate. partners",
    mainImage: {
      src: "/images/partner/partner-hero.png",
      alt: "Placeholder for Renovate. partners",
      width: 560,
      height: 560,
    },
  },
  why: {
    title: "Why Partner With Us",
    subtitle: "A Partnership That Goes Beyond Advertising.",
    items: [
      {
        title: "Brand Visibility",
        description: "Connect with audiences across multiple platforms.",
        icon: "megaphone",
      },
      {
        title: "Content Integration",
        description: "Showcase your products through real experiences.",
        icon: "video",
      },
      {
        title: "Audience Engagement",
        description: "Connect with consumers and communities.",
        icon: "users",
      },
      {
        title: "Social Impact",
        description: "Contribute to better living and creative opportunities.",
        icon: "heart",
      },
    ],
  },
  opportunities: {
    title: "Sponsorship Opportunities",
    items: [
      {
        title: "Headline Sponsor",
        description:
          "Official naming rights and the highest level of brand association, with your brand name incorporated into the official show title and prominent visibility across agreed show, broadcast and promotional platforms.",
        icon: "home",
      },
      {
        title: "Title Sponsor",
        description:
          'Exclusive broadcast naming rights ("Renovate sponsored by [Your Brand]"), with prominent brand recognition, sponsorship attribution and integrated visibility across agreed show and promotional platforms.',
        icon: "chart",
      },
      {
        title: "Category / Material Sponsors",
        description:
          "For cement, paint, roofing, interior, decor, lighting, and fitting manufacturers. Product placement integrated naturally into real home transformations.",
        icon: "chart",
      },
      {
        title: "Partner Sponsor",
        description:
          "Beverage/refreshment, home insurance, production/media, fashion and hospitality, and logistics companies empowering the renovation process.",
        icon: "chart",
      },
      {
        title: "Media and Distribution Partner",
        description:
          "Collaborate with Renovate. to extend content distribution, increase visibility and support the promotion of the show and its associated activities.",
        icon: "home",
      },
      {
        title: "Project and Roadshow Partnerships",
        description:
          "Support specific transformation projects, roadshows, community activities or special initiatives within the Renovate. platform.",
        icon: "chart",
      },
    ],
  },
  craftPartner: {
    title: "Partner with Renovate. as a Craft Partner",
    description:
      "The people who make the design real. Craft Partners are skilled firms and professionals, from carpenters and electricians to plumbers, tilers, painters and furniture makers, who deliver the work on screen. They are seen as the experts they are, with recognition for their skill and a profile that helps customers find them.",
    buttonLabel: "Become a Craft Partner",
    image: {
      src: "/images/partner/craft.jpg",
      alt: "A craftsman fitting electrical wiring into a fuse box",
      width: 600,
      height: 500,
    },
  },
  platform: {
    title: "A Platform for Everyone.",
    description:
      "From everyday viewers and homeowners to young creatives, professionals and industry stakeholders, Renovate. connects with audiences through relatable stories and remarkable transformations.",
    images: [
      {
        src: "/images/partner/family1.jpg",
        alt: "Placeholder for a family watching a renovation story",
        width: 415,
        height: 277,
      },
      {
        src: "/images/partner/creatives1.jpg",
        alt: "Placeholder for creative professionals collaborating",
        width: 415,
        height: 277,
      },
      {
        src: "/images/partner/workshop1.jpg",
        alt: "Placeholder for a home renovation workshop",
        width: 415,
        height: 277,
      },
    ],
  },
  pillars: {
    title: "Renovate. Core Pillars",
    items: [
      {
        number: "01",
        title: "Entertainment",
        description:
          "Competition, creative challenges, personalities, human stories and remarkable reveals that give audiences something exciting to watch and follow.",
      },
      {
        number: "02",
        title: "Transformation",
        description:
          "Real homes, practical challenges and innovative solutions that demonstrate what is possible when creativity meets craftsmanship.",
      },
      {
        number: "03",
        title: "Social Impact",
        description:
          "A commitment to promoting dignity, functionality, safety, accessibility and better living experiences while creating opportunities for Nigerian creative professionals and skilled Makers.",
      },
    ],
  },
  pack: {
    title: "Request the Partner Pack",
    description:
      "Fill out the form below to receive our confidential Season One Sponsor Deck & Opportunity Breakdown",
    submitLabel: "Submit",
    fields: {
      companyName: "Company / Organization Name",
      contactName: "Contact Person Name",
      email: "Corporate Email Address",
      phone: "Phone / WhatsApp Number",
      interest: "Partnership Interest",
      placeholder: "Type here",
      select: "Select",
      options: [
        { label: "Headline Sponsor", value: "title" },
        { label: "Title Sponsor", value: "headline" },
        { label: "Category / Material Sponsor", value: "material" },
        { label: "Barter Sponsor", value: "barter" },
        { label: "Media and Distribution Partner", value: "media" },
        { label: "Project Partnership", value: "project" },
      ],
    },
  },
} as const;
