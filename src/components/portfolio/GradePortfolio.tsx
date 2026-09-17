import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { RevealItem, RevealStagger } from "~/components/motion/Reveal";
import { CartaoPortfolio } from "~/components/portfolio/CartaoPortfolio";
import type { SegmentoPortfolio } from "~/content/servicos";
import { cn } from "~/lib/utils";
import type { ItemPortfolio } from "~/types/conteudo";

export const filtrosPortfolio = [
  "todos",
  "musica",
  "teatro",
  "eventos",
  "musica-sacra",
] as const;

export type FiltroPortfolio = (typeof filtrosPortfolio)[number];

type GradePortfolioProps = {
  itens: ItemPortfolio[];
  segmentoInicial?: SegmentoPortfolio | "todos";
};

export function isFiltroPortfolio(valor: string): valor is FiltroPortfolio {
  return (filtrosPortfolio as readonly string[]).includes(valor);
}

export function hrefFiltroPortfolio(filtro: FiltroPortfolio) {
  return filtro === "todos" ? "/portfolio" : `/portfolio?segmento=${filtro}`;
}

export async function GradePortfolio({
  itens,
  segmentoInicial = "todos",
}: GradePortfolioProps) {
  const t = await getTranslations("portfolio");
  const filtrados =
    segmentoInicial === "todos"
      ? itens
      : itens.filter((item) => item.segmento === segmentoInicial);

  return (
    <div>
      <div
        role="group"
        aria-label={t("filtros")}
        className="mb-8 flex flex-wrap gap-2"
      >
        {filtrosPortfolio.map((item) => (
          <Link
            key={item}
            href={hrefFiltroPortfolio(item)}
            scroll={false}
            aria-current={segmentoInicial === item ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition duration-300",
              segmentoInicial === item
                ? "bg-topazio text-fundo"
                : "bg-elevado text-tinta-suave ring-linha hover:text-tinta hover:ring-topazio ring-1",
            )}
          >
            {t(`segmentos.${item}`)}
          </Link>
        ))}
      </div>

      {filtrados.length === 0 ? (
        <p className="border-linha bg-elevado text-tinta-suave rounded-2xl border border-dashed p-8 text-center">
          {t("vazio")}
        </p>
      ) : (
        <RevealStagger className="grid gap-6 sm:grid-cols-2">
          {filtrados.map((item) => (
            <RevealItem key={item._id}>
              <CartaoPortfolio item={item} />
            </RevealItem>
          ))}
        </RevealStagger>
      )}
    </div>
  );
}
