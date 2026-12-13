import { ProjectsIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { ICON_KEYS } from "../../lib/types";
import { imageField, orderField, richTextField } from "./shared";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: ProjectsIcon,
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "caseStudy", title: "Case study" },
    { name: "media", title: "Media" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "main", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      group: "main",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short description",
      type: "text",
      rows: 2,
      group: "main",
      validation: (r) => r.required().max(200),
    }),
    defineField({
      name: "category",
      type: "string",
      group: "main",
      description: "Used for filtering, e.g. Web App, 3D / Creative.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "techStack",
      title: "Tech stack",
      type: "array",
      group: "main",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({ name: "liveUrl", title: "Live URL", type: "url", group: "main" }),
    defineField({ name: "githubUrl", title: "GitHub URL", type: "url", group: "main" }),
    defineField({
      name: "featured",
      type: "boolean",
      group: "main",
      description: "Show on the home page.",
      initialValue: false,
    }),
    defineField({
      name: "isOwnProject",
      title: "Own project",
      type: "boolean",
      group: "main",
      description:
        "Personal / side project — shown in the “Own projects” section on the home page.",
      initialValue: false,
    }),
    defineField({
      name: "tagline",
      type: "string",
      group: "main",
      description: "Short subtitle, e.g. “Full-stack tutorial publishing platform”.",
      validation: (r) => r.max(80),
    }),
    defineField({
      name: "highlights",
      type: "array",
      group: "main",
      description: "Bullet points shown in “Own projects” (3–5 works best).",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "icon",
      type: "string",
      group: "main",
      description: "Icon shown next to the title in “Own projects”.",
      options: { list: ICON_KEYS.map((k) => ({ title: k, value: k })) },
    }),
    orderField,
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "date",
      group: "main",
      initialValue: () => new Date().toISOString().slice(0, 10),
    }),
    imageField("coverImage", "Cover image", { required: true, group: "media" }),
    defineField({
      name: "gallery",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Alternative text" }],
        }),
      ],
      options: { layout: "grid" },
    }),
    defineField({ name: "problem", type: "text", rows: 4, group: "caseStudy" }),
    defineField({ name: "solution", type: "text", rows: 4, group: "caseStudy" }),
    defineField({ name: "results", type: "text", rows: 4, group: "caseStudy" }),
    { ...richTextField("body", "Body", "Extra case-study content."), group: "caseStudy" },
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "category", media: "coverImage" } },
});
