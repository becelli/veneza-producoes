"use client";

import { useTranslations } from "next-intl";

import { DataEvento } from "~/components/agenda/DataEvento";
import { Botao } from "~/components/ui/Botao";
import { MidiaPlaceholder } from "~/components/ui/MidiaPlaceholder";
import { formatarDataHoraEvento } from "~/lib/datas";
import type { EventoAgenda } from "~/types/conteudo";

type CartaoEventoProps = {
  evento: EventoAgenda;
};

export function CartaoEvento({ evento }: CartaoEventoProps) {
  const t = useTranslations("agenda");

  return (
    <article className="grid gap-4 rounded-2xl border border-linha bg-elevado p-4 shadow-suave transition duration-300 hover:border-topazio/40 hover:brilho-topazio sm:grid-cols-[auto_1fr] sm:p-6">
      <DataEvento iso={evento.inicio} fusoHorario={evento.fusoHorario} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-serif text-2xl text-tinta">{evento.titulo}</h3>
          <span className="rounded-full border border-topazio/30 bg-fundo/40 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-topazio-claro">
            {t(`status.${evento.status}`)}
          </span>
        </div>
        <p className="mt-2 text-sm text-tinta-suave">
          {formatarDataHoraEvento(evento.inicio, evento.fusoHorario)} ·{" "}
          {evento.local.nome}, {evento.local.cidade}/{evento.local.uf}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-tinta">{evento.resumo}</p>
        {evento.imagem?.url ? null : (
          <div className="mt-4 max-w-md">
            <MidiaPlaceholder
              proporcao="video"
              className="rounded-xl"
              rotulo={evento.imagem?.alt}
            />
          </div>
        )}
        {evento.urlIngressos ? (
          <div className="mt-4">
            <Botao href={evento.urlIngressos} external variante="secundario">
              {evento.rotuloIngressos ?? t("comprarIngressos")}
            </Botao>
          </div>
        ) : null}
      </div>
    </article>
  );
}
