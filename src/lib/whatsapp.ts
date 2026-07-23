import { WHATSAPP_PLACEHOLDER } from "~/content/site";

export function construirUrlWhatsApp(
  numero: string,
  mensagem?: string,
): string {
  const limpo = numero.replace(/\D/g, "");
  const base = `https://wa.me/${limpo}`;
  if (!mensagem) return base;
  return `${base}?text=${encodeURIComponent(mensagem)}`;
}

export function whatsappEhPlaceholder(numero: string): boolean {
  return numero.replace(/\D/g, "") === WHATSAPP_PLACEHOLDER;
}
