import { getTranslations } from "next-intl/server";

import { Logo } from "~/components/layout/Logo";
import { MenuMovel } from "~/components/layout/MenuMovel";
import { NavegacaoPrincipal } from "~/components/layout/NavegacaoPrincipal";
import { Botao } from "~/components/ui/Botao";
import { Container } from "~/components/ui/Container";

export async function Cabecalho() {
  const t = await getTranslations("comum");

  return (
    <header className="sticky top-0 z-50 border-b border-linha bg-fundo/80 backdrop-blur-xl">
      <Container className="relative flex min-h-16 items-center justify-between gap-4 py-2">
        <Logo />
        <NavegacaoPrincipal className="hidden lg:block" />
        <div className="hidden lg:block">
          <Botao href="/contato" variante="topazio">
            {t("solicitarOrcamento")}
          </Botao>
        </div>
        <MenuMovel />
      </Container>
    </header>
  );
}
