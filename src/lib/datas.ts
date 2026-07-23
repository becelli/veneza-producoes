const FUSO_PADRAO = "America/Sao_Paulo";

export function formatarDataEvento(
  iso: string,
  fusoHorario: string = FUSO_PADRAO,
): string {
  const data = new Date(iso);
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: fusoHorario,
  }).format(data);
}

export function formatarDataHoraEvento(
  iso: string,
  fusoHorario: string = FUSO_PADRAO,
): string {
  const data = new Date(iso);
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: fusoHorario,
  }).format(data);
}

export function formatarDataCurta(
  iso: string,
  fusoHorario: string = FUSO_PADRAO,
): { dia: string; mes: string; ano: string } {
  const data = new Date(iso);
  const dia = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    timeZone: fusoHorario,
  }).format(data);
  const mes = new Intl.DateTimeFormat("pt-BR", {
    month: "short",
    timeZone: fusoHorario,
  })
    .format(data)
    .replace(".", "");
  const ano = new Intl.DateTimeFormat("pt-BR", {
    year: "numeric",
    timeZone: fusoHorario,
  }).format(data);
  return { dia, mes, ano };
}
