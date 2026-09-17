import { getTranslations } from "next-intl/server";

import {
  GradePortfolio,
  isFiltroPortfolio,
} from "~/components/portfolio/GradePortfolio";
import { HeroInterno } from "~/components/secoes/HeroInterno";
import { Container } from "~/components/ui/Container";
import { obterPortfolio } from "~/lib/conteudo";
import { criarMetadata } from "~/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("portfolio");
  return criarMetadata({
    titulo: t("titulo"),
    descricao: t("subtitulo"),
    caminho: "/portfolio",
  });
}

type PortfolioPageProps = {
  searchParams: Promise<{ segmento?: string | string[] }>;
};

export default async function PortfolioPage({
  searchParams,
}: PortfolioPageProps) {
  const t = await getTranslations();
  const params = await searchParams;
  const bruto = Array.isArray(params.segmento)
    ? params.segmento[0]
    : params.segmento;
  const segmento = bruto && isFiltroPortfolio(bruto) ? bruto : "todos";
  const itens = await obterPortfolio();

  return (
    <>
      <HeroInterno
        titulo={t("portfolio.titulo")}
        subtitulo={t("portfolio.subtitulo")}
        crumbs={[
          { rotulo: t("nav.inicio"), href: "/" },
          { rotulo: t("portfolio.titulo") },
        ]}
      />
      <Container className="py-12 sm:py-16">
        <GradePortfolio itens={itens} segmentoInicial={segmento} />
      </Container>
    </>
  );
}
