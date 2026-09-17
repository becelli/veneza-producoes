import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { DataEvento } from "~/components/agenda/DataEvento";
import { Botao } from "~/components/ui/Botao";
import { MidiaPlaceholder } from "~/components/ui/MidiaPlaceholder";
import { formatarDataHoraEvento } from "~/lib/datas";
import type { EventoAgenda } from "~/types/conteudo";

type CartaoEventoProps = {
  evento: EventoAgenda;
};

export async function CartaoEvento({ evento }: CartaoEventoProps) {
  const t = await getTranslations("agenda");
  const imagem = evento.imagem;

  return (
    <article className="border-linha bg-elevado shadow-suave hover:border-topazio/40 hover:brilho-topazio grid gap-4 rounded-2xl border p-4 transition duration-300 sm:grid-cols-[auto_1fr] sm:p-6">
      <DataEvento iso={evento.inicio} fusoHorario={evento.fusoHorario} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-tinta font-serif text-2xl">{evento.titulo}</h3>
          <span className="border-topazio/30 bg-fundo/40 text-topazio-claro rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide uppercase">
            {t(`status.${evento.status}`)}
          </span>
        </div>
        <p className="text-tinta-suave mt-2 text-sm">
          {formatarDataHoraEvento(evento.inicio, evento.fusoHorario)} ·{" "}
          {evento.local.nome}, {evento.local.cidade}/{evento.local.uf}
        </p>
        <p className="text-tinta mt-3 text-sm leading-relaxed">
          {evento.resumo}
        </p>
        <div className="mt-4 max-w-md">
          {imagem?.url ? (
            <Image
              src={imagem.url}
              alt={imagem.alt}
              width={imagem.width ?? 1280}
              height={imagem.height ?? 720}
              className="aspect-video w-full rounded-xl object-cover"
              placeholder={imagem.lqip ? "blur" : "empty"}
              blurDataURL={imagem.lqip}
            />
          ) : (
            <MidiaPlaceholder
              proporcao="video"
              className="rounded-xl"
              rotulo={imagem?.alt}
            />
          )}
        </div>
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
