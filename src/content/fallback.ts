import type {
  ConfiguracoesSite,
  EventoAgenda,
  ItemPortfolio,
  Oportunidade,
} from "~/types/conteudo";
import { siteFallback } from "~/content/site";

export const configuracoesFallback: ConfiguracoesSite = {
  nome: siteFallback.nome,
  nomeLegal: siteFallback.nomeLegal,
  email: siteFallback.email,
  whatsapp: siteFallback.whatsapp,
  endereco: siteFallback.endereco,
  redesSociais: siteFallback.redesSociais,
};

/** Conteúdo de demonstração para desenvolvimento sem Sanity configurado. */
export const eventosFallback: EventoAgenda[] = [
  {
    _id: "evento-demo-1",
    titulo: "Concerto de Câmara — Noite Clássica",
    slug: "concerto-camara-noite-classica",
    inicio: new Date(Date.now() + 1000 * 60 * 60 * 24 * 21).toISOString(),
    fusoHorario: "America/Sao_Paulo",
    local: {
      nome: "Teatro Municipal",
      cidade: "Andradina",
      uf: "SP",
    },
    resumo:
      "Apresentação de música de câmara com repertório clássico. Evento demonstrativo — substituir por dados reais.",
    status: "agendado",
    destaque: true,
    urlIngressos: undefined,
  },
  {
    _id: "evento-demo-2",
    titulo: "Celebração com Música Sacra",
    slug: "celebracao-musica-sacra",
    inicio: new Date(Date.now() + 1000 * 60 * 60 * 24 * 45).toISOString(),
    fusoHorario: "America/Sao_Paulo",
    local: {
      nome: "Igreja Matriz",
      cidade: "Andradina",
      uf: "SP",
    },
    resumo:
      "Programação litúrgica com repertório sacra. Evento demonstrativo — substituir por dados reais.",
    status: "agendado",
  },
];

export const portfolioFallback: ItemPortfolio[] = [
  {
    _id: "portfolio-demo-1",
    titulo: "Concerto de cordas",
    slug: "concerto-de-cordas",
    segmento: "musica",
    resumo: "Registro ilustrativo de apresentação musical clássica.",
    destaque: true,
    ordem: 1,
    midias: [
      {
        _key: "m1",
        tipo: "imagem",
        alt: "Placeholder de apresentação musical clássica",
        placeholderPermitido: true,
      },
    ],
    servicosRelacionados: ["casamentos", "eventos-culturais"],
  },
  {
    _id: "portfolio-demo-2",
    titulo: "Ordenação sacerdotal",
    slug: "ordenacao-sacerdotal",
    segmento: "musica-sacra",
    resumo: "Registro ilustrativo de celebração com música litúrgica.",
    destaque: true,
    ordem: 2,
    midias: [
      {
        _key: "m2",
        tipo: "imagem",
        alt: "Placeholder de celebração com música sacra",
        placeholderPermitido: true,
      },
    ],
    servicosRelacionados: ["musica-sacra"],
  },
  {
    _id: "portfolio-demo-3",
    titulo: "Espetáculo teatral",
    slug: "espetaculo-teatral",
    segmento: "teatro",
    resumo: "Registro ilustrativo de produção cênica.",
    destaque: true,
    ordem: 3,
    midias: [
      {
        _key: "m3",
        tipo: "imagem",
        alt: "Placeholder de espetáculo teatral",
        placeholderPermitido: true,
      },
    ],
    servicosRelacionados: ["teatro"],
  },
  {
    _id: "portfolio-demo-4",
    titulo: "Apresentação cultural municipal",
    slug: "apresentacao-cultural-municipal",
    segmento: "eventos",
    resumo: "Registro ilustrativo de evento cultural público.",
    midias: [
      {
        _key: "m4",
        tipo: "video",
        alt: "Placeholder de vídeo de evento cultural",
        placeholderPermitido: true,
        provedor: "youtube",
      },
    ],
    servicosRelacionados: ["eventos-culturais"],
  },
];

export const oportunidadesFallback: Oportunidade[] = [
  {
    _id: "oportunidade-demo-1",
    titulo: "Audição para músicos de câmara",
    slug: "audicao-musicos-camara",
    area: "Música",
    descricao:
      "Seleção demonstrativa para instrumentistas. Substituir por oportunidade real no Sanity.",
    cidade: "Andradina",
    uf: "SP",
    status: "aberta",
  },
];
