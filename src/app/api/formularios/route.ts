import { NextResponse } from "next/server";

import { processarFormulario } from "~/lib/formularios/enviar";
import { schemaFormulario } from "~/lib/formularios/schemas";

export async function POST(request: Request) {
  let corpo: unknown;

  try {
    corpo = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mensagem: "JSON inválido." },
      { status: 400 },
    );
  }

  const parsed = schemaFormulario.safeParse(corpo);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        codigo: "validacao",
        erros: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    // Honeypot preenchido — responde sucesso silencioso.
    return NextResponse.json({ ok: true });
  }

  const resultado = await processarFormulario(parsed.data);
  if (!resultado.ok) {
    const status = resultado.codigo === "turnstile" ? 400 : 500;
    return NextResponse.json(
      { ok: false, codigo: resultado.codigo },
      { status },
    );
  }

  return NextResponse.json({ ok: true, simulado: resultado.simulado });
}
