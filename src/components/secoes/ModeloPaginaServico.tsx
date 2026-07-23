import { getTranslations } from "next-intl/server";

import { Reveal } from "~/components/motion/Reveal";
import { GaleriaRelacionada } from "~/components/portfolio/GaleriaRelacionada";
import { JsonLd } from "~/components/seo/JsonLd";
import { ChamadaParaAcao } from "~/components/secoes/ChamadaParaAcao";
import { HeroInterno } from "~/components/secoes/HeroInterno";
import { Container } from "~/components/ui/Container";
import { MidiaPlaceholder } from "~/components/ui/MidiaPlaceholder";
import type { Servico } from "~/content/servicos";
import { env } from "~/env";
import { obterPortfolioPorSegmento } from "~/lib/conteudo";

type ModeloPaginaServicoProps = {
  servico: Servico;
};

export async function ModeloPaginaServico({
  servico,
}: ModeloPaginaServicoProps) {
  const t = await getTranslations();
  const key = servico.mensagemKey;
  const itens = await obterPortfolioPorSegmento(servico.segmentoPortfolio);

  const aplicacoes = t.raw(`servicos.${key}.aplicacoes`) as string[];
  const diferenciais = t.raw(`servicos.${key}.diferenciais`) as string[];
  const faq = t.raw(`servicos.${key}.faq`) as {
    pergunta: string;
    resposta: string;
  }[];

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t(`servicos.${key}.titulo`),
    description: t(`servicos.${key}.descricao`),
    provider: {
      "@type": "Organization",
      name: "Veneza Produções",
    },
    areaServed: "BR",
    url: `${env.NEXT_PUBLIC_SITE_URL}${servico.href}`,
  };

  return (
    <>
      <JsonLd data={serviceLd} />
      <HeroInterno
        titulo={t(`servicos.${key}.titulo`)}
        subtitulo={t(`servicos.${key}.resumo`)}
        crumbs={[
          { rotulo: t("nav.inicio"), href: "/" },
          { rotulo: t("servicos.titulo"), href: "/servicos" },
          { rotulo: t(`servicos.${key}.titulo`) },
        ]}
      />

      <Container className="space-y-12 py-12 sm:py-16">
        <Reveal className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <p className="leading-relaxed text-tinta-suave">
              {t(`servicos.${key}.descricao`)}
            </p>
            <p className="mt-3 text-xs text-tinta-suave/80">
              {t("comum.conteudoProvisorio")}
            </p>
          </div>
          <MidiaPlaceholder
            className="rounded-2xl"
            rotulo={`${t(`servicos.${key}.titulo`)} — mídia (placeholder)`}
          />
        </Reveal>

        <Reveal className="grid gap-6 md:grid-cols-2" delay={0.06}>
          <div className="rounded-2xl border border-linha bg-elevado p-6 shadow-suave transition hover:border-topazio/40">
            <h2 className="font-serif text-2xl text-tinta">
              Aplicações
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-tinta-suave">
              {aplicacoes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-linha bg-elevado p-6 shadow-suave transition hover:border-topazio/40">
            <h2 className="font-serif text-2xl text-tinta">
              Diferenciais
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-tinta-suave">
              {diferenciais.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-serif text-3xl text-tinta">
            Perguntas frequentes
          </h2>
          <dl className="mt-6 space-y-4">
            {faq.map((item) => (
              <div
                key={item.pergunta}
                className="rounded-2xl border border-linha bg-elevado p-5 transition hover:border-topazio/30"
              >
                <dt className="font-semibold text-tinta">
                  {item.pergunta}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-tinta-suave">
                  {item.resposta}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <GaleriaRelacionada itens={itens} />
      </Container>

      <ChamadaParaAcao
        titulo={t("home.ctaTitulo")}
        texto={t("home.ctaTexto")}
        primarioRotulo={t("comum.solicitarOrcamento")}
      />
    </>
  );
}
