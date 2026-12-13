import { UserIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { ICON_KEYS } from "../../lib/types";
import { imageField, richTextField, socialPlatformOptions } from "./shared";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({
      name: "fullName",
      title: "Full name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description: "Main job title, e.g. Full-Stack Developer.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "rotatingRoles",
      title: "Rotating roles",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Titles that rotate in the hero.",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: "One-line pitch under your name.",
      validation: (r) => r.max(140),
    }),
    defineField({
      name: "shortBio",
      title: "Short bio",
      type: "text",
      rows: 4,
      description: "3–4 lines for the About section.",
    }),
    richTextField("longBio", "Long bio", "Extended story shown in the About section."),
    imageField("profileImage", "Profile image"),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "timezone",
      title: "Timezone",
      type: "string",
      description: 'IANA name for the live clock on the loading screen, e.g. "Asia/Kolkata".',
      initialValue: "Asia/Kolkata",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (r) => r.required().email(),
    }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({
      name: "resumeFile",
      title: "Resume (PDF)",
      type: "file",
      description:
        "Upload your CV. Every “Download Resume” button links here — replace it any time.",
      options: { accept: "application/pdf" },
      validation: (r) =>
        r.custom((file) => {
          const ref = (file as { asset?: { _ref?: string } } | undefined)?.asset?._ref;
          return !ref || ref.endsWith("-pdf") || "Only PDF files are allowed";
        }),
    }),
    defineField({
      name: "aboutStats",
      title: "About numbers",
      type: "array",
      description: "Count-up numbers in the About section (4 looks best).",
      of: [
        defineArrayMember({
          type: "object",
          name: "aboutStat",
          fields: [
            defineField({ name: "value", type: "number", validation: (r) => r.required().min(0) }),
            defineField({
              name: "suffix",
              type: "string",
              description: "e.g. + or M+",
              initialValue: "+",
            }),
            defineField({ name: "label", type: "string", validation: (r) => r.required() }),
          ],
          preview: {
            select: { value: "value", suffix: "suffix", label: "label" },
            prepare: ({ value, suffix, label }) => ({
              title: `${value ?? ""}${suffix ?? ""}`,
              subtitle: label,
            }),
          },
        }),
      ],
      validation: (r) => r.max(6),
    }),
    defineField({
      name: "journey",
      title: "Journey timeline",
      type: "array",
      description: "Year-by-year milestones shown in the About section.",
      of: [
        defineArrayMember({
          type: "object",
          name: "milestone",
          fields: [
            defineField({ name: "year", type: "string", validation: (r) => r.required() }),
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "description", type: "text", rows: 2 }),
            defineField({
              name: "icon",
              type: "string",
              description: "Icon shown on the timeline line.",
              options: { list: ICON_KEYS.map((k) => ({ title: k, value: k })) },
            }),
          ],
          preview: { select: { title: "title", subtitle: "year" } },
        }),
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "socialLink",
          fields: [
            defineField({
              name: "platform",
              type: "string",
              options: { list: socialPlatformOptions },
              validation: (r) => r.required(),
            }),
            defineField({
              name: "url",
              type: "url",
              validation: (r) => r.required().uri({ scheme: ["http", "https", "mailto"] }),
            }),
          ],
          preview: { select: { title: "platform", subtitle: "url" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "fullName", subtitle: "role", media: "profileImage" } },
});
