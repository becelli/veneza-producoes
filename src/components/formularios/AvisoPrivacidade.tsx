import Link from "next/link";

export function AvisoPrivacidade() {
  return (
    <p className="text-xs leading-relaxed text-tinta-suave">
      Ao enviar, seus dados serão usados apenas para retorno deste contato,
      conforme a{" "}
      <Link
        href="/politica-de-privacidade"
        className="font-semibold text-topazio-claro underline-offset-2 hover:underline"
      >
        Política de Privacidade
      </Link>
      .
    </p>
  );
}
