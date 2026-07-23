export type SlugServico =
  | "casamentos"
  | "musica-sacra"
  | "eventos-culturais"
  | "teatro";

export type SegmentoPortfolio =
  | "musica"
  | "teatro"
  | "eventos"
  | "musica-sacra";

export type Servico = {
  slug: SlugServico;
  mensagemKey: "casamentos" | "musicaSacra" | "eventosCulturais" | "teatro";
  segmentoPortfolio: SegmentoPortfolio;
  href: `/servicos/${SlugServico}`;
};

export const servicos: Servico[] = [
  {
    slug: "casamentos",
    mensagemKey: "casamentos",
    segmentoPortfolio: "musica",
    href: "/servicos/casamentos",
  },
  {
    slug: "musica-sacra",
    mensagemKey: "musicaSacra",
    segmentoPortfolio: "musica-sacra",
    href: "/servicos/musica-sacra",
  },
  {
    slug: "eventos-culturais",
    mensagemKey: "eventosCulturais",
    segmentoPortfolio: "eventos",
    href: "/servicos/eventos-culturais",
  },
  {
    slug: "teatro",
    mensagemKey: "teatro",
    segmentoPortfolio: "teatro",
    href: "/servicos/teatro",
  },
];

export function obterServico(slug: SlugServico) {
  const servico = servicos.find((item) => item.slug === slug);
  if (!servico) {
    throw new Error(`Serviço não encontrado: ${slug}`);
  }
  return servico;
}
