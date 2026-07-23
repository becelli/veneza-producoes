import { getTranslations } from "next-intl/server";

import { JsonLdEventos } from "~/components/agenda/JsonLdEventos";
import { ListaEventos } from "~/components/agenda/ListaEventos";
import { HeroInterno } from "~/components/secoes/HeroInterno";
import { Container } from "~/components/ui/Container";
import { obterAgendaFutura } from "~/lib/conteudo";
import { criarMetadata } from "~/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("agenda");
  return criarMetadata({
    titulo: t("titulo"),
    descricao: t("subtitulo"),
    caminho: "/agenda",
  });
}

export default async function AgendaPage() {
  const t = await getTranslations();
  const eventos = await obterAgendaFutura();

  return (
    <>
      <HeroInterno
        titulo={t("agenda.titulo")}
        subtitulo={t("agenda.subtitulo")}
        crumbs={[
          { rotulo: t("nav.inicio"), href: "/" },
          { rotulo: t("agenda.titulo") },
        ]}
      />
      <Container className="py-12 sm:py-16">
        <JsonLdEventos eventos={eventos} />
        <ListaEventos eventos={eventos} />
      </Container>
    </>
  );
}
