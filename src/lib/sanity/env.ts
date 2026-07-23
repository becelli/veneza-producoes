import { env } from "~/env";

export function sanityConfigurado(): boolean {
  return Boolean(env.NEXT_PUBLIC_SANITY_PROJECT_ID);
}

export function obterConfigSanity() {
  return {
    projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "placeholder",
    dataset: env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION,
    token: env.SANITY_API_TOKEN,
  };
}
