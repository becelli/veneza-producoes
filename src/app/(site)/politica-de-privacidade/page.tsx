import { getTranslations } from "next-intl/server";

import { HeroInterno } from "~/components/secoes/HeroInterno";
import { Container } from "~/components/ui/Container";
import { criarMetadata } from "~/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("privacidade");
  return criarMetadata({
    titulo: t("titulo"),
    descricao: t("subtitulo"),
    caminho: "/politica-de-privacidade",
  });
}

export default async function PrivacidadePage() {
  const t = await getTranslations();

  return (
    <>
      <HeroInterno
        titulo={t("privacidade.titulo")}
        subtitulo={t("privacidade.subtitulo")}
        crumbs={[
          { rotulo: t("nav.inicio"), href: "/" },
          { rotulo: t("privacidade.titulo") },
        ]}
      />
      <Container className="prose prose-invert max-w-3xl py-12 text-tinta-suave sm:py-16">
        <p className="text-sm text-tinta-suave">{t("privacidade.atualizacao")}</p>
        <p className="mt-2 text-xs text-tinta-suave/80">
          {t("comum.conteudoProvisorio")}
        </p>

        <h2 className="mt-8 font-serif text-2xl text-tinta">
          1. Controladora
        </h2>
        <p>
          A Veneza Produções, com atuação em Andradina/SP, é responsável pelo
          tratamento dos dados pessoais coletados por este site.
        </p>

        <h2 className="mt-8 font-serif text-2xl text-tinta">
          2. Dados coletados
        </h2>
        <p>
          Por meio dos formulários de Contato e Trabalhe Conosco, podemos
          receber nome, e-mail, telefone/WhatsApp, cidade, informações sobre o
          evento ou perfil artístico e links de portfólio/currículo.
        </p>

        <h2 className="mt-8 font-serif text-2xl text-tinta">
          3. Finalidade
        </h2>
        <p>
          Os dados são utilizados exclusivamente para retorno comercial ou
          avaliação de candidaturas artísticas, conforme a solicitação
          enviada.
        </p>

        <h2 className="mt-8 font-serif text-2xl text-tinta">
          4. Base legal
        </h2>
        <p>
          O tratamento ocorre com base no consentimento do titular e, quando
          aplicável, na execução de procedimentos preliminares relacionados a
          contrato.
        </p>

        <h2 className="mt-8 font-serif text-2xl text-tinta">
          5. Compartilhamento
        </h2>
        <p>
          Podemos utilizar provedores de e-mail e hospedagem para processar as
          mensagens. Não vendemos dados pessoais.
        </p>

        <h2 className="mt-8 font-serif text-2xl text-tinta">
          6. Retenção
        </h2>
        <p>
          Mantemos os dados pelo tempo necessário para responder à solicitação
          e cumprir obrigações legais. O prazo específico deve ser validado
          juridicamente antes do lançamento.
        </p>

        <h2 className="mt-8 font-serif text-2xl text-tinta">
          7. Direitos do titular
        </h2>
        <p>
          Você pode solicitar acesso, correção, eliminação ou revogação do
          consentimento pelo e-mail de contato publicado neste site.
        </p>

        <h2 className="mt-8 font-serif text-2xl text-tinta">
          8. Contato
        </h2>
        <p>
          Para exercer seus direitos ou esclarecer dúvidas sobre privacidade,
          utilize a página Contato.
        </p>
      </Container>
    </>
  );
}
