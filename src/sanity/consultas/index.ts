import { groq } from "next-sanity";

export const consultaConfiguracoes = groq`
  *[_type == "configuracoesSite"][0]{
    nome,
    nomeLegal,
    email,
    whatsapp,
    endereco,
    redesSociais
  }
`;

export const consultaAgendaFutura = groq`
  *[_type == "eventoAgenda" && publicado == true && inicio >= now()]
  | order(inicio asc) {
    _id,
    titulo,
    "slug": slug.current,
    inicio,
    fim,
    fusoHorario,
    local,
    resumo,
    descricao,
    status,
    urlIngressos,
    rotuloIngressos,
    destaque,
    organizador,
    acessibilidade,
    "imagem": imagem{
      "url": asset->url,
      alt,
      legenda,
      credito,
      "lqip": asset->metadata.lqip,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }
  }
`;

export const consultaEventoDestaque = groq`
  *[_type == "eventoAgenda" && publicado == true && destaque == true && inicio >= now()]
  | order(inicio asc)[0] {
    _id,
    titulo,
    "slug": slug.current,
    inicio,
    fim,
    fusoHorario,
    local,
    resumo,
    status,
    urlIngressos,
    rotuloIngressos,
    destaque,
    "imagem": imagem{
      "url": asset->url,
      alt,
      "lqip": asset->metadata.lqip
    }
  }
`;

export const consultaPortfolio = groq`
  *[_type == "itemPortfolio" && publicado == true]
  | order(ordem asc, dataRealizacao desc) {
    _id,
    titulo,
    "slug": slug.current,
    segmento,
    resumo,
    dataRealizacao,
    clienteOuEvento,
    local,
    destaque,
    ordem,
    servicosRelacionados,
    midias[]{
      _key,
      tipo,
      alt,
      placeholderPermitido,
      legenda,
      provedor,
      urlExterna,
      duracao,
      "imagem": asset->{
        "url": url,
        "lqip": metadata.lqip,
        "width": metadata.dimensions.width,
        "height": metadata.dimensions.height
      },
      "capa": capa{
        "url": asset->url,
        alt,
        "lqip": asset->metadata.lqip
      }
    }
  }
`;

export const consultaPortfolioPorSegmento = groq`
  *[_type == "itemPortfolio" && publicado == true && segmento == $segmento]
  | order(ordem asc, dataRealizacao desc) {
    _id,
    titulo,
    "slug": slug.current,
    segmento,
    resumo,
    destaque,
    midias[]{
      _key,
      tipo,
      alt,
      placeholderPermitido,
      "imagem": asset->{
        "url": url,
        "lqip": metadata.lqip
      },
      "capa": capa{
        "url": asset->url,
        alt
      }
    }
  }
`;

export const consultaOportunidades = groq`
  *[_type == "oportunidade" && publicada == true && status == "aberta"]
  | order(prazo asc) {
    _id,
    titulo,
    "slug": slug.current,
    area,
    descricao,
    cidade,
    uf,
    prazo,
    status
  }
`;
