import type { Metadata } from "next";

import { env } from "~/env";

const siteName = "Veneza Produções";

export function metadataBaseUrl() {
  return new URL(env.NEXT_PUBLIC_SITE_URL);
}

export function criarMetadata(opcoes: {
  titulo: string;
  descricao: string;
  caminho?: string;
}): Metadata {
  const url = opcoes.caminho
    ? new URL(opcoes.caminho, env.NEXT_PUBLIC_SITE_URL).toString()
    : env.NEXT_PUBLIC_SITE_URL;

  return {
    title: opcoes.titulo,
    description: opcoes.descricao,
    alternates: { canonical: url },
    openGraph: {
      title: opcoes.titulo,
      description: opcoes.descricao,
      url,
      siteName,
      locale: "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: opcoes.titulo,
      description: opcoes.descricao,
    },
  };
}
