export const linksNavegacao = [
  { href: "/", rotuloKey: "inicio" },
  { href: "/sobre", rotuloKey: "sobre" },
  { href: "/servicos", rotuloKey: "servicos" },
  { href: "/portfolio", rotuloKey: "portfolio" },
  { href: "/agenda", rotuloKey: "agenda" },
  { href: "/trabalhe-conosco", rotuloKey: "trabalheConosco" },
  { href: "/contato", rotuloKey: "contato" },
] as const;

export type RotuloNavegacao = (typeof linksNavegacao)[number]["rotuloKey"];
