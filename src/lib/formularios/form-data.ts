export function lerCampo(
  formData: FormData,
  nome: string,
  padrao = "",
): string {
  const valor = formData.get(nome);
  return typeof valor === "string" ? valor : padrao;
}
