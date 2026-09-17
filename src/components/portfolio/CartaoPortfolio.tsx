import { getTranslations } from "next-intl/server";

import { VisualizadorMidia } from "~/components/portfolio/VisualizadorMidia";
import { MidiaPlaceholder } from "~/components/ui/MidiaPlaceholder";
import type { ItemPortfolio } from "~/types/conteudo";

type CartaoPortfolioProps = {
  item: ItemPortfolio;
};

export async function CartaoPortfolio({ item }: CartaoPortfolioProps) {
  const t = await getTranslations("portfolio");
  const midia = item.midias[0];

  return (
    <article className="group border-linha bg-elevado shadow-suave hover:border-topazio/50 hover:brilho-topazio overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0">
      {midia ? (
        <VisualizadorMidia
          midia={midia}
          placeholder={
            <MidiaPlaceholder rotulo={midia.alt} className="rounded-xl" />
          }
        />
      ) : null}
      <div className="p-5">
        <p className="text-topazio-claro text-xs font-semibold tracking-[0.18em] uppercase">
          {t(`segmentos.${item.segmento}`)}
        </p>
        <h3 className="text-tinta mt-2 font-serif text-2xl">{item.titulo}</h3>
        <p className="text-tinta-suave mt-2 text-sm leading-relaxed">
          {item.resumo}
        </p>
      </div>
    </article>
  );
}
