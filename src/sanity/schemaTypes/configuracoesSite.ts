import { defineField, defineType } from "sanity";

export const configuracoesSiteType = defineType({
  name: "configuracoesSite",
  title: "Configurações do Site",
  type: "document",
  fields: [
    defineField({
      name: "nome",
      title: "Nome",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "nomeLegal",
      title: "Nome legal",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "E-mail público",
      type: "string",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp (apenas dígitos, com DDI)",
      type: "string",
      description:
        "Não use o número placeholder 5518999999999 em produção.",
      validation: (rule) =>
        rule.required().custom((valor) => {
          if (valor === "5518999999999") {
            return "Substitua o número placeholder pelo WhatsApp real antes do lançamento.";
          }
          return true;
        }),
    }),
    defineField({
      name: "endereco",
      title: "Endereço",
      type: "object",
      fields: [
        defineField({ name: "linha", title: "Linha", type: "string" }),
        defineField({ name: "cidade", title: "Cidade", type: "string" }),
        defineField({ name: "uf", title: "UF", type: "string" }),
        defineField({ name: "urlMapa", title: "URL do mapa", type: "url" }),
      ],
    }),
    defineField({
      name: "redesSociais",
      title: "Redes sociais",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "rotulo", title: "Rótulo", type: "string" }),
            defineField({ name: "url", title: "URL", type: "url" }),
          ],
        },
      ],
    }),
  ],
});
