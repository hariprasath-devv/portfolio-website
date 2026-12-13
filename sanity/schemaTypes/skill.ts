import { BoltIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { SKILL_CATEGORIES, TECH_ICON_KEYS } from "../../lib/types";
import { iconField, orderField } from "./shared";

export const skill = defineType({
  name: "skill",
  title: "Skill",
  type: "document",
  icon: BoltIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "category",
      type: "string",
      options: { list: [...SKILL_CATEGORIES], layout: "radio" },
      initialValue: "Frontend",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "logo",
      title: "Brand logo",
      type: "string",
      description:
        "Shown in the Tech Stack section and logo strip. Leave empty to use the icon below.",
      options: { list: TECH_ICON_KEYS.map((k) => ({ title: k, value: k })) },
    }),
    iconField("Fallback icon when no brand logo is set."),
    defineField({
      name: "level",
      type: "number",
      description: "Proficiency from 1 (learning) to 5 (expert).",
      initialValue: 4,
      validation: (r) => r.required().min(1).max(5).integer(),
    }),
    orderField,
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "category" } },
});
