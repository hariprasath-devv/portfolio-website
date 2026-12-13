import {
  siAngular,
  siCss,
  siFirebase,
  siGithub,
  siHtml5,
  siKubernetes,
  siNestjs,
  siRedis,
  siSanity,
  siSass,
  siStripe,
  siSupabase,
  siVite,
  siVuedotjs,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGraphql,
  siGsap,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRedux,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import Image from "next/image";
import type { TechIcon as TechIconData, TechIconKey } from "@/lib/types";
import { cn } from "@/lib/utils";

const PRESETS: Record<TechIconKey, SimpleIcon> = {
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nextjs: siNextdotjs,
  nodejs: siNodedotjs,
  express: siExpress,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  mysql: siMysql,
  prisma: siPrisma,
  graphql: siGraphql,
  tailwindcss: siTailwindcss,
  threejs: siThreedotjs,
  gsap: siGsap,
  redux: siRedux,
  python: siPython,
  docker: siDocker,
  git: siGit,
  figma: siFigma,
  vercel: siVercel,
  nestjs: siNestjs,
  html: siHtml5,
  css: siCss,
  sass: siSass,
  redis: siRedis,
  firebase: siFirebase,
  supabase: siSupabase,
  kubernetes: siKubernetes,
  github: siGithub,
  vite: siVite,
  sanity: siSanity,
  stripe: siStripe,
  vue: siVuedotjs,
  angular: siAngular,
};

/** Brand colour usable on the current theme (very dark brands → foreground). */
export function techColor(key: TechIconKey | null | undefined): string | null {
  const preset = key ? PRESETS[key] : undefined;
  return preset ? brandColor(preset.hex) : null;
}

const ALIASES: Record<string, TechIconKey> = {
  js: "javascript",
  ts: "typescript",
  reactjs: "react",
  next: "nextjs",
  node: "nodejs",
  expressjs: "express",
  postgres: "postgresql",
  mongo: "mongodb",
  tailwind: "tailwindcss",
  three: "threejs",
  html5: "html",
  css3: "css",
  scss: "sass",
  k8s: "kubernetes",
  vuejs: "vue",
  nest: "nestjs",
};

/** Best-effort match from a free-text tech name ("Next.js", "Node.js") to a logo key. */
export function guessTechKey(name: string): TechIconKey | null {
  const n = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (n in PRESETS) return n as TechIconKey;
  return ALIASES[n] ?? null;
}

export const hasTechLogo = (key: string | null | undefined): key is TechIconKey =>
  Boolean(key && key in PRESETS);

/** Very dark brand colours (Next.js, Three.js…) are invisible on dark glass → use foreground. */
function brandColor(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 60 ? "var(--fg)" : `#${hex}`;
}

/** Renders a CMS-uploaded icon, or a built-in brand logo (simple-icons, CC0). */
export function TechIcon({ icon, className }: { icon: TechIconData; className?: string }) {
  if (icon.image) {
    return (
      <Image
        src={icon.image.url}
        alt=""
        width={40}
        height={40}
        unoptimized
        draggable={false}
        className={cn("object-contain", className)}
      />
    );
  }
  const preset = icon.preset ? PRESETS[icon.preset] : undefined;
  if (!preset) return null;
  return (
    <svg viewBox="0 0 24 24" fill={brandColor(preset.hex)} className={className} aria-hidden="true">
      <path d={preset.path} />
    </svg>
  );
}
