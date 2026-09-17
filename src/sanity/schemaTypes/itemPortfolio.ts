import { defineArrayMember, defineField, defineType } from "sanity";

export const itemPortfolioType = defineType({
  name: "itemPortfolio",
  title: "Item do Portfólio",
  type: "document",
  fields: [
    defineField({
      name: "titulo",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description:
        "Clique em Generate (Gerar) para criar a partir do título. Não precisa editar.",
      options: { source: "titulo", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "segmento",
      title: "Segmento",
      type: "string",
      options: {
        list: [
          { title: "Música", value: "musica" },
          { title: "Teatro", value: "teatro" },
          { title: "Eventos", value: "eventos" },
          { title: "Música Sacra", value: "musica-sacra" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "resumo",
      title: "Resumo",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: "descricao",
      title: "Descrição",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "dataRealizacao",
      title: "Data de realização",
      type: "date",
    }),
    defineField({
      name: "clienteOuEvento",
      title: "Cliente ou evento",
      type: "string",
    }),
    defineField({
      name: "local",
      title: "Local",
      type: "local",
    }),
    defineField({
      name: "midias",
      title: "Mídias",
      type: "array",
      description:
        "Envie ao menos uma foto ou vídeo. A primeira mídia é a que aparece na grade.",
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          name: "midiaPortfolio",
          title: "Mídia",
          fields: [
            defineField({
              name: "tipo",
              title: "Tipo",
              type: "string",
              options: {
                list: [
                  { title: "Imagem", value: "imagem" },
                  { title: "Vídeo", value: "video" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "alt",
              title: "Texto alternativo",
              type: "string",
              description:
                "Descreva a imagem para quem não consegue vê-la. Ex.: Violoncelista no palco do Teatro Municipal.",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "placeholderPermitido",
              title: "Permitir placeholder até mídia final",
              type: "boolean",
              initialValue: true,
            }),
            defineField({
              name: "asset",
              title: "Arquivo de imagem",
              type: "image",
              options: { hotspot: true },
              hidden: ({ parent }) =>
                (parent as { tipo?: string } | undefined)?.tipo !== "imagem",
            }),
            defineField({
              name: "urlExterna",
              title: "URL do vídeo",
              type: "url",
              hidden: ({ parent }) =>
                (parent as { tipo?: string } | undefined)?.tipo !== "video",
            }),
            defineField({
              name: "provedor",
              title: "Provedor",
              type: "string",
              options: {
                list: [
                  { title: "YouTube", value: "youtube" },
                  { title: "Vimeo", value: "vimeo" },
                  { title: "Arquivo", value: "arquivo" },
                ],
              },
              hidden: ({ parent }) =>
                (parent as { tipo?: string } | undefined)?.tipo !== "video",
            }),
            defineField({
              name: "capa",
              title: "Capa do vídeo",
              type: "imagemComAlt",
              hidden: ({ parent }) =>
                (parent as { tipo?: string } | undefined)?.tipo !== "video",
            }),
            defineField({
              name: "duracao",
              title: "Duração",
              type: "string",
              hidden: ({ parent }) =>
                (parent as { tipo?: string } | undefined)?.tipo !== "video",
            }),
            defineField({
              name: "legenda",
              title: "Legenda",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "alt", subtitle: "tipo" },
          },
        }),
      ],
    }),
    defineField({
      name: "destaque",
      title: "Destacar na home",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "ordem",
      title: "Ordem",
      type: "number",
    }),
    defineField({
      name: "servicosRelacionados",
      title: "Serviços relacionados",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Casamentos", value: "casamentos" },
          { title: "Música Sacra", value: "musica-sacra" },
          { title: "Eventos Culturais", value: "eventos-culturais" },
          { title: "Teatro", value: "teatro" },
        ],
      },
    }),
    defineField({
      name: "publicado",
      title: "Publicado",
      type: "boolean",
      description:
        "Só aparece no site se estiver marcado e você clicar em Publish (Publicar).",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "titulo",
      subtitle: "segmento",
    },
  },
});
