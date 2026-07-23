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
import { schemaTalentos } from "~/lib/formularios/schemas";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Erros = Partial<Record<string, string>>;

export function FormularioTalentos() {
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
      tipo: "talentos" as const,
      nome: lerCampo(formData, "nome"),
      email: lerCampo(formData, "email"),
      telefone: lerCampo(formData, "telefone"),
      cidade: lerCampo(formData, "cidade"),
      uf: lerCampo(formData, "uf").toUpperCase(),
      areaArtistica: lerCampo(formData, "areaArtistica", "outra"),
      experiencia: lerCampo(formData, "experiencia"),
      linksPortfolio: lerCampo(formData, "linksPortfolio"),
      oportunidadeInteresse: lerCampo(formData, "oportunidadeInteresse"),
      consentimento: formData.get("consentimento") === "on",
      website: lerCampo(formData, "website"),
      turnstileToken: lerCampo(formData, "cf-turnstile-response"),
    };

    const parsed = schemaTalentos.safeParse(bruto);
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
      setMensagemStatus(t("sucessoTalentos"));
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
        id="nome-talentos"
        name="nome"
        label={t("nome")}
        obrigatorio
        autoComplete="name"
        erro={erros.nome}
      />
      <CampoInput
        id="email-talentos"
        name="email"
        type="email"
        label={t("email")}
        obrigatorio
        autoComplete="email"
        erro={erros.email}
      />
      <CampoInput
        id="telefone-talentos"
        name="telefone"
        type="tel"
        label={t("telefone")}
        dica={comum("opcional")}
        autoComplete="tel"
        erro={erros.telefone}
      />
      <div className="grid gap-4 sm:grid-cols-[1fr_5rem]">
        <CampoInput
          id="cidade-talentos"
          name="cidade"
          label={t("cidade")}
          obrigatorio
          autoComplete="address-level2"
          erro={erros.cidade}
        />
        <CampoInput
          id="uf-talentos"
          name="uf"
          label={t("uf")}
          obrigatorio
          maxLength={2}
          autoComplete="address-level1"
          erro={erros.uf}
        />
      </div>
      <CampoSelect
        id="areaArtistica"
        name="areaArtistica"
        label={t("areaArtistica")}
        obrigatorio
        erro={erros.areaArtistica}
        opcoes={[
          { valor: "musica", rotulo: t("areas.musica") },
          { valor: "teatro", rotulo: t("areas.teatro") },
          { valor: "tecnica", rotulo: t("areas.tecnica") },
          { valor: "producao", rotulo: t("areas.producao") },
          { valor: "outra", rotulo: t("areas.outra") },
        ]}
      />
      <CampoTextarea
        id="experiencia"
        name="experiencia"
        label={t("experiencia")}
        obrigatorio
        erro={erros.experiencia}
      />
      <CampoTextarea
        id="linksPortfolio"
        name="linksPortfolio"
        label={t("linksPortfolio")}
        obrigatorio
        erro={erros.linksPortfolio}
      />
      <CampoInput
        id="oportunidadeInteresse"
        name="oportunidadeInteresse"
        label={t("oportunidadeInteresse")}
        dica={comum("opcional")}
        erro={erros.oportunidadeInteresse}
      />

      <div className="sr-only" aria-hidden>
        <label htmlFor="website-talentos">{t("honeypot")}</label>
        <input
          id="website-talentos"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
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
