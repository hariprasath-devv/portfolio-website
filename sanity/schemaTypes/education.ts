import { BookIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",
  icon: BookIcon,
  fields: [
    defineField({ name: "institution", type: "string", validation: (r) => r.required() }),
    defineField({ name: "degree", type: "string", validation: (r) => r.required() }),
    defineField({ name: "field", title: "Field of study", type: "string" }),
    defineField({
      name: "startYear",
      title: "Start year",
      type: "number",
      validation: (r) => r.required().min(1950).max(2100).integer(),
    }),
    defineField({
      name: "endYear",
      title: "End year",
      type: "number",
      description: "Leave empty if ongoing.",
      validation: (r) => r.min(1950).max(2100).integer(),
    }),
    defineField({ name: "grade", type: "string", description: "e.g. 8.7 CGPA, First Class" }),
    defineField({ name: "description", type: "text", rows: 3 }),
  ],
  preview: { select: { title: "degree", subtitle: "institution" } },
});
