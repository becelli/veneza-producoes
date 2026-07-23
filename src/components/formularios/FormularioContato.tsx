"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import {
  CampoInput,
  CampoSelect,
  CampoTextarea,
} from "~/components/formularios/Campo";
import { AvisoPrivacidade } from "~/components/formularios/AvisoPrivacidade";
import { Botao } from "~/components/ui/Botao";
import { lerCampo } from "~/lib/formularios/form-data";
import { schemaContato } from "~/lib/formularios/schemas";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Erros = Partial<Record<string, string>>;

export function FormularioContato() {
  const t = useTranslations("formularios");
  const comum = useTranslations("comum");
  const [erros, setErros] = useState<Erros>({});
  const [status, setStatus] = useState<"idle" | "enviando" | "sucesso" | "erro">(
    "idle",
  );
  const [mensagemStatus, setMensagemStatus] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("enviando");
    setErros({});
    setMensagemStatus("");

    const formData = new FormData(event.currentTarget);
    const bruto = {
      tipo: "contato" as const,
      nome: lerCampo(formData, "nome"),
      email: lerCampo(formData, "email"),
      telefone: lerCampo(formData, "telefone"),
      tipoEvento: lerCampo(formData, "tipoEvento", "outro"),
      cidade: lerCampo(formData, "cidade"),
      dataEstimada: lerCampo(formData, "dataEstimada"),
      mensagem: lerCampo(formData, "mensagem"),
      consentimento: formData.get("consentimento") === "on",
      website: lerCampo(formData, "website"),
      turnstileToken: lerCampo(formData, "cf-turnstile-response"),
    };

    const parsed = schemaContato.safeParse(bruto);
    if (!parsed.success) {
      const fieldErrors: Erros = {};
      for (const issue of parsed.error.issues) {
        const campo = issue.path[0];
        if (typeof campo === "string" && !fieldErrors[campo]) {
          fieldErrors[campo] = issue.message;
        }
      }
      setErros(fieldErrors);
      setStatus("erro");
      setMensagemStatus(t("erroValidacao"));
      return;
    }

    try {
      const resposta = await fetch("/api/formularios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await resposta.json()) as {
        ok?: boolean;
        codigo?: string;
      };

      if (!resposta.ok || !json.ok) {
        setStatus("erro");
        setMensagemStatus(
          json.codigo === "turnstile" ? t("erroTurnstile") : t("erroGenerico"),
        );
        return;
      }

      setStatus("sucesso");
      setMensagemStatus(t("sucessoContato"));
      event.currentTarget.reset();
    } catch {
      setStatus("erro");
      setMensagemStatus(t("erroGenerico"));
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-linha bg-elevado p-5 shadow-suave sm:p-6"
      noValidate
    >
      <CampoInput
        id="nome"
        name="nome"
        label={t("nome")}
        obrigatorio
        autoComplete="name"
        erro={erros.nome}
      />
      <CampoInput
        id="email"
        name="email"
        type="email"
        label={t("email")}
        obrigatorio
        autoComplete="email"
        erro={erros.email}
      />
      <CampoInput
        id="telefone"
        name="telefone"
        type="tel"
        label={t("telefone")}
        dica={comum("opcional")}
        autoComplete="tel"
        erro={erros.telefone}
      />
      <CampoSelect
        id="tipoEvento"
        name="tipoEvento"
        label={t("tipoEvento")}
        obrigatorio
        erro={erros.tipoEvento}
        opcoes={[
          { valor: "casamento", rotulo: t("tiposEvento.casamento") },
          { valor: "musica-sacra", rotulo: t("tiposEvento.musica-sacra") },
          {
            valor: "evento-cultural",
            rotulo: t("tiposEvento.evento-cultural"),
          },
          { valor: "teatro", rotulo: t("tiposEvento.teatro") },
          { valor: "outro", rotulo: t("tiposEvento.outro") },
        ]}
      />
      <CampoInput
        id="cidade"
        name="cidade"
        label={t("cidade")}
        obrigatorio
        autoComplete="address-level2"
        erro={erros.cidade}
      />
      <CampoInput
        id="dataEstimada"
        name="dataEstimada"
        type="date"
        label={t("dataEstimada")}
        dica={comum("opcional")}
        erro={erros.dataEstimada}
      />
      <CampoTextarea
        id="mensagem"
        name="mensagem"
        label={t("mensagem")}
        obrigatorio
        erro={erros.mensagem}
      />

      <div className="sr-only" aria-hidden>
        <label htmlFor="website">{t("honeypot")}</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-tinta">
          <input
            type="checkbox"
            name="consentimento"
            className="mt-1 h-4 w-4 rounded border-linha accent-topazio"
            required
          />
          <span>{t("consentimento")}</span>
        </label>
        {erros.consentimento ? (
          <p className="mt-1 text-xs text-erro" role="alert">
            {erros.consentimento}
          </p>
        ) : null}
      </div>

      {turnstileSiteKey ? (
        <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
      ) : null}

      <AvisoPrivacidade />

      <div
        role="status"
        aria-live="polite"
        className={
          status === "sucesso"
            ? "text-sm text-sucesso"
            : status === "erro"
              ? "text-sm text-erro"
              : "sr-only"
        }
      >
        {mensagemStatus}
      </div>

      <Botao type="submit" disabled={status === "enviando"}>
        {status === "enviando" ? comum("enviando") : comum("enviar")}
      </Botao>
    </form>
  );
}
