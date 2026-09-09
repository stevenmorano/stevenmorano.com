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

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlight?: string;
};

export type ProjectItem = {
  title: string;
  eyebrow: string;
  status: string;
  description: string;
  tags: string[];
  href?: string;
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
    availability: "Open to remote and hybrid marketing roles",
    headline: "Marketing is my career. Technology is how I work.",
    introduction:
      "I have spent more than a decade across growth, marketing operations, ecommerce, and digital strategy. I also use AI to build apps, test ideas, and turn practical problems into working tools.",
    signature: "Marketing operations / AI tools / Useful software",
    email: "steven@stevenmorano.com",
    portrait: "/images/steven-morano.png",
  },
  navigation: [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Connect", href: "#connect" },
  ] satisfies NavigationItem[],
  proof: [
    {
      value: "12+",
      label: "Years in marketing",
      context: "Operations, growth, paid acquisition, ecommerce, and lifecycle.",
    },
    {
      value: "$6M",
      label: "Annual media responsibility",
      context: "Managed across ecommerce and consumer-product accounts.",
    },
    {
      value: "75%",
      label: "Lead growth",
      context: "Delivered through stronger funnels, messaging, and follow-up.",
    },
    {
      value: "150%",
      label: "Enrollment growth",
      context: "Created by improving the full acquisition journey.",
    },
  ] satisfies ProofPoint[],
  capabilities: [
    {
      number: "01",
      title: "Marketing operations",
      description:
        "CRM, lifecycle email, lead flow, reporting, automation, and the day-to-day systems that keep marketing and sales organized.",
    },
    {
      number: "02",
      title: "Growth and acquisition",
      description:
        "Paid media, funnels, landing pages, ecommerce, creative testing, and figuring out where the budget is actually working.",
    },
    {
      number: "03",
      title: "AI and software",
      description:
        "I use AI to research, prototype, automate repetitive work, and build small tools. I am not a traditional developer, but I am very comfortable learning software.",
    },
  ] satisfies Capability[],
  experience: [
    {
      company: "Smart Marketing Digital",
      role: "Marketing Operations & Growth Consultant",
      period: "2024 - Present",
      summary:
        "An independent consulting practice for select client engagements involving marketing strategy, CRM, automation, websites, paid acquisition, and analytics. It also gives me a practical environment for testing new AI-assisted workflows.",
    },
    {
      company: "Above Ave",
      role: "Director of Marketing Operations",
      period: "2022 - 2023",
      summary:
        "Led strategy and operations for an online education and consulting company, connecting paid media, lifecycle campaigns, CRM systems, webinars, content, and sales follow-up into a more accountable growth engine.",
      highlight:
        "75% more leads, 150% more enrollments, 100% revenue growth, and a 50% shorter sales cycle.",
    },
    {
      company: "Soul Ahimsa",
      role: "Founder, Ecommerce & Digital Marketing",
      period: "2020 - 2022",
      summary:
        "Built and operated a direct-to-consumer brand from the storefront outward: positioning, Shopify, acquisition, photography, creative, email, customer communication, inventory, and fulfillment.",
    },
    {
      company: "BASIS",
      role: "Senior Media Buyer",
      period: "2017 - 2019",
      summary:
        "Worked across multiple ecommerce brands before focusing heavily on Autobrush during its early growth phase. Managed multichannel acquisition across Google, Meta, YouTube, Amazon, TikTok, Pinterest, and other platforms for ecommerce and consumer brands.",
      highlight:
        "Up to $6M in annual media responsibility, 30% higher marketing ROI, and 50% growth in qualified leads.",
    },
    {
      company: "Digital Chair",
      role: "Digital Marketing & Sales",
      period: "2014 - 2016",
      summary:
        "Helped local and small businesses improve paid search, SEO, content, websites, social media, lead generation, and the connection between marketing recommendations and client goals.",
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      title: "Field Atlas",
      eyebrow: "Mapping application",
      status: "Public repository",
      description:
        "A mapping application that lets users anchor historic, illustrated, trail, and other image-based maps to modern geography, then use live GPS directly on them. Includes landmark-based alignment, warped map comparison, offline storage, cloud sync, sharing, and public map discovery.",
      tags: ["GEOSPATIAL", "PRODUCT DESIGN", "TYPESCRIPT"],
      href: "https://github.com/stevenmorano/field-atlas",
    },
    {
      title: "HomeKeep",
      eyebrow: "Home management",
      status: "Public repository",
      description:
        "A home-management operating system for tracking major home systems, maintenance history, service records, contractors, and important property information. Built around a visual home-health dashboard with multi-property support, asset inventories, maintenance tracking, reminders, and secure user accounts.",
      tags: ["HOME OPERATIONS", "WORKFLOW SYSTEMS", "NEXT.JS"],
      href: "https://github.com/stevenmorano/home-management-app",
    },
    {
      title: "Threads Content Engine",
      eyebrow: "Marketing + AI",
      status: "Public repository",
      description:
        "An AI-assisted research and content workflow for Threads that discovers and organizes public posts, analyzes selected sources with OpenAI, generates original drafts, checks similarity, and routes content through a manual review and approval process.",
      tags: ["MARKETING AI", "CONTENT WORKFLOW", "THREADS API"],
      href: "https://github.com/stevenmorano/threads-content-engine",
    },
    {
      title: "Floorplan Digitizer & CAD Engine",
      eyebrow: "Browser-native CAD",
      status: "Public repository",
      description:
        "A browser-based floorplan tool that turns uploaded plans into editable layouts. Users can calibrate real-world scale, manually draw and resize walls and rooms, or use Gemini vision models to automatically trace floorplans into editable vector room blocks.",
      tags: ["COMPUTER VISION", "BROWSER CAD", "GEMINI"],
      href: "https://github.com/stevenmorano/floorplan-digitizer",
    },
    {
      title: "CivicReceipt",
      eyebrow: "Tax transparency",
      status: "Public repository",
      description:
        "A local tax-transparency tool that turns complex municipal and school budget data into an easier visual explanation of where property-tax dollars go. It combines source-backed public data, household-specific calculations, plain-language explanations, and links back to official records.",
      tags: ["DATA TRANSPARENCY", "VISUALIZATION", "JAVASCRIPT"],
      href: "https://github.com/stevenmorano/where-taxes-go",
    },
    {
      title: "ChatGPT Bulk Delete",
      eyebrow: "Chrome extension",
      status: "Public repository",
      description:
        "A local-first Chrome extension for searching, filtering, organizing, and bulk-deleting large ChatGPT conversation histories. It adds advanced sorting and filtering, safely processes deletions sequentially, and keeps synced conversation metadata stored locally in the browser.",
      tags: ["BROWSER AUTOMATION", "LOCAL-FIRST", "CHROME EXTENSION"],
      href: "https://github.com/stevenmorano/ce-chatgpt-bulk-delete",
    },
  ] satisfies ProjectItem[],
  about: {
    lead:
      "I have always been the person people call when technology stops cooperating.",
    paragraphs: [
      "I am not an IT professional or a traditional software developer, but I have always been unusually comfortable learning technology and figuring out how systems work. If something breaks, I want to know why. If a program is confusing, I keep working with it until it makes sense.",
      "That habit has followed me through design engineering, digital marketing, ecommerce, paid media, CRM work, automation, and now AI-assisted software.",
      "What interests me most is the problem-solving side of technology: understanding how something works, finding the friction, and figuring out a better way to do it. That same instinct shows up in how I approach marketing, systems, and the software projects I build.",
    ],
    origin: {
      title: "An engineering foundation",
      description:
        "Before marketing, I was a design engineer at Bolt Technology. The job put me between engineering, manufacturing, software, IT, and business leadership. It is older experience, but it explains how I approach problems.",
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
        description: "The public projects I am building",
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
        description: "A separate home for more experimental technology work",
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
