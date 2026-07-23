"use client";

import { useTranslations } from "next-intl";

import { VisualizadorMidia } from "~/components/portfolio/VisualizadorMidia";
import type { ItemPortfolio } from "~/types/conteudo";

type CartaoPortfolioProps = {
  item: ItemPortfolio;
};

export function CartaoPortfolio({ item }: CartaoPortfolioProps) {
  const t = useTranslations("portfolio");
  const midia = item.midias[0];

  return (
    <article className="group overflow-hidden rounded-2xl border border-linha bg-elevado shadow-suave transition duration-300 hover:-translate-y-0.5 hover:border-topazio/50 hover:brilho-topazio motion-reduce:hover:translate-y-0">
      {midia ? <VisualizadorMidia midia={midia} /> : null}
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-topazio-claro">
          {t(`segmentos.${item.segmento}`)}
        </p>
        <h3 className="mt-2 font-serif text-2xl text-tinta">{item.titulo}</h3>
        <p className="mt-2 text-sm leading-relaxed text-tinta-suave">
          {item.resumo}
        </p>
      </div>
    </article>
  );
}
