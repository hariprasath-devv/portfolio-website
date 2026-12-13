import { HelpCircleIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { orderField } from "./shared";

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  icon: HelpCircleIcon,
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required().max(160) }),
    defineField({
      name: "answer",
      type: "text",
      rows: 4,
      validation: (r) => r.required().max(800),
    }),
    orderField,
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "question", subtitle: "answer" } },
});
