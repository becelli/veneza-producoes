import { getTranslations } from "next-intl/server";

import { CartaoEvento } from "~/components/agenda/CartaoEvento";
import { Reveal } from "~/components/motion/Reveal";
import { Botao } from "~/components/ui/Botao";
import { Container } from "~/components/ui/Container";
import { TituloSecao } from "~/components/ui/TituloSecao";
import type { EventoAgenda } from "~/types/conteudo";

type EventoEmDestaqueProps = {
  evento: EventoAgenda | null;
};

export async function EventoEmDestaque({ evento }: EventoEmDestaqueProps) {
  const t = await getTranslations();

  return (
    <section className="border-y border-linha bg-superficie/50 py-14 sm:py-16">
      <Container>
        <Reveal>
          <TituloSecao
            titulo={t("home.eventoTitulo")}
            acao={
              <Botao href="/agenda" variante="secundario">
                {t("comum.verAgenda")}
              </Botao>
            }
            className="sm:flex-row sm:items-end sm:justify-between"
          />
        </Reveal>
        <Reveal delay={0.08}>
          {evento ? (
            <CartaoEvento evento={evento} />
          ) : (
            <p className="rounded-2xl border border-dashed border-linha bg-elevado p-8 text-tinta-suave">
              {t("home.eventoVazio")}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
