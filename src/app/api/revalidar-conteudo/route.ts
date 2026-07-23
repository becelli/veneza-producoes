import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { env } from "~/env";

export async function POST(request: Request) {
  const secret = request.headers.get("x-sanity-secret");

  if (
    !env.SANITY_REVALIDATE_SECRET ||
    secret !== env.SANITY_REVALIDATE_SECRET
  ) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  revalidateTag("conteudo");
  revalidateTag("agenda");
  revalidateTag("portfolio");
  revalidateTag("oportunidades");
  revalidateTag("configuracoes");

  return NextResponse.json({ ok: true, revalidadoEm: Date.now() });
}
