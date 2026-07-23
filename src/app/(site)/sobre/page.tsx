import { getTranslations } from "next-intl/server";

import { Reveal } from "~/components/motion/Reveal";
import { ChamadaParaAcao } from "~/components/secoes/ChamadaParaAcao";
import { HeroInterno } from "~/components/secoes/HeroInterno";
import { Container } from "~/components/ui/Container";
import { MidiaPlaceholder } from "~/components/ui/MidiaPlaceholder";
import { criarMetadata } from "~/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("sobre");
  return criarMetadata({
    titulo: t("titulo"),
    descricao: t("subtitulo"),
    caminho: "/sobre",
  });
}

export default async function SobrePage() {
  const t = await getTranslations();

  return (
    <>
      <HeroInterno
        titulo={t("sobre.titulo")}
        subtitulo={t("sobre.subtitulo")}
        crumbs={[
          { rotulo: t("nav.inicio"), href: "/" },
          { rotulo: t("sobre.titulo") },
        ]}
      />

      <Container className="space-y-14 py-12 sm:py-16">
        <Reveal className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl text-tinta">
              {t("sobre.historiaTitulo")}
            </h2>
            <p className="mt-4 leading-relaxed text-tinta-suave">
              {t("sobre.historiaTexto")}
            </p>
            <p className="mt-3 text-xs text-tinta-suave/80">
              {t("comum.conteudoProvisorio")}
            </p>
          </div>
          <MidiaPlaceholder
            className="rounded-2xl"
            rotulo="História — arquivo fotográfico (placeholder)"
          />
        </Reveal>

        <Reveal className="grid gap-6 md:grid-cols-2" delay={0.06}>
          <div className="rounded-2xl border border-linha bg-elevado p-6 shadow-suave transition hover:border-topazio/40">
            <h2 className="font-serif text-2xl text-tinta">
              {t("sobre.missaoTitulo")}
            </h2>
            <p className="mt-3 leading-relaxed text-tinta-suave">
              {t("sobre.missaoTexto")}
            </p>
          </div>
          <div className="rounded-2xl border border-linha bg-elevado p-6 shadow-suave transition hover:border-topazio/40">
            <h2 className="font-serif text-2xl text-tinta">
              {t("sobre.valoresTitulo")}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-tinta-suave">
              <li>{t("sobre.valor1")}</li>
              <li>{t("sobre.valor2")}</li>
              <li>{t("sobre.valor3")}</li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-serif text-3xl text-tinta">
            {t("sobre.posicionamentoTitulo")}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-tinta-suave">
            {t("sobre.posicionamentoTexto")}
          </p>
        </Reveal>
      </Container>

      <ChamadaParaAcao
        titulo={t("home.ctaTitulo")}
        texto={t("home.ctaTexto")}
        primarioRotulo={t("comum.solicitarOrcamento")}
      />
    </>
  );
}
