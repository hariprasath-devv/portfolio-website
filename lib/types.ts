import type { PortableTextBlock } from "@portabletext/types";

export type RichText = PortableTextBlock[];

export interface ImageData {
  url: string;
  alt: string;
  lqip?: string | null;
  width?: number | null;
  height?: number | null;
}

export const SOCIAL_PLATFORMS = [
  "github",
  "linkedin",
  "twitter",
  "dribbble",
  "instagram",
  "youtube",
  "website",
  "email",
] as const;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
}

export const ICON_KEYS = [
  "code",
  "layout",
  "server",
  "database",
  "cloud",
  "terminal",
  "git",
  "palette",
  "pen",
  "box",
  "container",
  "zap",
  "braces",
  "layers",
  "sparkles",
  "globe",
  "smartphone",
  "monitor",
  "wrench",
  "graduation",
  "award",
  "briefcase",
  "rocket",
  "flag",
  "trophy",
  "folder",
  "cart",
  "chart",
  "health",
] as const;
export type IconKey = (typeof ICON_KEYS)[number];

export const TECH_ICON_KEYS = [
  "javascript",
  "typescript",
  "react",
  "nextjs",
  "nodejs",
  "express",
  "mongodb",
  "postgresql",
  "mysql",
  "prisma",
  "graphql",
  "tailwindcss",
  "threejs",
  "gsap",
  "redux",
  "python",
  "docker",
  "git",
  "figma",
  "vercel",
  "nestjs",
  "html",
  "css",
  "sass",
  "redis",
  "firebase",
  "supabase",
  "kubernetes",
  "github",
  "vite",
  "sanity",
  "stripe",
  "vue",
  "angular",
] as const;
export type TechIconKey = (typeof TECH_ICON_KEYS)[number];

/** Logo drifting upward in the hero. Uploaded `image` overrides the built-in `preset`. */
export interface TechIcon {
  name: string;
  preset: TechIconKey | null;
  image: ImageData | null;
}

export interface SiteSettings {
  siteTitle: string;
  seoDescription: string;
  ogImage: ImageData | null;
  accentColor: string | null;
  secondaryColor: string | null;
  enable3D: boolean;
  heroTechIcons: TechIcon[];
  /** Hero background images that cross-fade (dimmed behind the content). */
  heroBackgrounds: ImageData[];
  /** Seconds each hero background stays before cross-fading to the next. */
  heroBackgroundInterval: number;
  showFaq: boolean;
  /** Faint doodle pattern behind the whole site. */
  showPattern: boolean;
  showBlog: boolean;
  showServices: boolean;
  availableForWork: boolean;
}

export interface Profile {
  fullName: string;
  role: string;
  rotatingRoles: string[];
  tagline: string;
  shortBio: string;
  longBio: RichText;
  profileImage: ImageData | null;
  location: string;
  /** IANA timezone for the live clock, e.g. "Asia/Kolkata". */
  timezone: string;
  email: string;
  phone: string | null;
  /** GROQ: resumeFile.asset->url — falls back to /resume-sample.pdf */
  resumeUrl: string | null;
  socialLinks: SocialLink[];
  /** Count-up numbers in the About section. */
  aboutStats: AboutStat[];
  /** Year-by-year timeline in the About section. */
  journey: Milestone[];
}

export interface AboutStat {
  label: string;
  value: number;
  suffix: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: IconKey | null;
}

export interface Metric {
  value: string;
  label: string;
}

/** A project delivered while at a company (Experience → carousel card). */
export interface ExperienceProject {
  title: string;
  description: string;
  highlights: string[];
  techUsed: string[];
  metrics: Metric[];
}

export interface Faq {
  _id: string;
  question: string;
  answer: string;
  order: number;
}

export const SKILL_CATEGORIES = ["Frontend", "Backend", "Tools", "Design", "Other"] as const;
export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export interface Skill {
  _id: string;
  name: string;
  category: SkillCategory;
  icon: IconKey;
  /** Brand logo; falls back to `icon` when empty. */
  logo: TechIconKey | null;
  level: number;
  order: number;
}

export interface Experience {
  _id: string;
  company: string;
  companyLogo: ImageData | null;
  role: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: RichText;
  techUsed: string[];
  metrics: Metric[];
  projects: ExperienceProject[];
  order: number;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  coverImage: ImageData;
  gallery: ImageData[];
  category: string;
  techStack: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  /** Personal/side project → shown in the "Own projects" section. */
  isOwnProject: boolean;
  /** Short subtitle under the title in "Own projects". */
  tagline: string | null;
  /** Bullet points for "Own projects". */
  highlights: string[];
  icon: IconKey | null;
  problem: string;
  solution: string;
  results: string;
  body: RichText;
  order: number;
  publishedAt: string;
}

export interface Service {
  _id: string;
  title: string;
  description: string;
  icon: IconKey;
  order: number;
}

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number | null;
  grade: string | null;
  description: string | null;
}

export interface Certification {
  _id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string | null;
  badgeImage: ImageData | null;
}

export interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: ImageData | null;
  tags: string[];
  body: RichText;
  publishedAt: string;
}

export interface HomeData {
  settings: SiteSettings;
  profile: Profile;
  skills: Skill[];
  experiences: Experience[];
  featuredProjects: Project[];
  ownProjects: Project[];
  services: Service[];
  education: Education[];
  certifications: Certification[];
  faqs: Faq[];
}
