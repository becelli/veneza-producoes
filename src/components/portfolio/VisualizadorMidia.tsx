"use client";

import Image from "next/image";
import { type ReactNode, useState } from "react";
import { useTranslations } from "next-intl";

import type { MidiaPortfolio } from "~/types/conteudo";

type VisualizadorMidiaProps = {
  midia: MidiaPortfolio;
  placeholder: ReactNode;
  prioridade?: boolean;
};

function extrairEmbed(url?: string, provedor?: MidiaPortfolio["provedor"]) {
  if (!url) return null;
  if (
    provedor === "youtube" ||
    url.includes("youtube") ||
    url.includes("youtu.be")
  ) {
    const id =
      /(?:v=|youtu\.be\/)([\w-]{11})/.exec(url)?.[1] ??
      /embed\/([\w-]{11})/.exec(url)?.[1];
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }
  if (provedor === "vimeo" || url.includes("vimeo")) {
    const id = /vimeo\.com\/(\d+)/.exec(url)?.[1];
    return id ? `https://player.vimeo.com/video/${id}` : null;
  }
  return null;
}

export function VisualizadorMidia({
  midia,
  placeholder,
  prioridade = false,
}: VisualizadorMidiaProps) {
  const t = useTranslations("portfolio");
  const [reproduzindo, setReproduzindo] = useState(false);
  const embed = extrairEmbed(midia.urlExterna, midia.provedor);
  const imagemUrl = midia.imagem?.url ?? midia.capa?.url;

  if (midia.tipo === "video") {
    if (reproduzindo && embed) {
      return (
        <div className="bg-superficie aspect-video overflow-hidden rounded-xl">
          <iframe
            src={`${embed}?autoplay=1`}
            title={midia.alt}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }

    return (
      <div className="relative overflow-hidden rounded-xl">
        {imagemUrl ? (
          <Image
            src={imagemUrl}
            alt={midia.alt}
            width={midia.imagem?.width ?? 1280}
            height={midia.imagem?.height ?? 720}
            className="aspect-video w-full object-cover"
            priority={prioridade}
          />
        ) : (
          placeholder
        )}
        {embed ? (
          <button
            type="button"
            onClick={() => setReproduzindo(true)}
            className="bg-fundo/40 text-tinta hover:bg-fundo/55 absolute inset-0 flex items-center justify-center text-sm font-semibold transition"
          >
            {t("reproduzirVideo")}
          </button>
        ) : null}
      </div>
    );
  }

  if (imagemUrl) {
    return (
      <Image
        src={imagemUrl}
        alt={midia.alt}
        width={midia.imagem?.width ?? 1280}
        height={midia.imagem?.height ?? 720}
        className="aspect-video w-full rounded-xl object-cover"
        placeholder={midia.imagem?.lqip ? "blur" : "empty"}
        blurDataURL={midia.imagem?.lqip}
        priority={prioridade}
      />
    );
  }

  return placeholder;
}
