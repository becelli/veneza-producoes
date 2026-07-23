import createImageUrlBuilder from "@sanity/image-url";

import { obterConfigSanity, sanityConfigurado } from "~/lib/sanity/env";

const builder = sanityConfigurado()
  ? createImageUrlBuilder({
      projectId: obterConfigSanity().projectId,
      dataset: obterConfigSanity().dataset,
    })
  : null;

export function urlParaImagem(source: Parameters<
  NonNullable<typeof builder>["image"]
>[0]) {
  if (!builder) return null;
  return builder.image(source);
}
