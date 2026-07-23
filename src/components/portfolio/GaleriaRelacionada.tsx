import { getTranslations } from "next-intl/server";

import { Reveal, RevealItem, RevealStagger } from "~/components/motion/Reveal";
import { CartaoPortfolio } from "~/components/portfolio/CartaoPortfolio";
import { TituloSecao } from "~/components/ui/TituloSecao";
import type { ItemPortfolio } from "~/types/conteudo";

type GaleriaRelacionadaProps = {
  itens: ItemPortfolio[];
};

export async function GaleriaRelacionada({ itens }: GaleriaRelacionadaProps) {
  const t = await getTranslations("portfolio");

  if (itens.length === 0) return null;

  return (
    <section className="mt-12">
      <Reveal>
        <TituloSecao titulo={t("titulo")} subtitulo={t("subtitulo")} />
      </Reveal>
      <RevealStagger className="grid gap-6 sm:grid-cols-2">
        {itens.slice(0, 4).map((item) => (
          <RevealItem key={item._id}>
            <CartaoPortfolio item={item} />
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}
