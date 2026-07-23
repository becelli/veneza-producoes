import type { SegmentoPortfolio } from "~/content/servicos";

export type StatusEvento = "agendado" | "adiado" | "cancelado" | "esgotado";

export type LocalEvento = {
  nome: string;
  cidade: string;
  uf: string;
  endereco?: string;
  urlMapa?: string;
};

export type ImagemConteudo = {
  url?: string;
  alt: string;
  legenda?: string;
  credito?: string;
  lqip?: string;
  width?: number;
  height?: number;
};

export type MidiaPortfolio = {
  _key: string;
  tipo: "imagem" | "video";
  alt: string;
  placeholderPermitido: boolean;
  imagem?: ImagemConteudo;
  urlExterna?: string;
  provedor?: "youtube" | "vimeo" | "arquivo";
  capa?: ImagemConteudo;
  duracao?: string;
  legenda?: string;
};

export type EventoAgenda = {
  _id: string;
  titulo: string;
  slug: string;
  inicio: string;
  fim?: string;
  fusoHorario: string;
  local: LocalEvento;
  resumo: string;
  descricao?: unknown;
  status: StatusEvento;
  imagem?: ImagemConteudo;
  urlIngressos?: string;
  rotuloIngressos?: string;
  destaque?: boolean;
  organizador?: string;
  acessibilidade?: string;
};

export type ItemPortfolio = {
  _id: string;
  titulo: string;
  slug: string;
  segmento: SegmentoPortfolio;
  resumo: string;
  midias: MidiaPortfolio[];
  dataRealizacao?: string;
  clienteOuEvento?: string;
  local?: LocalEvento;
  destaque?: boolean;
  ordem?: number;
  servicosRelacionados?: string[];
};

export type Oportunidade = {
  _id: string;
  titulo: string;
  slug: string;
  area: string;
  descricao: string;
  cidade?: string;
  uf?: string;
  prazo?: string;
  status: "aberta" | "encerrada";
};

export type ConfiguracoesSite = {
  nome: string;
  nomeLegal?: string;
  email: string;
  whatsapp: string;
  endereco: {
    linha: string;
    cidade: string;
    uf: string;
    urlMapa?: string;
  };
  redesSociais: { rotulo: string; url: string }[];
};
