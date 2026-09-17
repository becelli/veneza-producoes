import {
  configuracoesFallback,
  eventosFallback,
  oportunidadesFallback,
  portfolioFallback,
} from "~/content/fallback";
import { sanityClient } from "~/lib/sanity/client";
import {
  consultaAgendaFutura,
  consultaConfiguracoes,
  consultaEventoDestaque,
  consultaOportunidades,
  consultaPortfolio,
  consultaPortfolioPorSegmento,
} from "~/sanity/consultas";
import type {
  ConfiguracoesSite,
  EventoAgenda,
  ItemPortfolio,
  Oportunidade,
} from "~/types/conteudo";
import type { SegmentoPortfolio } from "~/content/servicos";

async function consultarSanity<T>(
  consulta: string,
  params?: Record<string, unknown>,
): Promise<T | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(consulta, params ?? {}, {
      next: { tags: ["conteudo"] },
    });
  } catch {
    return null;
  }
}

export async function obterConfiguracoes(): Promise<ConfiguracoesSite> {
  const dados = await consultarSanity<Partial<ConfiguracoesSite> | null>(
    consultaConfiguracoes,
  );
  if (!dados) return configuracoesFallback;

  return {
    nome: dados.nome ?? configuracoesFallback.nome,
    nomeLegal: dados.nomeLegal ?? configuracoesFallback.nomeLegal,
    email: dados.email ?? configuracoesFallback.email,
    whatsapp: dados.whatsapp ?? configuracoesFallback.whatsapp,
    endereco: {
      linha: dados.endereco?.linha ?? configuracoesFallback.endereco.linha,
      cidade: dados.endereco?.cidade ?? configuracoesFallback.endereco.cidade,
      uf: dados.endereco?.uf ?? configuracoesFallback.endereco.uf,
      urlMapa: dados.endereco?.urlMapa ?? configuracoesFallback.endereco.urlMapa,
    },
    redesSociais: dados.redesSociais ?? configuracoesFallback.redesSociais,
  };
}

export async function obterAgendaFutura(): Promise<EventoAgenda[]> {
  const dados = await consultarSanity<EventoAgenda[]>(consultaAgendaFutura, {});
  return dados ?? eventosFallback;
}

export async function obterEventoDestaque(): Promise<EventoAgenda | null> {
  const dados = await consultarSanity<EventoAgenda | null>(
    consultaEventoDestaque,
  );
  if (dados) return dados;
  return eventosFallback.find((evento) => evento.destaque) ?? null;
}

export async function obterPortfolio(): Promise<ItemPortfolio[]> {
  const dados = await consultarSanity<ItemPortfolio[]>(consultaPortfolio);
  return dados ?? portfolioFallback;
}

export async function obterPortfolioPorSegmento(
  segmento: SegmentoPortfolio,
): Promise<ItemPortfolio[]> {
  const dados = await consultarSanity<ItemPortfolio[]>(
    consultaPortfolioPorSegmento,
    { segmento },
  );
  if (dados) return dados;
  return portfolioFallback.filter((item) => item.segmento === segmento);
}

export async function obterPortfolioDestaque(
  limite = 3,
): Promise<ItemPortfolio[]> {
  const itens = await obterPortfolio();
  return itens.filter((item) => item.destaque).slice(0, limite);
}

export async function obterOportunidades(): Promise<Oportunidade[]> {
  const dados = await consultarSanity<Oportunidade[]>(consultaOportunidades);
  return dados ?? oportunidadesFallback;
}
