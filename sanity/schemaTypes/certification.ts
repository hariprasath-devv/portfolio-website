import { CheckmarkCircleIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { imageField } from "./shared";

export const certification = defineType({
  name: "certification",
  title: "Certification",
  type: "document",
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "issuer", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "date",
      title: "Issue date",
      type: "date",
      validation: (r) => r.required(),
    }),
    defineField({ name: "credentialUrl", title: "Credential URL", type: "url" }),
    imageField("badgeImage", "Badge image"),
  ],
  preview: { select: { title: "name", subtitle: "issuer", media: "badgeImage" } },
});
