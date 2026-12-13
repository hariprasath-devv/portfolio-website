import "server-only";
import { draftMode } from "next/headers";
import { defineQuery, stegaClean } from "next-sanity";
import { client, token } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import {
  fallbackCertifications,
  fallbackEducation,
  fallbackExperiences,
  fallbackFaqs,
  fallbackPosts,
  fallbackProfile,
  fallbackProjects,
  fallbackServices,
  fallbackSettings,
  fallbackSkills,
} from "./fallback-data";
import type {
  Certification,
  Education,
  Experience,
  Faq,
  HomeData,
  ImageData,
  Post,
  Profile,
  Project,
  Service,
  SiteSettings,
  Skill,
} from "./types";

/* ------------------------------------------------------------------ GROQ */

const IMG = `{ "url": asset->url, "alt": coalesce(alt, ""), "lqip": asset->metadata.lqip, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`;

export const SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings"][0]{
  siteTitle, seoDescription, "ogImage": ogImage${IMG}, accentColor, secondaryColor,
  enable3D, heroTechIcons[]{ name, preset, "image": image${IMG} }, "heroBackgrounds": heroBackgrounds[]${IMG}, heroBackgroundInterval, showFaq, showPattern, showBlog, showServices, availableForWork
}`);

export const PROFILE_QUERY = defineQuery(`*[_type == "profile"][0]{
  fullName, role, rotatingRoles, tagline, shortBio, longBio,
  "profileImage": profileImage${IMG}, location, timezone, email, phone,
  "resumeUrl": resumeFile.asset->url,
  socialLinks[]{ platform, url },
  aboutStats[]{ label, value, suffix }, journey[]{ year, title, description, icon }
}`);

export const SKILLS_QUERY = defineQuery(
  `*[_type == "skill"] | order(order asc){ _id, name, category, icon, logo, level, order }`,
);

export const EXPERIENCES_QUERY =
  defineQuery(`*[_type == "experience"] | order(order asc, startDate desc){
  _id, company, "companyLogo": companyLogo${IMG}, role, employmentType, location,
  startDate, endDate, isCurrent, description, techUsed, metrics[]{ value, label },
  projects[]{ title, description, highlights, techUsed, metrics[]{ value, label } }, order
}`);

export const PROJECTS_QUERY =
  defineQuery(`*[_type == "project" && defined(slug.current)] | order(order asc, publishedAt desc){
  _id, title, "slug": slug.current, shortDescription, "coverImage": coverImage${IMG},
  "gallery": gallery[]${IMG}, category, techStack, liveUrl, githubUrl, featured,
  "isOwnProject": coalesce(isOwnProject, false), tagline, highlights, icon,
  problem, solution, results, body, order, publishedAt
}`);

export const SERVICES_QUERY = defineQuery(
  `*[_type == "service"] | order(order asc){ _id, title, description, icon, order }`,
);

export const EDUCATION_QUERY = defineQuery(`*[_type == "education"] | order(startYear desc){
  _id, institution, degree, field, startYear, endYear, grade, description
}`);

export const CERTIFICATIONS_QUERY = defineQuery(`*[_type == "certification"] | order(date desc){
  _id, name, issuer, date, credentialUrl, "badgeImage": badgeImage${IMG}
}`);

export const FAQS_QUERY = defineQuery(
  `*[_type == "faq"] | order(order asc){ _id, question, answer, order }`,
);

export const POSTS_QUERY =
  defineQuery(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  _id, title, "slug": slug.current, excerpt, "coverImage": coverImage${IMG}, tags, body, publishedAt
}`);

/* ------------------------------------------------------------------ fetch core */

/** Cache tags = Sanity document `_type`. /api/revalidate calls revalidateTag(_type). */
export type ContentTag =
  | "siteSettings"
  | "profile"
  | "skill"
  | "experience"
  | "project"
  | "service"
  | "education"
  | "certification"
  | "post"
  | "faq";

export const REVALIDATE_SECONDS = 3600;

async function isDraft(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false; // called outside a request (e.g. generateStaticParams, sitemap)
  }
}

/** Returns null when Sanity isn't configured or the request fails → caller uses fallback. */
async function sanityFetch<T>(query: string, tag: ContentTag): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    if ((await isDraft()) && token) {
      return await client.fetch<T>(
        query,
        {},
        { perspective: "drafts", useCdn: false, stega: true, token, cache: "no-store" },
      );
    }
    return await client.fetch<T>(
      query,
      {},
      { stega: false, next: { revalidate: REVALIDATE_SECONDS, tags: [tag] } },
    );
  } catch (error) {
    console.warn(`[sanity] "${tag}" fetch failed, using fallback data.`, error);
    return null;
  }
}

async function fetchList<T>(query: string, tag: ContentTag, fallback: T[]): Promise<T[]> {
  const data = await sanityFetch<T[]>(query, tag);
  return data && data.length > 0 ? data : fallback;
}

/** Singleton: CMS values override fallback values field-by-field (empty fields keep dummy). */
async function fetchSingleton<T extends object>(
  query: string,
  tag: ContentTag,
  fallback: T,
): Promise<T> {
  const data = await sanityFetch<Partial<T>>(query, tag);
  if (!data) return fallback;
  const merged = { ...fallback };
  for (const key of Object.keys(data) as (keyof T)[]) {
    const value = data[key];
    const empty =
      value === null ||
      value === undefined ||
      value === "" ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === "object" && value !== null && "url" in value && !value.url);
    if (!empty) merged[key] = value as T[keyof T];
  }
  return merged;
}

const validImg = (i: ImageData | null | undefined): ImageData | null => (i?.url ? i : null);
const clean = <T>(v: T): T => stegaClean(v) as T;

/* ------------------------------------------------------------------ public API */

export async function getSiteSettings(): Promise<SiteSettings> {
  const s = await fetchSingleton(SETTINGS_QUERY, "siteSettings", fallbackSettings);
  return {
    ...s,
    heroTechIcons: s.heroTechIcons
      .map((i) => ({
        name: clean(i.name ?? ""),
        preset: i.preset ? clean(i.preset) : null,
        image: validImg(i.image),
      }))
      .filter((i) => i.preset || i.image),
    heroBackgrounds: (s.heroBackgrounds ?? []).filter((b) => b?.url),
  };
}

export async function getProfile(): Promise<Profile> {
  const p = await fetchSingleton(PROFILE_QUERY, "profile", fallbackProfile);
  return {
    ...p,
    socialLinks: p.socialLinks.map((s) => ({ platform: clean(s.platform), url: clean(s.url) })),
    email: clean(p.email),
  };
}

export async function getSkills(): Promise<Skill[]> {
  const skills = await fetchList(SKILLS_QUERY, "skill", fallbackSkills);
  return skills.map((s) => ({
    ...s,
    category: clean(s.category),
    icon: clean(s.icon),
    logo: s.logo ? clean(s.logo) : null,
  }));
}

export async function getExperiences(): Promise<Experience[]> {
  const items = await fetchList(EXPERIENCES_QUERY, "experience", fallbackExperiences);
  return items.map((e) => ({
    ...e,
    companyLogo: validImg(e.companyLogo),
    description: e.description ?? [],
    techUsed: e.techUsed ?? [],
    metrics: e.metrics ?? [],
    projects: (e.projects ?? []).map((p) => ({
      title: p.title ?? "",
      description: p.description ?? "",
      highlights: p.highlights ?? [],
      techUsed: p.techUsed ?? [],
      metrics: p.metrics ?? [],
    })),
  }));
}

export async function getProjects(): Promise<Project[]> {
  const items = await fetchList(PROJECTS_QUERY, "project", fallbackProjects);
  return items
    .filter((p) => p.coverImage?.url)
    .map((p) => ({
      ...p,
      slug: clean(p.slug),
      category: clean(p.category ?? "Other"),
      techStack: (p.techStack ?? []).map(clean),
      gallery: (p.gallery ?? []).filter((g) => g?.url),
      body: p.body ?? [],
      liveUrl: p.liveUrl ? clean(p.liveUrl) : null,
      githubUrl: p.githubUrl ? clean(p.githubUrl) : null,
      isOwnProject: Boolean(p.isOwnProject),
      tagline: p.tagline ?? null,
      highlights: p.highlights ?? [],
      icon: p.icon ? clean(p.icon) : null,
    }));
}

export async function getOwnProjects(): Promise<Project[]> {
  return (await getProjects()).filter((p) => p.isOwnProject);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured);
  return featured.length > 0 ? featured : projects.slice(0, 3);
}

export async function getProjectBySlug(
  slug: string,
): Promise<{ project: Project; next: Project } | null> {
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}

export async function getServices(): Promise<Service[]> {
  const items = await fetchList(SERVICES_QUERY, "service", fallbackServices);
  return items.map((s) => ({ ...s, icon: clean(s.icon) }));
}

export const getEducation = (): Promise<Education[]> =>
  fetchList(EDUCATION_QUERY, "education", fallbackEducation);

export async function getCertifications(): Promise<Certification[]> {
  const items = await fetchList(CERTIFICATIONS_QUERY, "certification", fallbackCertifications);
  return items.map((c) => ({ ...c, badgeImage: validImg(c.badgeImage) }));
}

export const getFaqs = (): Promise<Faq[]> => fetchList(FAQS_QUERY, "faq", fallbackFaqs);

export async function getPosts(): Promise<Post[]> {
  const items = await fetchList(POSTS_QUERY, "post", fallbackPosts);
  return items.map((p) => ({
    ...p,
    slug: clean(p.slug),
    coverImage: validImg(p.coverImage),
    tags: (p.tags ?? []).map(clean),
    body: p.body ?? [],
  }));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

export async function getHomeData(): Promise<HomeData> {
  const [
    settings,
    profile,
    skills,
    experiences,
    featuredProjects,
    ownProjects,
    services,
    education,
    certifications,
    faqs,
  ] = await Promise.all([
    getSiteSettings(),
    getProfile(),
    getSkills(),
    getExperiences(),
    getFeaturedProjects(),
    getOwnProjects(),
    getServices(),
    getEducation(),
    getCertifications(),
    getFaqs(),
  ]);
  return {
    settings,
    profile,
    skills,
    experiences,
    featuredProjects,
    ownProjects,
    services,
    education,
    certifications,
    faqs,
  };
}
