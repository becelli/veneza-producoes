"use client";

import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("nav");

  return (
    <a
      href="#conteudo-principal"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-topazio focus:px-4 focus:py-2 focus:text-fundo"
    >
      {t("pularParaConteudo")}
    </a>
  );
}
