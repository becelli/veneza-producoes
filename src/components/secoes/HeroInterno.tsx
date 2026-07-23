import { Breadcrumbs, type Crumb } from "~/components/layout/Breadcrumbs";
import { Reveal } from "~/components/motion/Reveal";
import { Container } from "~/components/ui/Container";

type HeroInternoProps = {
  titulo: string;
  subtitulo?: string;
  crumbs: Crumb[];
};

export function HeroInterno({ titulo, subtitulo, crumbs }: HeroInternoProps) {
  return (
    <section className="relative overflow-hidden border-b border-linha">
      <div
        aria-hidden
        className="bloom-topazio absolute -right-20 top-0 h-64 w-64 opacity-40"
      />
      <Container className="relative z-10 py-10 sm:py-14">
        <Reveal>
          <Breadcrumbs itens={crumbs} />
          <h1 className="font-serif text-4xl leading-tight text-tinta sm:text-5xl">
            {titulo}
          </h1>
          {subtitulo ? (
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-tinta-suave sm:text-lg">
              {subtitulo}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
