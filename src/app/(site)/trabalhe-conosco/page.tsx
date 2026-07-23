import { getTranslations } from "next-intl/server";

import { FormularioTalentos } from "~/components/formularios/FormularioTalentos";
import { HeroInterno } from "~/components/secoes/HeroInterno";
import { Container } from "~/components/ui/Container";
import { formatarDataCurta } from "~/lib/datas";
import { obterOportunidades } from "~/lib/conteudo";
import { criarMetadata } from "~/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("trabalheConosco");
  return criarMetadata({
    titulo: t("titulo"),
    descricao: t("subtitulo"),
    caminho: "/trabalhe-conosco",
  });
}

export default async function TrabalheConoscoPage() {
  const t = await getTranslations();
  const oportunidades = await obterOportunidades();

  return (
    <>
      <HeroInterno
        titulo={t("trabalheConosco.titulo")}
        subtitulo={t("trabalheConosco.subtitulo")}
        crumbs={[
          { rotulo: t("nav.inicio"), href: "/" },
          { rotulo: t("trabalheConosco.titulo") },
        ]}
      />

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2">
        <section>
          <h2 className="font-serif text-3xl text-tinta">
            {t("trabalheConosco.oportunidadesTitulo")}
          </h2>
          {oportunidades.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-linha bg-elevado p-6 text-tinta-suave">
              {t("trabalheConosco.oportunidadesVazio")}
            </p>
          ) : (
            <ul className="mt-6 space-y-4">
              {oportunidades.map((item) => (
                <li
                  key={item._id}
                  className="rounded-2xl border border-linha bg-elevado p-5 shadow-suave"
                >
                  <h3 className="font-serif text-xl text-tinta">
                    {item.titulo}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-topazio-claro">
                    {item.area}
                    {item.cidade ? ` · ${item.cidade}/${item.uf ?? "SP"}` : ""}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-tinta-suave">
                    {item.descricao}
                  </p>
                  {item.prazo ? (
                    <p className="mt-3 text-xs text-tinta-suave">
                      Prazo:{" "}
                      {formatarDataCurta(item.prazo).dia}/
                      {formatarDataCurta(item.prazo).mes}/
                      {formatarDataCurta(item.prazo).ano}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="font-serif text-3xl text-tinta">
            {t("trabalheConosco.formTitulo")}
          </h2>
          <p className="mt-3 mb-6 text-sm leading-relaxed text-tinta-suave">
            {t("trabalheConosco.formTexto")}
          </p>
          <FormularioTalentos />
        </section>
      </Container>
    </>
  );
}
