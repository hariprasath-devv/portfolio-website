import { defineArrayMember, defineField } from "sanity";
import { ICON_KEYS, SOCIAL_PLATFORMS } from "../../lib/types";

/** Image field with required alt text + hotspot. */
export const imageField = (
  name: string,
  title: string,
  opts: { required?: boolean; description?: string; group?: string } = {},
) =>
  defineField({
    name,
    title,
    type: "image",
    group: opts.group,
    description: opts.description,
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alternative text",
        type: "string",
        description: "Describe the image for screen readers and SEO.",
      }),
    ],
    validation: opts.required ? (rule) => rule.required() : undefined,
  });

/** Rich text (Portable Text) with headings, lists, links and inline images. */
export const richTextField = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: "array",
    description,
    of: [
      defineArrayMember({
        type: "block",
        styles: [
          { title: "Normal", value: "normal" },
          { title: "Heading 2", value: "h2" },
          { title: "Heading 3", value: "h3" },
          { title: "Quote", value: "blockquote" },
        ],
        marks: {
          annotations: [
            {
              name: "link",
              type: "object",
              title: "Link",
              fields: [{ name: "href", type: "url", title: "URL" }],
            },
          ],
        },
      }),
      defineArrayMember({
        type: "image",
        options: { hotspot: true },
        fields: [{ name: "alt", type: "string", title: "Alternative text" }],
      }),
    ],
  });

export const iconField = (description = "Icon shown next to the item.") =>
  defineField({
    name: "icon",
    title: "Icon",
    type: "string",
    description,
    options: { list: ICON_KEYS.map((k) => ({ title: k, value: k })) },
    initialValue: "code",
    validation: (rule) => rule.required(),
  });

export const orderField = defineField({
  name: "order",
  title: "Order",
  type: "number",
  description: "Lower numbers appear first.",
  initialValue: 10,
});

export const socialPlatformOptions = SOCIAL_PLATFORMS.map((p) => ({ title: p, value: p }));
export const hexRegex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
