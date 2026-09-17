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
      description: "Nome exibido no site (ex.: Veneza Produções).",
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
        "Somente números, com código do país. Ex.: 5518991234567 para +55 18 99123-4567. Sem espaços, parênteses ou hífens. Não use o placeholder 5518999999999.",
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
      description:
        "Aparece no rodapé e na página de contato. Preencha ao menos a linha (ex.: Andradina, SP — Brasil).",
      fields: [
        defineField({
          name: "linha",
          title: "Linha",
          type: "string",
          description: "Texto curto do endereço público.",
        }),
        defineField({ name: "cidade", title: "Cidade", type: "string" }),
        defineField({ name: "uf", title: "UF", type: "string" }),
        defineField({
          name: "urlMapa",
          title: "URL do mapa",
          type: "url",
          description: "Link do Google Maps. Pode ficar em branco.",
        }),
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
