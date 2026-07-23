import { Resend } from "resend";

import { env } from "~/env";
import type { DadosFormulario } from "~/lib/formularios/schemas";

async function verificarTurnstile(token?: string): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) {
    // Em desenvolvimento sem Turnstile configurado, aceita o envio.
    return true;
  }
  if (!token) return false;

  const body = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token,
  });

  const resposta = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body,
    },
  );

  const dados = (await resposta.json()) as { success?: boolean };
  return Boolean(dados.success);
}

function textoOuTraco(valor?: string) {
  return valor && valor.trim().length > 0 ? valor : "—";
}

function montarEmail(dados: DadosFormulario) {
  if (dados.tipo === "contato") {
    return {
      assunto: `[Contato] ${dados.tipoEvento} — ${dados.nome}`,
      destino: env.EMAIL_DESTINO_CONTATO,
      texto: [
        `Nome: ${dados.nome}`,
        `E-mail: ${dados.email}`,
        `Telefone: ${textoOuTraco(dados.telefone)}`,
        `Tipo de evento: ${dados.tipoEvento}`,
        `Cidade: ${dados.cidade}`,
        `Data estimada: ${textoOuTraco(dados.dataEstimada)}`,
        "",
        dados.mensagem,
      ].join("\n"),
    };
  }

  return {
    assunto: `[Talentos] ${dados.areaArtistica} — ${dados.nome}`,
    destino: env.EMAIL_DESTINO_TALENTOS,
    texto: [
      `Nome: ${dados.nome}`,
      `E-mail: ${dados.email}`,
      `Telefone: ${textoOuTraco(dados.telefone)}`,
      `Cidade/UF: ${dados.cidade}/${dados.uf}`,
      `Área: ${dados.areaArtistica}`,
      `Oportunidade: ${textoOuTraco(dados.oportunidadeInteresse)}`,
      "",
      "Experiência:",
      dados.experiencia,
      "",
      "Links:",
      dados.linksPortfolio,
    ].join("\n"),
  };
}

export type ResultadoEnvio =
  | { ok: true; simulado?: boolean }
  | { ok: false; codigo: "turnstile" | "config" | "envio" };

export async function processarFormulario(
  dados: DadosFormulario,
): Promise<ResultadoEnvio> {
  const turnstileOk = await verificarTurnstile(dados.turnstileToken);
  if (!turnstileOk) {
    return { ok: false, codigo: "turnstile" };
  }

  const email = montarEmail(dados);

  if (!env.RESEND_API_KEY || !env.EMAIL_REMETENTE || !email.destino) {
    if (env.NODE_ENV === "production") {
      return { ok: false, codigo: "config" };
    }
    console.info("[formularios] Envio simulado (sem Resend configurado)", {
      assunto: email.assunto,
      destino: email.destino,
    });
    return { ok: true, simulado: true };
  }

  const resend = new Resend(env.RESEND_API_KEY);
  const resultado = await resend.emails.send({
    from: env.EMAIL_REMETENTE,
    to: email.destino,
    replyTo: dados.email,
    subject: email.assunto,
    text: email.texto,
  });

  if (resultado.error) {
    console.error("[formularios] Falha Resend", resultado.error);
    return { ok: false, codigo: "envio" };
  }

  return { ok: true };
}
