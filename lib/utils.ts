import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export function formatDate(date: string | null | undefined, opts?: Intl.DateTimeFormatOptions) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", opts ?? { month: "short", year: "numeric" }).format(
    new Date(date),
  );
}

export function formatRange(start: string, end: string | null, isCurrent: boolean) {
  return `${formatDate(start)} — ${isCurrent || !end ? "Present" : formatDate(end)}`;
}

/** Validates a CSS hex colour coming from the CMS before injecting it into a <style> tag. */
export function safeHex(value: string | null | undefined): string | null {
  return value && /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value.trim())
    ? value.trim()
    : null;
}

export function readingTime(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
