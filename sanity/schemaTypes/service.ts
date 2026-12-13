import { RocketIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { iconField, orderField } from "./shared";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  icon: RocketIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      validation: (r) => r.required().max(240),
    }),
    iconField(),
    orderField,
  ],
  preview: { select: { title: "title", subtitle: "description" } },
});
