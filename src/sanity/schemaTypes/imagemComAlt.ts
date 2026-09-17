import { defineField, defineType } from "sanity";

export const imagemComAltType = defineType({
  name: "imagemComAlt",
  title: "Imagem",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Texto alternativo (obrigatório)",
      type: "string",
      description:
        "Descreva a imagem para quem não consegue vê-la. Ex.: Orquestra no palco com iluminação dourada.",
      validation: (rule) =>
        rule.custom((valor, contexto) => {
          const parent = contexto.parent as { asset?: unknown } | undefined;
          if (parent?.asset && !valor) {
            return "Informe o texto alternativo quando houver imagem.";
          }
          return true;
        }),
    }),
    defineField({
      name: "legenda",
      title: "Legenda",
      type: "string",
    }),
    defineField({
      name: "credito",
      title: "Crédito",
      type: "string",
    }),
  ],
});
