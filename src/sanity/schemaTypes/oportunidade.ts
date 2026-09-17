import { defineField, defineType } from "sanity";

export const oportunidadeType = defineType({
  name: "oportunidade",
  title: "Oportunidade / Audição",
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
      name: "area",
      title: "Área artística",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "descricao",
      title: "Descrição",
      type: "text",
      rows: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "cidade",
      title: "Cidade",
      type: "string",
    }),
    defineField({
      name: "uf",
      title: "UF",
      type: "string",
    }),
    defineField({
      name: "prazo",
      title: "Prazo",
      type: "date",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Aberta", value: "aberta" },
          { title: "Encerrada", value: "encerrada" },
        ],
      },
      initialValue: "aberta",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publicada",
      title: "Publicada",
      type: "boolean",
      description:
        "Só aparece no site se estiver marcada e você clicar em Publish (Publicar).",
      initialValue: false,
    }),
  ],
});
