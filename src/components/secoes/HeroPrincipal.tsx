import { getTranslations } from "next-intl/server";

import { HeroCena } from "~/components/motion/HeroCena";
import { Botao } from "~/components/ui/Botao";
import { Container } from "~/components/ui/Container";
import { MidiaPlaceholder } from "~/components/ui/MidiaPlaceholder";

export async function HeroPrincipal() {
  const t = await getTranslations("home");
  const comum = await getTranslations("comum");

  return (
    <section className="relative overflow-hidden border-b border-linha">
      <div
        aria-hidden
        className="bloom-topazio absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 opacity-50"
      />
      <Container className="relative z-10 py-14 sm:py-20">
        <HeroCena
          eyebrow={
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-topazio-claro">
              Andradina · São Paulo
            </p>
          }
          titulo={
            <h1 className="font-serif text-4xl leading-tight text-tinta sm:text-5xl lg:text-6xl">
              {t("heroTitulo")}
            </h1>
          }
          subtitulo={
            <p className="mt-5 max-w-xl text-base leading-relaxed text-tinta-suave sm:text-lg">
              {t("heroSubtitulo")}
            </p>
          }
          acoes={
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Botao href="/contato">{comum("solicitarOrcamento")}</Botao>
              <Botao href="/agenda" variante="secundario">
                {comum("verAgenda")}
              </Botao>
            </div>
          }
          midia={
            <MidiaPlaceholder
              proporcao="video"
              className="rounded-2xl shadow-suave"
              rotulo="Hero — fotografia institucional (placeholder)"
            />
          }
        />
      </Container>
    </section>
  );
}
