import { getTranslations } from "next-intl/server";

import { ModeloPaginaServico } from "~/components/secoes/ModeloPaginaServico";
import { obterServico } from "~/content/servicos";
import { criarMetadata } from "~/lib/seo";

const servico = obterServico("musica-sacra");

export async function generateMetadata() {
  const t = await getTranslations("servicos.musicaSacra");
  return criarMetadata({
    titulo: t("titulo"),
    descricao: t("resumo"),
    caminho: servico.href,
  });
}

export default function MusicaSacraPage() {
  return <ModeloPaginaServico servico={servico} />;
}
