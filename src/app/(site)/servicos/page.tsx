import { getTranslations } from "next-intl/server";

import { Reveal, RevealItem, RevealStagger } from "~/components/motion/Reveal";
import { JsonLd } from "~/components/seo/JsonLd";
import { ChamadaParaAcao } from "~/components/secoes/ChamadaParaAcao";
import { GradeServicos } from "~/components/secoes/GradeServicos";
import { HeroInterno } from "~/components/secoes/HeroInterno";
import { Container } from "~/components/ui/Container";
import { servicos } from "~/content/servicos";
import { env } from "~/env";
import { criarMetadata } from "~/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("servicos");
  return criarMetadata({
    titulo: t("titulo"),
    descricao: t("subtitulo"),
    caminho: "/servicos",
  });
}

export default async function ServicosPage() {
  const t = await getTranslations();

  const servicesLd = servicos.map((servico) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: t(`servicos.${servico.mensagemKey}.titulo`),
    description: t(`servicos.${servico.mensagemKey}.resumo`),
    provider: {
      "@type": "Organization",
      name: "Veneza Produções",
    },
    areaServed: "BR",
    url: `${env.NEXT_PUBLIC_SITE_URL}${servico.href}`,
  }));

  return (
    <>
      <JsonLd data={servicesLd} />
      <HeroInterno
        titulo={t("servicos.titulo")}
        subtitulo={t("servicos.subtitulo")}
        crumbs={[
          { rotulo: t("nav.inicio"), href: "/" },
          { rotulo: t("servicos.titulo") },
        ]}
      />

      <GradeServicos comTitulo={false} />

      <section className="border-y border-linha bg-superficie/50 py-14">
        <Container>
          <Reveal>
            <h2 className="font-serif text-3xl text-tinta">
              {t("servicos.processoTitulo")}
            </h2>
          </Reveal>
          <RevealStagger className="mt-8 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((passo) => (
              <RevealItem key={passo}>
                <div className="rounded-2xl border border-linha bg-elevado p-6 shadow-suave transition hover:border-topazio/40 hover:brilho-topazio">
                  <span className="font-serif text-3xl text-topazio-claro">
                    {passo}
                  </span>
                  <h3 className="mt-3 font-serif text-xl text-tinta">
                    {t(`servicos.passo${passo}Titulo`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-tinta-suave">
                    {t(`servicos.passo${passo}Texto`)}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <ChamadaParaAcao
        titulo={t("home.ctaTitulo")}
        texto={t("home.ctaTexto")}
        primarioRotulo={t("comum.solicitarOrcamento")}
      />
    </>
  );
}
