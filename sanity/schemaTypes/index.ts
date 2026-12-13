import type { SchemaTypeDefinition } from "sanity";
import { certification } from "./certification";
import { education } from "./education";
import { experience } from "./experience";
import { faq } from "./faq";
import { post } from "./post";
import { profile } from "./profile";
import { project } from "./project";
import { service } from "./service";
import { siteSettings } from "./siteSettings";
import { skill } from "./skill";

export const SINGLETON_TYPES = ["siteSettings", "profile"] as const;

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  profile,
  skill,
  experience,
  project,
  service,
  education,
  certification,
  faq,
  post,
];
