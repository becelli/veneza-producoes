import { formatarDataCurta } from "~/lib/datas";

type DataEventoProps = {
  iso: string;
  fusoHorario: string;
};

export function DataEvento({ iso, fusoHorario }: DataEventoProps) {
  const { dia, mes, ano } = formatarDataCurta(iso, fusoHorario);

  return (
    <time
      dateTime={iso}
      className="flex min-w-16 flex-col items-center justify-center rounded-xl border border-topazio/35 bg-fundo px-3 py-3 text-center text-tinta"
    >
      <span className="font-serif text-2xl leading-none text-topazio-claro">
        {dia}
      </span>
      <span className="mt-1 text-xs uppercase tracking-wider text-tinta-suave">
        {mes}
      </span>
      <span className="text-[0.65rem] text-tinta/70">{ano}</span>
    </time>
  );
}
