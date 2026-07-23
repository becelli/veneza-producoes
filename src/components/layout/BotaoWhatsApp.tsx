import { getTranslations } from "next-intl/server";

import { obterConfiguracoes } from "~/lib/conteudo";
import { construirUrlWhatsApp, whatsappEhPlaceholder } from "~/lib/whatsapp";

export async function BotaoWhatsApp() {
  const t = await getTranslations("comum");
  const config = await obterConfiguracoes();
  const placeholder = whatsappEhPlaceholder(config.whatsapp);

  return (
    <a
      href={construirUrlWhatsApp(
        config.whatsapp,
        "Olá! Vim pelo site da Veneza Produções.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-suave transition hover:brightness-105 focus-visible:outline-topazio"
      aria-label={t("falarNoWhatsApp")}
      title={placeholder ? t("whatsappPlaceholderAviso") : t("falarNoWhatsApp")}
    >
      <span aria-hidden className="text-lg">
        ✆
      </span>
      <span className="hidden sm:inline">{t("falarNoWhatsApp")}</span>
    </a>
  );
}
