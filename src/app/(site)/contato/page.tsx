import { getTranslations } from "next-intl/server";

import { FormularioContato } from "~/components/formularios/FormularioContato";
import { HeroInterno } from "~/components/secoes/HeroInterno";
import { Botao } from "~/components/ui/Botao";
import { Container } from "~/components/ui/Container";
import { obterConfiguracoes } from "~/lib/conteudo";
import { criarMetadata } from "~/lib/seo";
import { construirUrlWhatsApp, whatsappEhPlaceholder } from "~/lib/whatsapp";

export async function generateMetadata() {
  const t = await getTranslations("contato");
  return criarMetadata({
    titulo: t("titulo"),
    descricao: t("subtitulo"),
    caminho: "/contato",
  });
}

export default async function ContatoPage() {
  const t = await getTranslations();
  const config = await obterConfiguracoes();
  const placeholder = whatsappEhPlaceholder(config.whatsapp);

  return (
    <>
      <HeroInterno
        titulo={t("contato.titulo")}
        subtitulo={t("contato.subtitulo")}
        crumbs={[
          { rotulo: t("nav.inicio"), href: "/" },
          { rotulo: t("contato.titulo") },
        ]}
      />

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 font-serif text-3xl text-tinta">
            {t("contato.formTitulo")}
          </h2>
          <FormularioContato />
        </section>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-linha bg-elevado p-6 shadow-suave">
            <h2 className="font-serif text-2xl text-tinta">
              {t("contato.canaisTitulo")}
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-tinta">
                  {t("contato.email")}
                </dt>
                <dd>
                  <a
                    href={`mailto:${config.email}`}
                    className="text-tinta-suave hover:text-tinta"
                  >
                    {config.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-tinta">
                  {t("contato.whatsapp")}
                </dt>
                <dd className="mt-2">
                  <Botao
                    href={construirUrlWhatsApp(
                      config.whatsapp,
                      "Olá! Vim pelo formulário de contato do site.",
                    )}
                    external
                    variante="secundario"
                  >
                    {t("comum.falarNoWhatsApp")}
                  </Botao>
                  {placeholder ? (
                    <p className="mt-2 text-xs text-tinta-suave">
                      {t("comum.whatsappPlaceholderAviso")}
                    </p>
                  ) : null}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-tinta">
                  {t("contato.endereco")}
                </dt>
                <dd className="text-tinta-suave">
                  {config.endereco?.linha || t("contato.mapaTexto")}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-linha bg-elevado p-6 shadow-suave">
            <h2 className="font-serif text-2xl text-tinta">
              {t("contato.mapaTitulo")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-tinta-suave">
              {t("contato.mapaTexto")}
            </p>
            {config.endereco.urlMapa ? (
              <div className="mt-4">
                <Botao
                  href={config.endereco.urlMapa}
                  external
                  variante="secundario"
                >
                  {t("contato.abrirMapa")}
                </Botao>
              </div>
            ) : null}
          </div>
        </aside>
      </Container>
    </>
  );
}
