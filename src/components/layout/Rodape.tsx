import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { Logo } from "~/components/layout/Logo";
import { Container } from "~/components/ui/Container";
import { linksNavegacao } from "~/i18n/navegacao";
import { obterConfiguracoes } from "~/lib/conteudo";
import { construirUrlWhatsApp, whatsappEhPlaceholder } from "~/lib/whatsapp";

export async function Rodape() {
  const t = await getTranslations();
  const config = await obterConfiguracoes();
  const ano = new Date().getFullYear();
  const placeholder = whatsappEhPlaceholder(config.whatsapp);

  return (
    <footer className="mt-auto border-t border-linha bg-superficie text-tinta">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-4">
          <Logo variante="escuro" />
          <p className="max-w-sm text-sm leading-relaxed text-tinta-suave">
            {t("rodape.descricao")}
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-serif text-xl text-topazio-claro">
            {t("rodape.navegacao")}
          </h2>
          <ul className="space-y-2 text-sm">
            {linksNavegacao.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-tinta-suave transition hover:text-topazio-claro"
                >
                  {t(`nav.${link.rotuloKey}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/politica-de-privacidade"
                className="inline-flex min-h-11 items-center text-tinta-suave transition hover:text-topazio-claro"
              >
                {t("rodape.privacidade")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-serif text-xl text-topazio-claro">
            {t("rodape.contato")}
          </h2>
          <ul className="space-y-3 text-sm text-tinta-suave">
            <li>
              <a
                href={`mailto:${config.email}`}
                className="inline-flex min-h-11 items-center transition hover:text-topazio-claro"
              >
                {config.email}
              </a>
            </li>
            <li>
              <a
                href={construirUrlWhatsApp(
                  config.whatsapp,
                  "Olá! Vim pelo site da Veneza Produções.",
                )}
                className="inline-flex min-h-11 items-center transition hover:text-topazio-claro"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              {placeholder ? (
                <p className="mt-1 text-xs text-tinta-suave">
                  {t("comum.whatsappPlaceholderAviso")}
                </p>
              ) : null}
            </li>
            <li>{config.endereco?.linha || t("rodape.endereco")}</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-linha">
        <Container className="flex flex-col gap-2 py-4 text-xs text-tinta-suave sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ano} {config.nomeLegal ?? config.nome}. {t("rodape.direitos")}
          </p>
          <p className="text-tinta-suave/70">{t("comum.conteudoProvisorio")}</p>
        </Container>
      </div>
    </footer>
  );
}
