import { getTranslations } from "next-intl/server";

import { EventoEmDestaque } from "~/components/agenda/EventoEmDestaque";
import { Reveal } from "~/components/motion/Reveal";
import { PortfoliosEmDestaque } from "~/components/portfolio/PortfoliosEmDestaque";
import { ChamadaParaAcao } from "~/components/secoes/ChamadaParaAcao";
import { GradeServicos } from "~/components/secoes/GradeServicos";
import { HeroPrincipal } from "~/components/secoes/HeroPrincipal";
import { Botao } from "~/components/ui/Botao";
import { Container } from "~/components/ui/Container";
import { MidiaPlaceholder } from "~/components/ui/MidiaPlaceholder";
import {
  obterEventoDestaque,
  obterPortfolioDestaque,
} from "~/lib/conteudo";
import { criarMetadata } from "~/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  return criarMetadata({
    titulo: t("defaultTitle"),
    descricao: t("defaultDescription"),
    caminho: "/",
  });
}

export default async function HomePage() {
  const t = await getTranslations();
  const [evento, portfolios] = await Promise.all([
    obterEventoDestaque(),
    obterPortfolioDestaque(3),
  ]);

  return (
    <>
      <HeroPrincipal />

      <section className="py-14 sm:py-16">
        <Container>
          <Reveal className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl text-tinta sm:text-4xl">
                {t("home.sobreTitulo")}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-tinta-suave">
                {t("home.sobreTexto")}
              </p>
              <div className="mt-6">
                <Botao href="/sobre" variante="secundario">
                  {t("comum.saibaMais")}
                </Botao>
              </div>
            </div>
            <MidiaPlaceholder
              className="rounded-2xl"
              rotulo="Sobre — fotografia da equipe ou ensaio (placeholder)"
            />
          </Reveal>
        </Container>
      </section>

      <GradeServicos />
      <EventoEmDestaque evento={evento} />
      <PortfoliosEmDestaque itens={portfolios} />
      <ChamadaParaAcao
        titulo={t("home.ctaTitulo")}
        texto={t("home.ctaTexto")}
        primarioRotulo={t("comum.solicitarOrcamento")}
        secundarioHref="/servicos"
        secundarioRotulo={t("nav.servicos")}
      />
    </>
  );
}
