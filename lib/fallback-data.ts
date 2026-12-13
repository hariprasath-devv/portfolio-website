import type {
  Certification,
  Education,
  Experience,
  Faq,
  ImageData,
  Post,
  Profile,
  Project,
  RichText,
  Service,
  SiteSettings,
  Skill,
} from "./types";

/* ------------------------------------------------------------------ helpers */

const BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCA4IDUnPjxyZWN0IHdpZHRoPSc4JyBoZWlnaHQ9JzUnIGZpbGw9JyMxNjE2MjAnLz48L3N2Zz4=";

const img = (id: string, alt: string, w = 1600): ImageData => ({
  url: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`,
  alt,
  lqip: BLUR,
});

let keyCounter = 0;
const k = () => `k${(keyCounter++).toString(36)}`;

/** Tiny portable-text builder: "## " → h2, "- " → bullet, else paragraph. */
export function pt(...lines: string[]): RichText {
  return lines.map((line) => {
    const isH2 = line.startsWith("## ");
    const isBullet = line.startsWith("- ");
    const text = isH2 ? line.slice(3) : isBullet ? line.slice(2) : line;
    return {
      _type: "block",
      _key: k(),
      style: isH2 ? "h2" : "normal",
      markDefs: [],
      ...(isBullet ? { listItem: "bullet" as const, level: 1 } : {}),
      children: [{ _type: "span", _key: k(), text, marks: [] }],
    };
  });
}

export const DEFAULT_BLUR = BLUR;
export const SAMPLE_RESUME_URL = "/resume-sample.pdf";

/* ------------------------------------------------------------------ singletons */

export const fallbackSettings: SiteSettings = {
  siteTitle: "Alex Morgan — Full-Stack Developer & Creative Technologist",
  seoDescription:
    "Portfolio of Alex Morgan, a full-stack developer in Bengaluru crafting fast, accessible and beautifully animated web products.",
  ogImage: null,
  accentColor: null,
  secondaryColor: null,
  enable3D: true,
  heroTechIcons: [
    { name: "JavaScript", preset: "javascript", image: null },
    { name: "React", preset: "react", image: null },
    { name: "Next.js", preset: "nextjs", image: null },
    { name: "MongoDB", preset: "mongodb", image: null },
    { name: "PostgreSQL", preset: "postgresql", image: null },
    { name: "MySQL", preset: "mysql", image: null },
  ],
  heroBackgrounds: [
    { url: "/hero/code-closeup.webp", alt: "Close-up of code on a laptop screen", lqip: BLUR },
    {
      url: "/hero/developer-night.webp",
      alt: "Developer coding at night with two monitors",
      lqip: BLUR,
    },
    {
      url: "/hero/laptop-night.webp",
      alt: "Laptop with code in a dark room lit by a lamp",
      lqip: BLUR,
    },
  ],
  heroBackgroundInterval: 2,
  showFaq: true,
  showPattern: true,
  showBlog: true,
  showServices: true,
  availableForWork: true,
};

export const fallbackProfile: Profile = {
  fullName: "Alex Morgan",
  role: "Full-Stack Developer",
  rotatingRoles: ["Full-Stack Developer", "Creative Technologist", "UI Designer"],
  tagline: "I design and build fast, delightful digital products — from pixel to production.",
  shortBio:
    "I'm a full-stack developer based in Bengaluru with 5+ years of experience shipping web apps for startups and global brands. I blend engineering rigour with a designer's eye, obsess over performance and accessibility, and love turning complex problems into calm, intuitive interfaces.",
  longBio: pt(
    "I started out designing posters and ended up writing compilers for fun — today I sit happily in between. Over the last five years I've led front-end platforms, built real-time dashboards, and shipped interactive 3D experiences used by millions.",
    "I care about the details that make software feel effortless: sub-second loads, motion with purpose, and interfaces that work for everyone. When I'm not coding you'll find me sketching type, cycling around Nandi Hills or mentoring junior developers.",
  ),
  profileImage: img("photo-1472099645785-5658abf4ff4e", "Portrait of Alex Morgan", 900),
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "alex@example.com",
  phone: "+91 98765 43210",
  resumeUrl: SAMPLE_RESUME_URL,
  socialLinks: [
    { platform: "github", url: "https://github.com/" },
    { platform: "linkedin", url: "https://www.linkedin.com/" },
    { platform: "twitter", url: "https://x.com/" },
    { platform: "dribbble", url: "https://dribbble.com/" },
  ],
  aboutStats: [
    { label: "Years experience", value: 5, suffix: "+" },
    { label: "Projects shipped", value: 40, suffix: "+" },
    { label: "Happy clients", value: 25, suffix: "+" },
    { label: "Users reached", value: 2, suffix: "M+" },
  ],
  journey: [
    {
      year: "2015",
      title: "Started Computer Science at IIT Madras",
      description: "Fell in love with HCI and distributed systems.",
      icon: "graduation",
    },
    {
      year: "2019",
      title: "First full-time role",
      description: "Front-end developer on a fintech app with 1M+ users.",
      icon: "code",
    },
    {
      year: "2021",
      title: "Went creative",
      description: "Joined Pixelforge Studio to build award-winning WebGL sites.",
      icon: "sparkles",
    },
    {
      year: "2023",
      title: "Senior Full-Stack Engineer",
      description: "Leading a team building a real-time analytics platform.",
      icon: "briefcase",
    },
    {
      year: "2025",
      title: "Open to freelance",
      description: "Partnering with startups on ambitious product launches.",
      icon: "rocket",
    },
  ],
};

/* ------------------------------------------------------------------ collections */

const skill = (
  i: number,
  name: string,
  category: Skill["category"],
  icon: Skill["icon"],
  level: number,
  logo: Skill["logo"] = null,
): Skill => ({ _id: `skill-${i}`, name, category, icon, logo, level, order: i });

export const fallbackSkills: Skill[] = [
  skill(1, "React", "Frontend", "code", 5, "react"),
  skill(2, "Next.js", "Frontend", "layout", 5, "nextjs"),
  skill(3, "TypeScript", "Frontend", "braces", 5, "typescript"),
  skill(4, "Tailwind CSS", "Frontend", "palette", 5, "tailwindcss"),
  skill(5, "Three.js", "Frontend", "box", 4, "threejs"),
  skill(6, "GSAP", "Frontend", "zap", 4, "gsap"),
  skill(7, "Node.js", "Backend", "server", 5, "nodejs"),
  skill(8, "GraphQL", "Backend", "layers", 4, "graphql"),
  skill(9, "Prisma", "Backend", "database", 4, "prisma"),
  skill(10, "PostgreSQL", "Backend", "database", 4, "postgresql"),
  skill(11, "MongoDB", "Backend", "database", 4, "mongodb"),
  skill(12, "Python", "Backend", "terminal", 3, "python"),
  skill(13, "Docker", "Tools", "container", 4, "docker"),
  skill(14, "AWS", "Tools", "cloud", 4),
  skill(15, "Git", "Tools", "git", 5, "git"),
  skill(16, "Figma", "Design", "pen", 5, "figma"),
];

export const fallbackExperiences: Experience[] = [
  {
    _id: "exp-1",
    company: "Lumen Labs",
    companyLogo: null,
    role: "Senior Full-Stack Engineer",
    employmentType: "Full-time",
    location: "Bengaluru · Hybrid",
    startDate: "2023-02-01",
    endDate: null,
    isCurrent: true,
    description: pt(
      "- Lead a team of 5 building a real-time analytics platform used by 300+ enterprise teams.",
      "- Cut p95 page load from 3.1s to 0.9s by moving to React Server Components and edge caching.",
      "- Introduced a design-system with 60+ accessible components, now shared across 4 products.",
    ),
    techUsed: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    metrics: [
      { value: "300+", label: "Enterprise teams" },
      { value: "71%", label: "Faster p95 load" },
      { value: "60+", label: "DS components" },
    ],
    projects: [
      {
        title: "Real-time Analytics Platform",
        description:
          "A streaming analytics product used by 300+ enterprise teams, built with Next.js on the front end and Node.js event pipelines on the back end.",
        highlights: [
          "Designed an event-ingestion pipeline handling 50K events per second with back-pressure.",
          "Moved heavy queries to React Server Components, cutting p95 load from 3.1s to 0.9s.",
          "Built incremental materialised views in PostgreSQL for instant dashboards.",
          "Added AI anomaly summaries that link straight to affected cohorts.",
          "Set up edge caching for workspace shells and instant navigation.",
        ],
        techUsed: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
        metrics: [
          { value: "300+", label: "Enterprise teams" },
          { value: "71%", label: "Faster p95 load" },
        ],
      },
      {
        title: "Prism Design System",
        description:
          "An accessible component library shared across four products, documented in Storybook and versioned with Changesets.",
        highlights: [
          "Shipped 60+ WCAG AA components with full keyboard support.",
          "Introduced design tokens synced from Figma to code.",
          "Added visual-regression tests that catch UI drift in CI.",
          "Cut new-feature UI build time by roughly 35%.",
        ],
        techUsed: ["React", "TypeScript", "Tailwind CSS", "Figma"],
        metrics: [
          { value: "60+", label: "Components" },
          { value: "4", label: "Products" },
        ],
      },
      {
        title: "Billing & Subscriptions",
        description:
          "Self-serve plans, usage-based billing and invoicing integrated with Stripe for enterprise customers.",
        highlights: [
          "Built metered usage tracking with idempotent webhooks.",
          "Designed a proration-safe plan-change flow.",
          "Reduced failed-payment churn with smart retries and dunning emails.",
        ],
        techUsed: ["Node.js", "Prisma", "Stripe"],
        metrics: [{ value: "18%", label: "Less churn" }],
      },
    ],
    order: 1,
  },
  {
    _id: "exp-2",
    company: "Pixelforge Studio",
    companyLogo: null,
    role: "Creative Developer",
    employmentType: "Full-time",
    location: "Remote",
    startDate: "2021-01-01",
    endDate: "2023-01-31",
    isCurrent: false,
    description: pt(
      "- Built award-winning interactive campaign sites for global brands with WebGL and GSAP.",
      "- Won 2 Awwwards SOTD and 1 FWA for immersive product launches.",
    ),
    techUsed: ["React", "Three.js", "GSAP", "Figma"],
    metrics: [
      { value: "3", label: "Awwwards & FWA" },
      { value: "12", label: "Campaign sites" },
    ],
    projects: [
      {
        title: "Orbit Bike Configurator",
        description:
          "An immersive WebGL configurator that lets shoppers customise premium bicycles in real time.",
        highlights: [
          "Built PBR materials and baked lighting with models under 2 MB.",
          "Created a level-of-detail system for steady 60 fps on mid-range phones.",
          "Drove cinematic camera moves with GSAP timelines.",
          "Made every configuration shareable via URL.",
        ],
        techUsed: ["Three.js", "GSAP", "React"],
        metrics: [
          { value: "2.1×", label: "Conversion" },
          { value: "SOTD", label: "Awwwards" },
        ],
      },
      {
        title: "Nova Product Launch",
        description:
          "A scroll-driven launch site for a consumer electronics brand, with 3D product reveals and micro-interactions.",
        highlights: [
          "Designed scroll-synced 3D scenes that degrade gracefully on low-power devices.",
          "Kept Lighthouse performance above 90 on mobile.",
          "Won an FWA of the Day.",
        ],
        techUsed: ["Next.js", "Three.js", "GSAP"],
        metrics: [{ value: "1.4M", label: "Launch visits" }],
      },
    ],
    order: 2,
  },
  {
    _id: "exp-3",
    company: "Brightside Tech",
    companyLogo: null,
    role: "Frontend Developer",
    employmentType: "Full-time",
    location: "Pune, India",
    startDate: "2019-07-01",
    endDate: "2020-12-31",
    isCurrent: false,
    description: pt(
      "- Shipped the customer dashboard and onboarding flows for a fintech app with 1M+ users.",
      "- Set up CI, visual regression tests and Storybook for the front-end team.",
    ),
    techUsed: ["React", "Redux", "Node.js", "MongoDB"],
    metrics: [
      { value: "1M+", label: "Users served" },
      { value: "40%", label: "Fewer UI bugs" },
    ],
    projects: [
      {
        title: "Customer Dashboard",
        description:
          "The main web dashboard of a fintech app with 1M+ users: balances, transactions and statements.",
        highlights: [
          "Built transaction search with virtualised lists for 10K+ rows.",
          "Introduced Redux Toolkit and cut state-related bugs by 40%.",
          "Delivered statements as downloadable PDFs.",
        ],
        techUsed: ["React", "Redux", "Node.js"],
        metrics: [{ value: "1M+", label: "Users" }],
      },
      {
        title: "Onboarding Revamp",
        description:
          "A redesigned KYC onboarding flow with progressive disclosure and save-and-resume.",
        highlights: [
          "Reduced the flow from 9 screens to 4.",
          "Added CI, Storybook and visual-regression tests for the team.",
          "Raised completion rate from 52% to 78%.",
        ],
        techUsed: ["React", "MongoDB", "Node.js"],
        metrics: [{ value: "+26pt", label: "Completion" }],
      },
    ],
    order: 3,
  },
];

export const fallbackProjects: Project[] = [
  {
    _id: "project-1",
    title: "Pulse Analytics",
    slug: "pulse-analytics",
    shortDescription:
      "A real-time product analytics platform with streaming dashboards and AI insights.",
    coverImage: img("photo-1551288049-bebda4e38f71", "Analytics dashboard with charts"),
    gallery: [
      img("photo-1460925895917-afdab827c52f", "Laptop showing analytics graphs"),
      img("photo-1504868584819-f8e8b4b6d7e3", "Data charts on a screen"),
    ],
    category: "Web App",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "AWS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/",
    featured: true,
    isOwnProject: false,
    tagline: null,
    highlights: [],
    icon: "chart",
    problem:
      "Product teams were juggling three disconnected tools to understand user behaviour, and dashboards took up to 40 seconds to load on large workspaces. Decisions were delayed by days because insights had to be exported and stitched together manually. Churn data was always a week stale.",
    solution:
      "We rebuilt the platform around an event-streaming pipeline and incremental materialised views in PostgreSQL. The UI moved to Next.js with React Server Components, so heavy queries run close to the data and stream in progressively. An AI layer summarises anomalies in plain language and links straight to the affected cohort.",
    results:
      "Median dashboard load dropped from 40s to 1.2s, and weekly active usage grew 3.4× within a quarter. Teams replaced two paid tools, saving an average of $18k per year. The redesign won a CSS Design Award for UI and UX.",
    body: pt(
      "## Process",
      "We ran five discovery interviews with power users, mapped every query they repeated weekly, and designed the information architecture around those jobs-to-be-done.",
      "- Streaming ingestion with back-pressure handling",
      "- Accessible, keyboard-first chart interactions",
      "- Edge-cached workspace shells for instant navigation",
    ),
    order: 1,
    publishedAt: "2024-09-12",
  },
  {
    _id: "project-2",
    title: "Orbit 3D Configurator",
    slug: "orbit-3d-configurator",
    shortDescription:
      "An immersive WebGL product configurator that lets shoppers customise bikes in real time.",
    coverImage: img("photo-1618005182384-a83a8bd57fbe", "Abstract colourful 3D render"),
    gallery: [
      img("photo-1550745165-9bc0b252726f", "Retro tech objects on a pastel background"),
      img("photo-1558655146-9f40138edfeb", "Designer sketching interface ideas"),
    ],
    category: "3D / Creative",
    techStack: ["React", "Three.js", "GSAP", "TypeScript"],
    liveUrl: "https://example.com",
    githubUrl: null,
    featured: true,
    isOwnProject: false,
    tagline: null,
    highlights: [],
    icon: "box",
    problem:
      "A premium bicycle brand was losing online buyers because static photos couldn't communicate custom finishes and components. Over 60% of configurations were abandoned, and support teams fielded hundreds of 'what will it look like?' emails each month.",
    solution:
      "I built a performant Three.js configurator with physically based materials, baked lighting and compressed glTF models under 2 MB. GSAP drives cinematic camera transitions between components, and every combination is shareable through a URL. A graceful 2D fallback serves low-power devices.",
    results:
      "Configurator sessions converted 2.1× better than the old flow and abandonment dropped by 38%. The site earned an Awwwards Site of the Day and is now the brand's top-performing sales channel. Lighthouse performance stays above 90 on mobile.",
    body: pt(
      "## Highlights",
      "The biggest win was a custom level-of-detail system that swaps geometry as the camera moves, keeping a steady 60 fps on mid-range phones.",
    ),
    order: 2,
    publishedAt: "2024-04-02",
  },
  {
    _id: "project-3",
    title: "Kindred Health App",
    slug: "kindred-health-app",
    shortDescription:
      "A calm, accessible telehealth experience connecting patients with therapists.",
    coverImage: img("photo-1576091160550-2173dba999ef", "Doctor using a tablet"),
    gallery: [
      img("photo-1512941937669-90a1b58e7e9c", "Mobile phone with app interface"),
      img("photo-1559028012-481c04fa702d", "UI design wireframes"),
    ],
    category: "Mobile / Web",
    techStack: ["Next.js", "Node.js", "GraphQL", "MongoDB", "Figma"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/",
    featured: true,
    isOwnProject: false,
    tagline: null,
    highlights: [],
    icon: "health",
    problem:
      "Patients found it stressful to book therapy: the old flow had 11 steps, poor screen-reader support and no way to reschedule without calling. Therapists lost hours to no-shows and manual reminders, and the brand felt clinical rather than caring.",
    solution:
      "We co-designed a 3-step booking journey with patients and clinicians, built on a GraphQL API with real-time availability. The interface follows WCAG 2.2 AA, supports dark mode and dynamic type, and uses gentle motion to reduce anxiety. Automated SMS and email reminders handle rescheduling end-to-end.",
    results:
      "Booking completion rose from 41% to 87% and no-shows fell by 52%. The app scored 100 on Lighthouse accessibility and grew to 120k monthly users in its first year. Therapists reclaimed roughly 6 hours each per month.",
    body: pt(
      "## Accessibility first",
      "Every component was tested with VoiceOver, NVDA and keyboard-only navigation before release.",
    ),
    order: 3,
    publishedAt: "2023-11-20",
  },
  {
    _id: "project-4",
    title: "Nimbus Docs",
    slug: "nimbus-docs",
    shortDescription: "A blazing-fast documentation platform with MDX, search and versioning.",
    coverImage: img("photo-1517694712202-14dd9538aa97", "Laptop with code on screen"),
    gallery: [],
    category: "Web App",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/",
    featured: false,
    isOwnProject: true,
    tagline: "Versioned docs platform",
    highlights: [
      "Built an MDX pipeline with versioned docs and live code examples.",
      "Implemented instant client-side search with a prebuilt index.",
      "Added dark mode, keyboard navigation and copy-to-clipboard snippets.",
      "Deployed on the edge with per-version static generation.",
    ],
    icon: "layers",
    problem: "Docs were scattered across wikis and hard to search.",
    solution: "A versioned MDX docs platform with instant client-side search.",
    results: "Support tickets dropped 30% within two months.",
    body: [],
    order: 4,
    publishedAt: "2023-06-15",
  },
  {
    _id: "project-5",
    title: "Saffron Commerce",
    slug: "saffron-commerce",
    shortDescription: "A headless storefront for an artisanal spice brand.",
    coverImage: img("photo-1556742049-0cfed4f6a45d", "Online shopping checkout"),
    gallery: [],
    category: "E-commerce",
    techStack: ["Next.js", "Stripe", "Sanity", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: null,
    featured: false,
    isOwnProject: true,
    tagline: "Headless storefront",
    highlights: [
      "Built a headless Next.js storefront with Sanity-managed content.",
      "Integrated Stripe Checkout with webhooks for order fulfilment.",
      "Optimised images and fonts, cutting page weight by 70%.",
    ],
    icon: "globe",
    problem: "A slow template store hurt mobile conversions.",
    solution: "A headless Next.js storefront with Sanity-managed content and Stripe checkout.",
    results: "Mobile conversion up 64%, page weight down 70%.",
    body: [],
    order: 5,
    publishedAt: "2023-02-08",
  },
  {
    _id: "project-6",
    title: "DevPulse CLI",
    slug: "devpulse-cli",
    shortDescription: "An open-source CLI that audits repos for performance and a11y issues.",
    coverImage: img("photo-1555066931-4365d14bab8c", "Code on a dark monitor"),
    gallery: [],
    category: "Open Source",
    techStack: ["Node.js", "TypeScript", "Docker"],
    liveUrl: null,
    githubUrl: "https://github.com/",
    featured: false,
    isOwnProject: true,
    tagline: "Performance & a11y auditing CLI",
    highlights: [
      "Built a Node.js CLI that audits bundles, images and accessibility.",
      "Shipped a GitHub Action that comments regressions on pull requests.",
      "Packaged a Docker image for CI environments.",
      "Grew to 2.3k GitHub stars and 150+ teams.",
    ],
    icon: "terminal",
    problem: "Teams caught performance regressions only after deploys.",
    solution: "A CLI and GitHub Action that flags bundle, image and a11y regressions in PRs.",
    results: "2.3k GitHub stars and used by 150+ teams.",
    body: [],
    order: 6,
    publishedAt: "2022-10-01",
  },
];

export const fallbackServices: Service[] = [
  {
    _id: "service-1",
    title: "Web App Development",
    description:
      "End-to-end product builds with Next.js, TypeScript and robust APIs — fast, secure and scalable.",
    icon: "code",
    order: 1,
  },
  {
    _id: "service-2",
    title: "Creative & 3D Experiences",
    description:
      "Immersive marketing sites and product configurators with WebGL, Three.js and buttery motion.",
    icon: "sparkles",
    order: 2,
  },
  {
    _id: "service-3",
    title: "UI/UX & Design Systems",
    description:
      "Research-led interfaces and accessible component libraries that keep teams consistent.",
    icon: "palette",
    order: 3,
  },
];

export const fallbackEducation: Education[] = [
  {
    _id: "education-1",
    institution: "Indian Institute of Technology, Madras",
    degree: "B.Tech",
    field: "Computer Science & Engineering",
    startYear: 2015,
    endYear: 2019,
    grade: "8.7 CGPA",
    description: "Specialised in human-computer interaction and distributed systems.",
  },
  {
    _id: "education-2",
    institution: "Srishti Institute of Art, Design & Technology",
    degree: "Certificate",
    field: "Interaction Design",
    startYear: 2020,
    endYear: 2020,
    grade: null,
    description: "Part-time programme on typography, motion and prototyping.",
  },
];

export const fallbackCertifications: Certification[] = [
  {
    _id: "cert-1",
    name: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    date: "2024-03-10",
    credentialUrl: "https://aws.amazon.com/certification/",
    badgeImage: null,
  },
  {
    _id: "cert-2",
    name: "Professional Scrum Master I",
    issuer: "Scrum.org",
    date: "2023-07-22",
    credentialUrl: "https://www.scrum.org/",
    badgeImage: null,
  },
  {
    _id: "cert-3",
    name: "Google UX Design Certificate",
    issuer: "Google",
    date: "2022-11-05",
    credentialUrl: "https://grow.google/certificates/ux-design/",
    badgeImage: null,
  },
];

export const fallbackPosts: Post[] = [
  {
    _id: "post-1",
    title: "Shipping React Server Components to Production",
    slug: "shipping-react-server-components",
    excerpt: "Lessons from migrating a large analytics dashboard to the Next.js App Router.",
    coverImage: img("photo-1633356122544-f134324a6cee", "React code on a screen"),
    tags: ["Next.js", "React", "Performance"],
    body: pt(
      "Moving a 200-route dashboard to React Server Components was the best performance decision we made last year — but it wasn't free.",
      "## What went well",
      "- Bundle size dropped by 46%",
      "- Data fetching moved next to the database",
      "## What surprised us",
      "Client/server boundaries need to be designed, not discovered. Draw them on a whiteboard before you write code.",
    ),
    publishedAt: "2025-10-04",
  },
  {
    _id: "post-2",
    title: "Motion with Purpose: Animating Accessible Interfaces",
    slug: "motion-with-purpose",
    excerpt: "How to use animation to guide attention without excluding anyone.",
    coverImage: img("photo-1561070791-2526d30994b5", "Colourful design workspace"),
    tags: ["Design", "Accessibility", "Animation"],
    body: pt(
      "Good motion explains change. Great motion respects people who'd rather not see it.",
      "Always honour prefers-reduced-motion, keep durations under 400ms for UI feedback, and never animate essential information into view without a static fallback.",
    ),
    publishedAt: "2025-07-18",
  },
  {
    _id: "post-3",
    title: "A Practical Guide to Headless CMS with Sanity",
    slug: "headless-cms-with-sanity",
    excerpt: "Model content once, publish everywhere — and let clients edit without fear.",
    coverImage: img("photo-1498050108023-c5249f4df085", "Developer workspace with laptop"),
    tags: ["CMS", "Sanity", "Next.js"],
    body: pt(
      "A headless CMS separates content from presentation, so editors and developers can move independently.",
      "## Tips",
      "- Use singletons for global settings",
      "- Revalidate by tag on publish webhooks",
      "- Add field descriptions — they are your editor's documentation",
    ),
    publishedAt: "2025-03-02",
  },
];

export const fallbackFaqs: Faq[] = [
  {
    _id: "faq-1",
    question: "Are you available for freelance projects?",
    answer:
      "Yes — I take on a limited number of freelance projects each quarter. Share your scope and timeline through the contact form and I'll reply within two working days.",
    order: 1,
  },
  {
    _id: "faq-2",
    question: "What does a typical project timeline look like?",
    answer:
      "Most marketing sites take 3–6 weeks and product MVPs 8–12 weeks, including discovery, design, build, testing and launch support.",
    order: 2,
  },
  {
    _id: "faq-3",
    question: "Do you work with existing teams?",
    answer:
      "Absolutely. I regularly embed with in-house teams as a senior engineer, contributing code, reviews and architecture guidance.",
    order: 3,
  },
  {
    _id: "faq-4",
    question: "Which tech stack do you prefer?",
    answer:
      "Next.js, TypeScript and Node.js with PostgreSQL or MongoDB — but I pick tools based on your product, team and budget.",
    order: 4,
  },
  {
    _id: "faq-5",
    question: "Can you help after launch?",
    answer: "Yes. I offer monthly retainers for maintenance, performance tuning and new features.",
    order: 5,
  },
];
