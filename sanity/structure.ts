import { CogIcon, UserIcon } from "@sanity/icons";
import type { StructureResolver } from "sanity/structure";

const singleton = (
  S: Parameters<StructureResolver>[0],
  type: string,
  title: string,
  icon: typeof CogIcon,
) =>
  S.listItem()
    .title(title)
    .id(type)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      singleton(S, "profile", "Profile", UserIcon),
      singleton(S, "siteSettings", "Site Settings", CogIcon),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("experience").title("Experience"),
      S.documentTypeListItem("skill").title("Skills"),
      S.documentTypeListItem("service").title("Services"),
      S.documentTypeListItem("education").title("Education"),
      S.documentTypeListItem("certification").title("Certifications"),
      S.documentTypeListItem("faq").title("FAQ"),
      S.divider(),
      S.documentTypeListItem("post").title("Blog Posts"),
    ]);
