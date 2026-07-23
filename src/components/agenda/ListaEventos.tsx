"use client";

import { useTranslations } from "next-intl";

import { CartaoEvento } from "~/components/agenda/CartaoEvento";
import { RevealItem, RevealStagger } from "~/components/motion/Reveal";
import type { EventoAgenda } from "~/types/conteudo";

type ListaEventosProps = {
  eventos: EventoAgenda[];
};

export function ListaEventos({ eventos }: ListaEventosProps) {
  const t = useTranslations("agenda");

  if (eventos.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-linha bg-elevado p-8 text-center text-tinta-suave">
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
