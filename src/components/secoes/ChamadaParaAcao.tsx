import { Reveal } from "~/components/motion/Reveal";
import { Botao } from "~/components/ui/Botao";
import { Container } from "~/components/ui/Container";

type ChamadaParaAcaoProps = {
  titulo: string;
  texto: string;
  primarioHref?: string;
  primarioRotulo?: string;
  secundarioHref?: string;
  secundarioRotulo?: string;
};

export function ChamadaParaAcao({
  titulo,
  texto,
  primarioHref = "/contato",
  primarioRotulo = "Solicitar orçamento",
  secundarioHref,
  secundarioRotulo,
}: ChamadaParaAcaoProps) {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-topazio/25 bg-elevado px-6 py-10 text-tinta shadow-suave sm:px-10">
            <div
              aria-hidden
              className="bloom-topazio absolute -right-16 -top-16 h-56 w-56 opacity-50"
            />
            <div className="relative z-10">
              <h2 className="font-serif text-3xl sm:text-4xl">{titulo}</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-tinta/80">
                {texto}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Botao href={primarioHref} variante="topazio">
                  {primarioRotulo}
                </Botao>
                {secundarioHref && secundarioRotulo ? (
                  <Botao href={secundarioHref} variante="secundario">
                    {secundarioRotulo}
                  </Botao>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
