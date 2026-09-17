import { getTranslations } from "next-intl/server";

import { CartaoEvento } from "~/components/agenda/CartaoEvento";
import { RevealItem, RevealStagger } from "~/components/motion/Reveal";
import type { EventoAgenda } from "~/types/conteudo";

type ListaEventosProps = {
  eventos: EventoAgenda[];
};

export async function ListaEventos({ eventos }: ListaEventosProps) {
  const t = await getTranslations("agenda");

  if (eventos.length === 0) {
    return (
      <p className="border-linha bg-elevado text-tinta-suave rounded-2xl border border-dashed p-8 text-center">
        {t("vazio")}
      </p>
    );
  }

  return (
    <RevealStagger className="space-y-4">
      {eventos.map((evento) => (
        <RevealItem key={evento._id}>
          <CartaoEvento evento={evento} />
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
