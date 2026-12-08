const homeImages = {
  families: {
    src: "/images/home/families.jpg",
    alt: "Family discussing renovation plans together at home",
    width: 1024,
    height: 1024,
  },
  architects: {
    src: "/images/home/architects.jpg",
    alt: "Architect reviewing a home design with colleagues",
    width: 928,
    height: 1152,
  },
  interiorDecorator: {
    src: "/images/home/interior-decorator.jpg",
    alt: "Interior decorator developing a room design at a desk",
    width: 1024,
    height: 1024,
  },
  tilers: {
    src: "/images/home/tilers.jpg",
    alt: "Craftsperson laying floor tiles during a renovation",
    width: 928,
    height: 1152,
  },
  problem1: {
    src: "/images/home/problem1.png",
    alt: "Workers at an unfinished and damaged home",
    width: 512,
    height: 305,
  },
  problem2: {
    src: "/images/home/problem2.png",
    alt: "Designer reviewing a home plan with a colleague",
    width: 512,
    height: 305,
  },
  judge: {
    src: "/images/home/judges.jpg",
    alt: "Judge seated at a home-design competition",
    width: 928,
    height: 1152,
  },
  interiorDesigners: {
    src: "/images/home/interiror-designers.jpg",
    alt: "Interior designer arranging a scale model of a home",
    width: 1024,
    height: 1024,
  },
  electricians: {
    src: "/images/home/electricians.jpg",
    alt: "Electrician inspecting a residential electrical panel",
    width: 896,
    height: 1200,
  },
  plumbers: {
    src: "/images/home/plumbers.jpg",
    alt: "Plumber working beneath a kitchen sink",
    width: 150,
    height: 140,
  },
} as const;

export const homeContent = {
  hero: {
    eyebrow: "Season 1",
    headline: {
      firstLine: "THE NEXT BIG REVEAL STARTS HERE.",
    },
    description:
      "Designers compete. Families get transformed. Nigeria decides. Watch design creatives battle their ideas, skills and creativity to transform real homes into places families deserve to live.",

    joinLabel: "Join Waitlist",
    partnerLabel: "Partner With Us",
    backgroundImage: {
      src: "/images/home/hero-bg.png",
      alt: "A family viewing their renovated home beside a damaged room",
    },
    badge: "A Live Home Transformation Reality Show",
  },
  problems: {
    title: "Two Real Problems, One Purpose",
    description:
      "Renovate. started with two problems that most people already see and few people fix.",
    items: [
      {
        title: "Living Conditions Need to Change",
        description:
          "Nigeria is short of about 14.9 million homes. Behind that number are families in houses that leak, crowd, overheat or fall apart around them. ",
        image: homeImages.problem1,
      },
      {
        title: "Skilled Talent Lacks a Platform",
        description:
          "Nigeria has gifted designers, carpenters, electricians, plumbers and tilers. Many of them work hard and are known only on their street. ",
        image: homeImages.problem2,
      },
    ],
  },
  solution: {
    title: "The Solution",
    description:
      "Renovate. puts the two together. A family gets a home that finally works for them. The people who make it happen get seen, on a stage, by the whole country.",
  },
  steps: {
    title: "The Show in 3 Steps",
    items: [
      {
        number: "01",
        title: "Apply",
        description:
          "Families submit their stories. We verify candidates and select homes in dire need of transformation. The waitlist is open now.",
      },
      {
        number: "02",
        title: "Compete",
        description:
          "Each designer builds a plan around the family's real problem, then defends it in front of the judges. The judges and the public decide who moves on.",
      },
      {
        number: "03",
        title: "Transform",
        description:
          "The winning plan is built for real, with skilled Craft Partners doing the work on screen. The judges return to score the actual result, and the family walks into their transformed home.",
      },
    ],
  },
  judges: {
    title: "Meet The Judges",
    description: "Guided by confirmed industry leaders and master crafts-personnel.",
    // TODO: confirm real judges.
    items: [
      {
        name: "Aisha Ishaku",
        role: "Design Expert",
        image: {
          src: "/images/home/aisha.jpeg",
          alt: "Portrait of judge Aisha Ishaku",
          width: 928,
          height: 1152,
        },
      },
      {
        name: "",
        role: "",
        image: {
          src: "",
          alt: "Portrait of judge Ibukun Awosika",
          width: 928,
          height: 1152,
        },
      },
      {
        name: "",
        role: "",
        image: {
          src: "",
          alt: "Portrait of judge Sir Folajomi",
          width: 928,
          height: 1152,
        },
      },
      {
        name: "",
        role: "",
        image: {
          src: "",
          alt: "Portrait of judge Titi Ogufere",
          width: 928,
          height: 1152,
        },
      },

      {
        name: "",
        role: "",
        image: {
          src: "",
          alt: "Portrait of judge Sir Folajomi",
          width: 928,
          height: 1152,
        },
      },
    ],
  },
  cast: {
    title: "Who Is On The Show",
    roles: [
      { name: "Families", image: homeImages.families },
      { name: "Judges", image: homeImages.judge },
      { name: "Architects", image: homeImages.architects },
      { name: "Interior Decorator", image: homeImages.interiorDecorator },
      { name: "Interior Designers", image: homeImages.interiorDesigners },
      { name: "Electricians", image: homeImages.electricians },
      { name: "Plumbers", image: homeImages.plumbers },
      { name: "Tilers", image: homeImages.tilers },
    ],
    badge: "Many families and skills. One shared transformation.",
  },
  watch: {
    title: "Watch the Transformations Unfold",
    description:
      "Every plan, every argument and every reveal lives on our YouTube channel. Watch the stories behind the families, see how the designers think, and follow each home from the first sketch to the moment the door opens.",
    teaserBadge: "Teaser",
    teaserCaption: "Could you fix this 3-bedroom home in 14 days?",
    teaserTitle: "Official Season One Teaser",
    channelName: "Renovate TV",
    subscribeLabel: "Subscribe On YouTube",
    notifyLabel: "Get Notified At launch",
    teaserImageAlt: "Placeholder for the Official Season One Teaser video",
  },
  applications: {
    eyebrow: "Season One Applications",
    title: "Ready to be part of Season One?",
    description:
      "Whether you're a skilled Designer looking to build your brand or a Family seeking home restoration. Join our waitlist today.",
    updates:
      "Join the waitlist to receive updates and be among the first to know when official applications open",
    disclaimer: "Joining the waitlist does not guarantee selection.",
    familyLabel: "Join as a Family",
    designerLabel: "Join as a Design Creative",
  },
  partner: {
    eyebrow: "PARTNER WITH RENOVATE",
    title: "Make your brand part of the transformation.",
    description:
      "Renovate creates a platform where brands meet audiences through entertainment, creativity, home improvement and meaningful social impact.",
    benefits: [
      "Brand visibility across show and digital platforms",
      "Real product integration into home transformations",
      "Audience engagement and community activation",
      "Content, storytelling and campaign opportunities",
      "Strategic partnership and category opportunities",
    ],
    buttonLabel: "Explore Partnership Opportunities",
  },
} as const;
