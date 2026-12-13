/**
 * Seeds your Sanity dataset with the dummy content from lib/fallback-data.ts.
 * Uploads images (from Unsplash) and public/resume-sample.pdf.
 *
 *   npm run seed
 *
 * Requires .env.local: NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET,
 * SANITY_API_TOKEN (Editor permissions). Safe to re-run: uses fixed document IDs.
 */
import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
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
} from "../lib/fallback-data";
import type { ImageData } from "../lib/types";

config({ path: resolve(process.cwd(), ".env.local") });
config({ path: resolve(process.cwd(), ".env") });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error(
    "✖ Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_TOKEN in .env.local — see README.md",
  );
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false });

type SanityImage = { _type: "image"; alt: string; asset: { _type: "reference"; _ref: string } };
const uploaded = new Map<string, string>();

async function uploadImage(image: ImageData | null | undefined): Promise<SanityImage | undefined> {
  if (!image?.url) return undefined;
  let ref = uploaded.get(image.url);
  if (!ref) {
    let buffer: Buffer;
    if (image.url.startsWith("/")) {
      // Local file from /public
      buffer = readFileSync(resolve(process.cwd(), "public", image.url.slice(1)));
    } else {
      const res = await fetch(image.url);
      if (!res.ok) {
        console.warn(`  ! Could not download ${image.url} (${res.status}) — skipped`);
        return undefined;
      }
      buffer = Buffer.from(await res.arrayBuffer());
    }
    const filename = image.url.split("/").pop()?.split("?")[0] ?? "image";
    const asset = await client.assets.upload("image", buffer, { filename });
    ref = asset._id;
    uploaded.set(image.url, ref);
    console.log(`  ↑ image ${filename}`);
  }
  return { _type: "image", alt: image.alt, asset: { _type: "reference", _ref: ref } };
}

const withKeys = <T extends object>(items: T[]) =>
  items.map((item, i) => ({ _key: `k${i}`, ...item }));

async function main() {
  console.log(`Seeding project "${projectId}" / dataset "${dataset}"…`);
  const tx = client.transaction();

  // Resume PDF
  const pdf = await client.assets.upload(
    "file",
    readFileSync(resolve(process.cwd(), "public/resume-sample.pdf")),
    { filename: "resume.pdf", contentType: "application/pdf" },
  );
  console.log("  ↑ resume.pdf");

  const { resumeUrl: _resumeUrl, profileImage, socialLinks, ...profile } = fallbackProfile;
  void _resumeUrl;
  tx.createOrReplace({
    _id: "profile",
    _type: "profile",
    ...profile,
    profileImage: await uploadImage(profileImage),
    socialLinks: withKeys(socialLinks.map((s) => ({ _type: "socialLink", ...s }))),
    aboutStats: withKeys(profile.aboutStats.map((s) => ({ _type: "aboutStat", ...s }))),
    journey: withKeys(profile.journey.map((m) => ({ _type: "milestone", ...m }))),
    resumeFile: { _type: "file", asset: { _type: "reference", _ref: pdf._id } },
  });

  const {
    ogImage: _og,
    accentColor,
    secondaryColor,
    heroTechIcons,
    heroBackgrounds,
    ...settings
  } = fallbackSettings;
  void _og;
  tx.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    ...settings,
    heroTechIcons: withKeys(
      heroTechIcons.map(({ name, preset }) => ({
        _type: "techIcon",
        name,
        ...(preset ? { preset } : {}),
      })),
    ),
    heroBackgrounds: withKeys(
      (await Promise.all(heroBackgrounds.map(uploadImage))).filter(Boolean) as SanityImage[],
    ),
    ...(accentColor ? { accentColor } : {}),
    ...(secondaryColor ? { secondaryColor } : {}),
  });

  for (const { logo, ...s } of fallbackSkills) {
    tx.createOrReplace({ ...s, _type: "skill", ...(logo ? { logo } : {}) });
  }
  for (const f of fallbackFaqs) tx.createOrReplace({ ...f, _type: "faq" });
  for (const s of fallbackServices) tx.createOrReplace({ ...s, _type: "service" });
  for (const e of fallbackEducation) {
    const { grade, description, endYear, ...rest } = e;
    tx.createOrReplace({
      ...rest,
      _type: "education",
      ...(grade ? { grade } : {}),
      ...(description ? { description } : {}),
      ...(endYear ? { endYear } : {}),
    });
  }

  for (const e of fallbackExperiences) {
    const { companyLogo, endDate, metrics, projects, ...rest } = e;
    tx.createOrReplace({
      ...rest,
      _type: "experience",
      metrics: withKeys(metrics.map((m) => ({ _type: "metric", ...m }))),
      projects: withKeys(
        projects.map((p) => ({
          _type: "experienceProject",
          ...p,
          metrics: withKeys(p.metrics.map((m) => ({ _type: "projectMetric", ...m }))),
        })),
      ),
      ...(endDate ? { endDate } : {}),
      companyLogo: await uploadImage(companyLogo),
    });
  }

  for (const p of fallbackProjects) {
    const { slug, coverImage, gallery, liveUrl, githubUrl, tagline, icon, ...rest } = p;
    const galleryImages = (await Promise.all(gallery.map(uploadImage))).filter(Boolean);
    tx.createOrReplace({
      ...rest,
      _type: "project",
      slug: { _type: "slug", current: slug },
      coverImage: await uploadImage(coverImage),
      gallery: withKeys(galleryImages as SanityImage[]),
      ...(liveUrl ? { liveUrl } : {}),
      ...(githubUrl ? { githubUrl } : {}),
      ...(tagline ? { tagline } : {}),
      ...(icon ? { icon } : {}),
    });
  }

  for (const c of fallbackCertifications) {
    const { badgeImage, credentialUrl, ...rest } = c;
    tx.createOrReplace({
      ...rest,
      _type: "certification",
      ...(credentialUrl ? { credentialUrl } : {}),
      badgeImage: await uploadImage(badgeImage),
    });
  }

  for (const p of fallbackPosts) {
    const { slug, coverImage, ...rest } = p;
    tx.createOrReplace({
      ...rest,
      _type: "post",
      slug: { _type: "slug", current: slug },
      coverImage: await uploadImage(coverImage),
    });
  }

  await tx.commit();
  console.log("✔ Done! Open http://localhost:3000/studio to edit your content.");
}

main().catch((err) => {
  console.error("✖ Seed failed:", err);
  process.exit(1);
});
