"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId, studioUrl } from "./sanity/env";
import { resolve } from "./sanity/presentation";
import { SINGLETON_TYPES, schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

const singletons = new Set<string>(SINGLETON_TYPES);

export default defineConfig({
  basePath: studioUrl,
  title: "Portfolio CMS",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Hide singletons from the global "New document" menu
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.has(schemaType)),
  },
  document: {
    // Singletons can't be duplicated or deleted
    actions: (input, context) =>
      singletons.has(context.schemaType)
        ? input.filter(
            ({ action }) => action && ["publish", "discardChanges", "restore"].includes(action),
          )
        : input,
  },
  plugins: [
    structureTool({ structure }),
    presentationTool({
      resolve,
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable" } },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
