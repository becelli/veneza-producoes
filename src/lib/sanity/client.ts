import { createClient } from "next-sanity";

import { obterConfigSanity, sanityConfigurado } from "~/lib/sanity/env";

export function criarClienteSanity() {
  if (!sanityConfigurado()) {
    return null;
  }

  const { projectId, dataset, apiVersion, token } = obterConfigSanity();

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true,
    token,
    perspective: "published",
  });
}

export const sanityClient = criarClienteSanity();
