import { CaseIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField, orderField, richTextField } from "./shared";

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  icon: CaseIcon,
  fields: [
    defineField({ name: "company", type: "string", validation: (r) => r.required() }),
    imageField("companyLogo", "Company logo"),
    defineField({ name: "role", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "employmentType",
      title: "Employment type",
      type: "string",
      options: { list: ["Full-time", "Part-time", "Contract", "Freelance", "Internship"] },
      initialValue: "Full-time",
    }),
    defineField({ name: "location", type: "string" }),
    defineField({
      name: "startDate",
      title: "Start date",
      type: "date",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "isCurrent",
      title: "I currently work here",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "endDate",
      title: "End date",
      type: "date",
      hidden: ({ document }) => Boolean(document?.isCurrent),
      validation: (r) =>
        r.custom((end, ctx) => {
          const doc = ctx.document as { isCurrent?: boolean; startDate?: string } | undefined;
          if (doc?.isCurrent || !end) return true;
          return !doc?.startDate || end >= doc.startDate || "End date must be after start date";
        }),
    }),
    richTextField(
      "description",
      "Description",
      "Achievements and responsibilities (bullets work well).",
    ),
    defineField({
      name: "techUsed",
      title: "Tech used",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "metrics",
      title: "Impact metrics",
      type: "array",
      description: "2–3 headline numbers, e.g. 2K+ users, 30% faster.",
      of: [
        defineArrayMember({
          type: "object",
          name: "metric",
          fields: [
            defineField({ name: "value", type: "string", validation: (r) => r.required().max(10) }),
            defineField({ name: "label", type: "string", validation: (r) => r.required().max(40) }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
      validation: (r) => r.max(4),
    }),
    defineField({
      name: "projects",
      title: "Projects at this company",
      type: "array",
      description: "Shown as a swipeable carousel under the company header.",
      of: [
        defineArrayMember({
          type: "object",
          name: "experienceProject",
          fields: [
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "description",
              type: "text",
              rows: 3,
              validation: (r) => r.max(400),
            }),
            defineField({
              name: "highlights",
              type: "array",
              description: "Bullet points with a check icon (3–6 works best).",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "techUsed",
              title: "Tech used",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
              options: { layout: "tags" },
            }),
            defineField({
              name: "metrics",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "projectMetric",
                  fields: [
                    defineField({
                      name: "value",
                      type: "string",
                      validation: (r) => r.required().max(10),
                    }),
                    defineField({
                      name: "label",
                      type: "string",
                      validation: (r) => r.required().max(40),
                    }),
                  ],
                  preview: { select: { title: "value", subtitle: "label" } },
                }),
              ],
              validation: (r) => r.max(3),
            }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
    }),
    orderField,
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "role", subtitle: "company", media: "companyLogo" } },
});
