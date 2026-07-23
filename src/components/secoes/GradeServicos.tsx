import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { Reveal, RevealItem, RevealStagger } from "~/components/motion/Reveal";
import { Container } from "~/components/ui/Container";
import { TituloSecao } from "~/components/ui/TituloSecao";
import { servicos } from "~/content/servicos";

type GradeServicosProps = {
  comTitulo?: boolean;
  className?: string;
};

export async function GradeServicos({
  comTitulo = true,
}: GradeServicosProps) {
  const t = await getTranslations();

  return (
    <section className="py-14 sm:py-16">
      <Container>
        {comTitulo ? (
          <Reveal>
            <TituloSecao
              titulo={t("home.servicosTitulo")}
              subtitulo={t("home.servicosSubtitulo")}
            />
          </Reveal>
        ) : null}
        <RevealStagger className="grid gap-4 sm:grid-cols-2">
          {servicos.map((servico) => (
            <RevealItem key={servico.slug}>
              <Link
                href={servico.href}
                className="group flex h-full flex-col rounded-2xl border border-linha bg-elevado p-6 shadow-suave transition duration-300 hover:-translate-y-0.5 hover:border-topazio/60 hover:brilho-topazio motion-reduce:hover:translate-y-0"
              >
                <h3 className="font-serif text-2xl text-tinta">
                  {t(`servicos.${servico.mensagemKey}.titulo`)}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-tinta-suave">
                  {t(`servicos.${servico.mensagemKey}.resumo`)}
                </p>
                <span className="mt-5 text-sm font-semibold text-topazio-claro transition group-hover:tracking-wide">
                  {t("comum.saibaMais")} →
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
