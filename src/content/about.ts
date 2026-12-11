export const aboutContent = {
  hero: {
    mainImage: {
      src: "/images/about/about-hero-main.webp",
      alt: "A family in their renovated living room",
    },
    stripImage: {
      src: "/images/about/about-hero-strip.webp",
      alt: "Hands laying tiles during a home renovation",
    },
    paragraph:
      "Renovate. is a Nigerian home-transformation reality competition and media franchise. Real families bring real housing needs. Creative Designers develop solutions. Renovate. Craft Partners, collectively known on the show as Makers, help turn the winning vision into reality. Judges, the audience and brand partners shape the journey toward flagship Season 1 transformation.",
  },
  overview: {
    title: "What Renovate. is, and what it is not",
    columns: [
      "Renovate. is a show about homes, but it is mostly a show about people. A family brings a problem with the place they live. A designer brings an idea. Craftspeople bring the skill to make it real. The judges and the public decide which idea earns the build.",
      "Renovate. is a renovation show first. Once in a while, where the family's case needs it, we build a whole new home. Either way, the standard is the same: the finished home has to be safe, well made and right for the people who live in it.",
      // TODO: copy is cut off in the design, get the full text from the owner.
      "Renovate. was made for three reasons that we never separate. It has to be entertainment worth your evening. It has to be a transformation you can see. And it has to leave a family, and the people who worked on their home,",
      "The family is never a prop. Their housing problem is the challenge, not the family. Every family deserves dignity, respect and a voice. We will tell their stories, responsibly, ensuring that their circumstances are never reduced to entertainment.",
    ],
  },
  visionMission: [
    {
      title: "Our Vision",
      description:
        "To build a leading Nigerian transformation-media franchise where homes, human stories, design, craftsmanship, audience participation and brands come together to create entertainment people want to follow.",
      background: "color2",
    },
    {
      title: "Our Mission",
      description:
        "To turn real housing challenges into compelling transformation stories by bringing beneficiaries, designers, Makers, built-environment professionals and brands together through credible competition and real execution",
      background: "color3",
    },
  ],
  impact: {
    images: [
      {
        src: "/images/about/interior.jpg",
        alt: "Placeholder for an interior design render",
      },
      {
        src: "/images/about/worker.jpg",
        alt: "Placeholder for a smiling renovation worker",
      },
    ],
    title: "More Than A Home Transformation, A Moment of Possibilities",
    description:
      "A media and social impact format powered by Beavera Limited, designed to tackle real home deficiencies while empowering creative Nigerian professionals.",
  },
  founder: {
    initials: "SA",
    name: "Samson Adediji",
    role: "CEO Beavera Limited",
    quote:
      "Renovate. was born out of a simple observation: so many hardworking Nigerian families live in spaces that limit their health, dignity, and future, while incredible local architects and designers have few mainstream stages to shine. By bringing the public into the decision-making process, we turn entertainment into real social infrastructure.",
  },
  team: {
    title: "Meet the Team",
    members: [
      {
        name: "Samson Adediji",
        role: "Creator, Founder",
        imageAlt: "Placeholder portrait of Samson Adediji",
        src: "/images/about/sam.png",
      },
      {
        name: "Nnaemeka Ezebuiro",
        role: "Head of Operations/ Project Director",
        imageAlt: "Placeholder portrait of Nnaemeka Ezebuiro",
        src: "/images/about/emeka.png",
      },
      {
        name: "Abolade Adebayo",
        role: "Business Development Manager",
        imageAlt: "Placeholder portrait of Abolade Adebayo",
        src: "/images/about/abolade.png",
      },
      {
        name: "Funmilayo Bakinde",
        role: "Head of Marketing",
        imageAlt: "Placeholder portrait of Funmilayo Bakinde",
        src: "/images/about/funmi.png",
      },
      {
        name: "Daniel Alonge",
        role: "Head of Technology",
        imageAlt: "Placeholder portrait of Daniel Alonge",
        src: "/images/about/daniel.png",
      },
      {
        name: "Oluwatobi Babarinde",
        role: "Design Lead",
        imageAlt: "Placeholder portrait of Oluwatobi Babarinde",
        src: "/images/about/oluwatobi.png",
      },
    ],
  },
  company: {
    title: "Beavera Limited",
    description:
      "Beavera Limited is a registered Nigerian company dedicated to innovative media formats, urban social impact, and residential development solutions.",
    entityLabel: "Company Entity:",
    entity: "Beavera Limited (RC Registered)",
    locationLabel: "Location:",
    emailLabel: "General Inquiries:",
    whatsappLabel: "Official WhatsApp",
  },
} as const;
