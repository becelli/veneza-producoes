import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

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
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
