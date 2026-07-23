import { getTranslations } from "next-intl/server";

import { Reveal, RevealItem, RevealStagger } from "~/components/motion/Reveal";
import { CartaoPortfolio } from "~/components/portfolio/CartaoPortfolio";
import { Botao } from "~/components/ui/Botao";
import { Container } from "~/components/ui/Container";
import { TituloSecao } from "~/components/ui/TituloSecao";
import type { ItemPortfolio } from "~/types/conteudo";

type PortfoliosEmDestaqueProps = {
  itens: ItemPortfolio[];
};

export async function PortfoliosEmDestaque({
  itens,
}: PortfoliosEmDestaqueProps) {
  const t = await getTranslations();

  if (itens.length === 0) return null;

  return (
    <section className="py-14 sm:py-16">
      <Container>
        <Reveal>
          <TituloSecao
            titulo={t("portfolio.titulo")}
            subtitulo={t("portfolio.subtitulo")}
            acao={
              <Botao href="/portfolio" variante="secundario">
                {t("comum.verPortfolio")}
              </Botao>
            }
            className="sm:flex-row sm:items-end sm:justify-between"
          />
        </Reveal>
        <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {itens.map((item) => (
            <RevealItem key={item._id}>
              <CartaoPortfolio item={item} />
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
