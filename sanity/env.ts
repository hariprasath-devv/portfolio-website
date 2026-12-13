export const apiVersion = "2025-01-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const rawProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

/** True when a Sanity project is connected. When false, the site uses /lib/fallback-data.ts. */
export const isSanityConfigured = /^[a-z0-9-]+$/.test(rawProjectId);

/** Safe placeholder keeps client/Studio construction from throwing when env is missing. */
export const projectId = isSanityConfigured ? rawProjectId : "missing";

export const studioUrl = "/studio";
