import { CogIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { TECH_ICON_KEYS } from "../../lib/types";
import { hexRegex, imageField } from "./shared";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "seo", title: "SEO", default: true },
    { name: "theme", title: "Theme" },
    { name: "sections", title: "Sections" },
  ],
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site title",
      type: "string",
      group: "seo",
      description: "Browser tab and search result title.",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO description",
      type: "text",
      rows: 3,
      group: "seo",
      description: "Shown in Google results and social shares (max 160 characters).",
      validation: (rule) => rule.max(160).warning("Keep it under 160 characters."),
    }),
    imageField("ogImage", "Social share image", {
      group: "seo",
      description: "1200×630 image for link previews. Leave empty to auto-generate one.",
    }),
    defineField({
      name: "accentColor",
      title: "Accent colour",
      type: "string",
      group: "theme",
      description: "Hex colour, e.g. #7C5CFF. Overrides the --accent CSS variable.",
      validation: (rule) =>
        rule.custom((v) => !v || hexRegex.test(v) || "Use a hex colour like #7C5CFF"),
    }),
    defineField({
      name: "secondaryColor",
      title: "Secondary colour",
      type: "string",
      group: "theme",
      description: "Hex colour, e.g. #22D3EE. Overrides --accent-secondary.",
      validation: (rule) =>
        rule.custom((v) => !v || hexRegex.test(v) || "Use a hex colour like #22D3EE"),
    }),
    defineField({
      name: "enable3D",
      title: "Enable 3D hero",
      type: "boolean",
      group: "theme",
      description: "Show the interactive 3D hero visual (falls back to the floating icons).",
      initialValue: true,
    }),
    defineField({
      name: "heroBackgrounds",
      title: "Hero background images",
      type: "array",
      group: "theme",
      description:
        "Large images that slowly cross-fade behind the hero (they are dimmed automatically).",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Alternative text" }],
        }),
      ],
      options: { layout: "grid" },
      validation: (r) => r.max(8),
    }),
    defineField({
      name: "showPattern",
      title: "Background pattern",
      type: "boolean",
      group: "theme",
      description: "Faint hand-drawn tech doodles behind the whole site.",
      initialValue: true,
    }),
    defineField({
      name: "heroBackgroundInterval",
      title: "Hero background interval (seconds)",
      type: "number",
      group: "theme",
      description: "How long each background image shows before slowly cross-fading to the next.",
      initialValue: 2,
      validation: (r) => r.min(1).max(30),
    }),
    defineField({
      name: "heroTechIcons",
      title: "Hero floating icons",
      type: "array",
      group: "theme",
      description:
        "Tech logos that drift upward in the hero (6 looks best). Pick a built-in logo, or upload your own SVG/PNG to override it.",
      of: [
        defineArrayMember({
          type: "object",
          name: "techIcon",
          fields: [
            defineField({
              name: "name",
              type: "string",
              description: "Used as the accessible label.",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "preset",
              title: "Built-in logo",
              type: "string",
              options: { list: TECH_ICON_KEYS.map((k) => ({ title: k, value: k })) },
            }),
            defineField({
              name: "image",
              title: "Custom icon (overrides built-in)",
              type: "image",
              description: "Square SVG or PNG with a transparent background.",
              options: { accept: "image/svg+xml,image/png,image/webp" },
            }),
          ],
          validation: (r) =>
            r.custom((v: { preset?: string; image?: { asset?: unknown } } | undefined) =>
              v?.preset || v?.image?.asset ? true : "Choose a built-in logo or upload an icon",
            ),
          preview: { select: { title: "name", subtitle: "preset", media: "image" } },
        }),
      ],
      validation: (r) => r.max(9),
    }),
    defineField({
      name: "availableForWork",
      title: "Available for work",
      type: "boolean",
      group: "sections",
      description: "Shows the pulsing “Available for work” badge in the hero.",
      initialValue: true,
    }),
    defineField({
      name: "showServices",
      title: "Show Services section",
      type: "boolean",
      group: "sections",
      initialValue: true,
    }),
    defineField({
      name: "showFaq",
      title: "Show FAQ section",
      type: "boolean",
      group: "sections",
      initialValue: true,
    }),
    defineField({
      name: "showBlog",
      title: "Show Blog",
      type: "boolean",
      group: "sections",
      description: "Enables /blog and the navbar link.",
      initialValue: true,
    }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
});
