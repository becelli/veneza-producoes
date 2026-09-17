import type { StructureResolver } from "sanity/structure";

const API_VERSION = "2025-01-01";

export const estruturaDesk: StructureResolver = async (S, context) => {
  const client = context.getClient({ apiVersion: API_VERSION });
  const idExistente = await client.fetch<string | null>(
    `*[_type == "configuracoesSite"][0]._id`,
  );
  const idConfiguracoes =
    idExistente?.replace(/^drafts\./, "") ?? "configuracoesSite";

  return S.list()
    .title("Conteúdo")
    .items([
      S.listItem()
        .title("Configurações")
        .id("configuracoesSite")
        .child(
          S.document()
            .schemaType("configuracoesSite")
            .documentId(idConfiguracoes)
            .title("Configurações"),
        ),
      S.divider(),
      S.listItem()
        .title("Agenda")
        .schemaType("eventoAgenda")
        .child(S.documentTypeList("eventoAgenda").title("Agenda")),
      S.listItem()
        .title("Portfólio")
        .schemaType("itemPortfolio")
        .child(S.documentTypeList("itemPortfolio").title("Portfólio")),
      S.listItem()
        .title("Oportunidades")
        .schemaType("oportunidade")
        .child(S.documentTypeList("oportunidade").title("Oportunidades")),
    ]);
};
