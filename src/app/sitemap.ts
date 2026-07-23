import type { MetadataRoute } from "next";

import { servicos } from "~/content/servicos";
import { env } from "~/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.NEXT_PUBLIC_SITE_URL;
  const agora = new Date();

  const estaticas = [
    "",
    "/sobre",
    "/servicos",
    "/portfolio",
    "/agenda",
    "/trabalhe-conosco",
    "/contato",
    "/politica-de-privacidade",
    ...servicos.map((servico) => servico.href),
  ];

  return estaticas.map((caminho) => ({
    url: `${base}${caminho}`,
    lastModified: agora,
    changeFrequency: caminho === "/agenda" ? "daily" : "weekly",
    priority: caminho === "" ? 1 : 0.7,
  }));
}
