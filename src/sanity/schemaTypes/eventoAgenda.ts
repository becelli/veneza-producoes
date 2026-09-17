import { defineField, defineType } from "sanity";

export const eventoAgendaType = defineType({
  name: "eventoAgenda",
  title: "Evento da Agenda",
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
      name: "inicio",
      title: "Início",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "fim",
      title: "Fim",
      type: "datetime",
      validation: (rule) =>
        rule.custom((fim, contexto) => {
          const inicio = (contexto.parent as { inicio?: string } | undefined)
            ?.inicio;
          if (fim && inicio && new Date(fim) < new Date(inicio)) {
            return "O fim deve ser posterior ao início.";
          }
          return true;
        }),
    }),
    defineField({
      name: "fusoHorario",
      title: "Fuso horário",
      type: "string",
      initialValue: "America/Sao_Paulo",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "local",
      title: "Local",
      type: "local",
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
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Agendado", value: "agendado" },
          { title: "Adiado", value: "adiado" },
          { title: "Cancelado", value: "cancelado" },
          { title: "Esgotado", value: "esgotado" },
        ],
      },
      initialValue: "agendado",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imagem",
      title: "Imagem",
      type: "imagemComAlt",
      description: "Cartaz ou foto do evento. Preencha o texto alternativo.",
    }),
    defineField({
      name: "urlIngressos",
      title: "URL de ingressos (opcional)",
      type: "url",
      description:
        "Deixe em branco quando o evento não tiver venda de ingressos.",
    }),
    defineField({
      name: "rotuloIngressos",
      title: "Rótulo do botão de ingressos",
      type: "string",
      initialValue: "Comprar ingressos",
      hidden: ({ parent }) =>
        !(parent as { urlIngressos?: string } | undefined)?.urlIngressos,
    }),
    defineField({
      name: "destaque",
      title: "Destacar na home",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "organizador",
      title: "Organizador",
      type: "string",
    }),
    defineField({
      name: "acessibilidade",
      title: "Informações de acessibilidade",
      type: "string",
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
      subtitle: "local.cidade",
      media: "imagem",
    },
  },
});
