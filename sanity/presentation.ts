import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from "sanity/presentation";

const home = { title: "Home", href: "/" };

export const resolve: PresentationPluginOptions["resolve"] = {
  mainDocuments: defineDocuments([
    { route: "/projects/:slug", filter: `_type == "project" && slug.current == $slug` },
    { route: "/blog/:slug", filter: `_type == "post" && slug.current == $slug` },
  ]),
  locations: {
    profile: defineLocations({
      message: "Used across the site",
      locations: [home, { title: "Resume", href: "/resume" }],
    }),
    siteSettings: defineLocations({ message: "Global settings", locations: [home] }),
    project: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => ({
        locations: [
          { title: doc?.title || "Untitled", href: `/projects/${doc?.slug}` },
          { title: "Projects", href: "/projects" },
        ],
      }),
    }),
    post: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => ({
        locations: [
          { title: doc?.title || "Untitled", href: `/blog/${doc?.slug}` },
          { title: "Blog", href: "/blog" },
        ],
      }),
    }),
    ...Object.fromEntries(
      ["skill", "experience", "service", "education", "certification", "faq"].map((t) => [
        t,
        defineLocations({ locations: [home] }),
      ]),
    ),
  },
};
