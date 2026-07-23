import { getTranslations } from "next-intl/server";

import { Botao } from "~/components/ui/Botao";
import { Container } from "~/components/ui/Container";

export default async function NotFound() {
  const t = await getTranslations();

  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-topazio-claro">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl text-tinta">
        {t("notFound.titulo")}
      </h1>
      <p className="mx-auto mt-4 max-w-md text-tinta-suave">
        {t("notFound.texto")}
      </p>
      <div className="mt-8">
        <Botao href="/">{t("comum.voltarInicio")}</Botao>
      </div>
    </Container>
  );
}
