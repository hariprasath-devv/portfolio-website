import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, studioUrl } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
  stega: { studioUrl },
});

/** Server-only token (read drafts / write). Never expose to the browser. */
export const token = process.env.SANITY_API_TOKEN;
