"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { CartaoPortfolio } from "~/components/portfolio/CartaoPortfolio";
import type { SegmentoPortfolio } from "~/content/servicos";
import type { ItemPortfolio } from "~/types/conteudo";
import { cn } from "~/lib/utils";

const filtros = [
  "todos",
  "musica",
  "teatro",
  "eventos",
  "musica-sacra",
] as const;

type Filtro = (typeof filtros)[number];

type GradePortfolioProps = {
  itens: ItemPortfolio[];
  segmentoInicial?: SegmentoPortfolio | "todos";
};

export function GradePortfolio({
  itens,
  segmentoInicial = "todos",
}: GradePortfolioProps) {
  const t = useTranslations("portfolio");
  const [filtro, setFiltro] = useState<Filtro>(segmentoInicial);
  const reduzir = useReducedMotion();

  const filtrados = useMemo(() => {
    if (filtro === "todos") return itens;
    return itens.filter((item) => item.segmento === filtro);
  }, [filtro, itens]);

  return (
    <div>
      <div
        role="group"
        aria-label={t("filtros")}
        className="mb-8 flex flex-wrap gap-2"
      >
        {filtros.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFiltro(item)}
            aria-pressed={filtro === item}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition duration-300",
              filtro === item
                ? "bg-topazio text-fundo"
                : "bg-elevado text-tinta-suave ring-1 ring-linha hover:text-tinta hover:ring-topazio",
            )}
          >
            {t(`segmentos.${item}`)}
          </button>
        ))}
      </div>

      {filtrados.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-linha bg-elevado p-8 text-center text-tinta-suave">
          {t("vazio")}
        </p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtrados.map((item) => (
              <motion.li
                key={item._id}
                layout={!reduzir}
                initial={reduzir ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduzir ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: reduzir ? 0 : 0.35 }}
              >
                <CartaoPortfolio item={item} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
