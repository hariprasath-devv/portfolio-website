import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client, token } from "@/sanity/lib/client";

/** Called by the Sanity Presentation tool to preview unpublished drafts. */
export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token }),
});
