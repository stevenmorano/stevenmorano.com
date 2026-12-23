export type NavigationItem = {
  label: string;
  href: string;
};

export type ProofPoint = {
  value: string;
  label: string;
  context: string;
};

export type Capability = {
  number: string;
  title: string;
  description: string;
};

export type ExperiencePosition = {
  role: string;
  period: string;
  summary: string;
};

export type ExperienceItem = {
  company: string;
  companyNote?: string;
  period: string;
  role?: string;
  summary?: string;
  positions?: ExperiencePosition[];
  highlight?: string;
};

export type ProfileLink = {
  label: string;
  description: string;
  href: string;
  external?: boolean;
};

export const siteContent = {
  identity: {
    name: "Steven Morano",
    location: "Westchester, New York",
    availability: "Seeking full-time remote & hybrid roles in marketing operations, MarTech & applied AI",
    headline: "Marketing is my career. Technology is how I work.",
    introduction:
      "I bring 10+ years of marketing experience across growth strategy, marketing operations, CRM, automation, and ecommerce—backed by an engineering foundation and hands-on AI-assisted application development.",
    signature:
      "Marketing operations / CRM & automation / Applied AI / Growth & ecommerce",
    email: "steven@stevenmorano.com",
    portrait: "/images/steven-morano.png",
  },
  targetAreas: [
    "Marketing operations & MarTech",
    "CRM & automation",
    "Applied AI & business technology",
    "Growth strategy",
    "Ecommerce & digital commerce",
    "Product operations",
    "Business systems & process improvement",
  ],
  navigation: [
    { label: "Experience", href: "/#experience" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/#about" },
    { label: "Connect", href: "/#connect" },
  ] satisfies NavigationItem[],
  proof: [
    {
      value: "10+",
      label: "Years in marketing",
      context:
        "Marketing operations, growth strategy, paid acquisition, CRM, automation, and ecommerce.",
    },
    {
      value: "$6M",
      label: "Annual ad spend managed",
      context:
        "Paid media responsibility across ecommerce and consumer-product accounts at Basis.",
    },
    {
      value: "$100K–$300K",
      label: "Monthly ad spend",
      context:
        "Managed alongside custom GoHighLevel CRM, funnels, and sales workflows at Above Ave.",
    },
    {
      value: "~10",
      label: "Team members led",
      context:
        "Oversaw video production, appointment setting, funnel development, and ad operations.",
    },
  ] satisfies ProofPoint[],
  capabilities: [
    {
      number: "01",
      title: "Marketing operations & MarTech",
      description:
        "CRM architecture, GoHighLevel systems built from scratch, email and SMS automation, lead routing, appointment scheduling, and operational workflows that align marketing with sales.",
    },
    {
      number: "02",
      title: "Growth, paid media & ecommerce",
      description:
        "Direct-response acquisition anchored in Meta advertising, funnel strategy, creative direction, Shopify storefront operations, and full-funnel conversion systems.",
    },
    {
      number: "03",
      title: "Applied AI & business systems",
      description:
        "Systems thinking grounded in design engineering, paired with practical AI-assisted software development to prototype workflows, automate operations, and build working tools.",
    },
  ] satisfies Capability[],
  experience: [
    {
      company: "Smart Marketing Digital",
      period: "January 2024 – Present",
      role: "Independent Marketing & Technology Consultant",
      summary:
        "Project-based consulting alongside independent technology projects, AI-assisted application development, and continuous technical skill-building. Paid client engagements focus on marketing operations, CRM, automation, websites, and analytics, kept distinct from the independent software projects in my portfolio.",
    },
    {
      company: "Above Ave",
      period: "January 2022 – December 2023",
      role: "Director of Marketing Operations",
      summary:
        "Led marketing operations and growth execution for an online education and consulting business, overseeing approximately 10 team members across video production, appointment setting, funnel development, and advertising operations while managing $100K–$300K in monthly advertising spend.",
      highlight:
        "Built GoHighLevel systems from scratch, connecting CRM integration, email and SMS automation, lead routing, appointment scheduling, and sales workflows.",
    },
    {
      company: "Soul Ahimsa",
      period: "January 2020 – January 2022",
      role: "Founder, Ecommerce & Digital Marketing",
      summary:
        "Founded and operated a direct-to-consumer brand end to end—owning brand positioning, Shopify storefront operations, digital acquisition, product photography, creative, lifecycle email, customer communication, inventory, and fulfillment.",
    },
    {
      company: "Basis",
      period: "June 2017 – December 2019",
      positions: [
        {
          role: "Senior Media Buyer",
          period: "December 2018 – December 2019",
          summary:
            "Promoted to lead high-volume acquisition across ecommerce and consumer brands, with Meta advertising as primary paid media focus alongside supporting channel testing. Focused heavily on Autobrush during its early growth phase while directing creative iteration and managing virtual assistants.",
        },
        {
          role: "Business Development & Media Buyer",
          period: "June 2017 – December 2018",
          summary:
            "Combined client acquisition with hands-on direct-response media buying across ecommerce accounts, building campaign structures, testing creative angles, and scaling paid social spend.",
        },
      ],
      highlight:
        "Managed up to $6M in annual advertising spend, with primary expertise in Meta advertising, early-phase Autobrush ecommerce growth, virtual assistant management, and creative direction.",
    },
    {
      company: "Digital Chair Inc.",
      period: "May 2014 – December 2016",
      positions: [
        {
          role: "Digital Marketing / Sales",
          period: "May 2015 – December 2016",
          summary:
            "Worked directly with small and local businesses on paid search, SEO, content, social media, and lead generation—translating business goals into practical digital marketing plans.",
        },
        {
          role: "Web Developer",
          period: "May 2014 – April 2015",
          summary:
            "Built and maintained client websites, connecting front-end implementation directly to marketing structure, usability, and lead capture.",
        },
      ],
    },
    {
      company: "Bolt Technology Corp.",
      companyNote: "Subsequently became part of Teledyne Marine",
      period: "April 2007 – September 2012",
      role: "Design Engineer",
      summary:
        "My technical foundation. Designed mechanical components and engineering documentation for marine seismic equipment, collaborating closely across engineering, manufacturing, and business leadership. That structured, root-cause approach to complex systems still shapes how I diagnose marketing and operational problems today.",
    },
  ] satisfies ExperienceItem[],
  about: {
    lead:
      "I have always been the person people call when technology stops cooperating.",
    paragraphs: [
      "I have always been unusually comfortable learning unfamiliar technology and figuring out how systems work. If a process breaks, I want to trace the root cause. If a tool is confusing, I keep working with it until it makes sense.",
      "That instinct started in design engineering and carried straight into 10+ years of digital marketing, ecommerce, Meta paid acquisition, CRM architecture, marketing automation, and now AI-assisted application development.",
      "What interests me most is the systems and problem-solving side of marketing and technology: finding operational friction, connecting tools cleanly, and building practical workflows that teams can actually rely on.",
    ],
    origin: {
      title: "An engineering foundation",
      description:
        "Before moving into marketing, I spent more than five years as a Design Engineer at Bolt Technology Corp. (which subsequently became part of Teledyne Marine). Engineering trained me to think in systems, verify details carefully, and work cleanly across technical and non-technical teams.",
    },
    interests: [
      "World travel",
      "Skiing",
      "Backpacking",
      "Sailing",
      "Cycling",
      "Photography",
      "Custom PCs",
      "Personal finance",
      "Digital organization",
    ],
  },
  links: {
    primary: [
      {
        label: "LinkedIn",
        description: "My professional background and updates",
        href: "https://www.linkedin.com/in/stevenmorano/",
        external: true,
      },
      {
        label: "GitHub",
        description: "Selected public repositories and experiments",
        href: "https://github.com/stevenmorano",
        external: true,
      },
      {
        label: "X / Twitter",
        description: "Technology, marketing, AI, and things I am learning",
        href: "https://x.com/SteveMorano",
        external: true,
      },
      {
        label: "Email",
        description: "The easiest way to reach me directly",
        href: "mailto:steven@stevenmorano.com",
      },
    ] satisfies ProfileLink[],
    elsewhere: [
      {
        label: "Smart Marketing Digital",
        description: "Independent marketing consulting practice",
        href: "https://smart.stevenmorano.com",
        external: true,
      },
      {
        label: "Steve Labs",
        description: "Experimental creative coding and physics sandboxes",
        href: "https://github.com/stevenmorano/steve-labs-1",
        external: true,
      },
      {
        label: "Travel Archive",
        description: "Stories from a long solo trip through Southeast Asia and beyond",
        href: "https://travelingsteven.wordpress.com/",
        external: true,
      },
    ] satisfies ProfileLink[],
  },
} as const;
