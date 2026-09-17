"use client";

import { NextStudio } from "next-sanity/studio";

import config from "../../../../sanity.config";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

export default function GestaoPage() {
  if (!projectId) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-4 px-6 py-16 text-slate-900">
        <h1 className="text-2xl font-semibold">Gestão de conteúdo</h1>
        <p>
          Configure <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (e o dataset) no
          arquivo <code>.env</code> para habilitar o Sanity Studio em{" "}
          <code>/gestao</code>.
        </p>
        <p className="text-sm text-slate-600">
          Enquanto o CMS não estiver configurado, o site público usa conteúdo
          local de fallback (Agenda, Portfólio e oportunidades demonstrativas).
          Depois de conectar o projeto, convide o editor (papel Editor) e
          compartilhe o guia em <code>docs/EDITOR.md</code>.
        </p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
