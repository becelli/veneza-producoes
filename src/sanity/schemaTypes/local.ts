import { defineField, defineType } from "sanity";

export const localType = defineType({
  name: "local",
  title: "Local",
  type: "object",
  fields: [
    defineField({
      name: "nome",
      title: "Nome do local",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "cidade",
      title: "Cidade",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "uf",
      title: "UF",
      type: "string",
      initialValue: "SP",
      validation: (rule) => rule.required().length(2),
    }),
    defineField({
      name: "endereco",
      title: "Endereço",
      type: "string",
    }),
    defineField({
      name: "urlMapa",
      title: "URL do mapa",
      type: "url",
    }),
  ],
});
