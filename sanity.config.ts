import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { estruturaDesk } from "./src/sanity/estrutura";
import { schemaTypes } from "./src/sanity/schemaTypes";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "placeholder";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export default defineConfig({
  name: "veneza-producoes",
  title: "Veneza Produções",
  projectId,
  dataset,
  basePath: "/gestao",
  plugins: [
    structureTool({ structure: estruturaDesk }),
    ...(process.env.NODE_ENV === "development" ? [visionTool()] : []),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => schemaType !== "configuracoesSite"),
  },
  document: {
    newDocumentOptions: (prev) =>
      prev.filter((template) => template.templateId !== "configuracoesSite"),
    actions: (prev, { schemaType }) =>
      schemaType === "configuracoesSite"
        ? prev.filter(
            ({ action }) => action !== "delete" && action !== "duplicate",
          )
        : prev,
  },
});
