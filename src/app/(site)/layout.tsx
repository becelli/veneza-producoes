import { BotaoWhatsApp } from "~/components/layout/BotaoWhatsApp";
import { Cabecalho } from "~/components/layout/Cabecalho";
import { Rodape } from "~/components/layout/Rodape";
import { SkipLink } from "~/components/layout/SkipLink";
import { Atmosfera } from "~/components/motion/Atmosfera";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Atmosfera />
      <div className="relative z-10 flex min-h-screen flex-col">
        <SkipLink />
        <Cabecalho />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <Rodape />
        <BotaoWhatsApp />
      </div>
    </>
  );
}
