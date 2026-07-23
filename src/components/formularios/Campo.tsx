import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

import { cn } from "~/lib/utils";

type CampoBaseProps = {
  id: string;
  label: string;
  erro?: string;
  dica?: string;
  obrigatorio?: boolean;
  children?: ReactNode;
};

export function RotuloCampo({
  id,
  label,
  obrigatorio,
  dica,
}: Omit<CampoBaseProps, "erro" | "children">) {
  return (
    <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-tinta">
        {label}
        {obrigatorio ? (
          <span className="text-erro" aria-hidden>
            {" "}
            *
          </span>
        ) : null}
      </label>
      {dica ? <span className="text-xs text-tinta-suave">{dica}</span> : null}
    </div>
  );
}

type InputProps = CampoBaseProps & InputHTMLAttributes<HTMLInputElement>;

export function CampoInput({
  id,
  label,
  erro,
  dica,
  obrigatorio,
  className,
  ...rest
}: InputProps) {
  return (
    <div>
      <RotuloCampo id={id} label={label} obrigatorio={obrigatorio} dica={dica} />
      <input
        id={id}
        aria-invalid={Boolean(erro)}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={cn(
          "min-h-11 w-full rounded-xl border border-linha bg-superficie px-3 py-2 text-sm text-tinta placeholder:text-tinta-suave/60",
          erro && "border-erro",
          className,
        )}
        {...rest}
      />
      {erro ? (
        <p id={`${id}-erro`} className="mt-1 text-xs text-erro" role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  );
}

type TextareaProps = CampoBaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement>;

export function CampoTextarea({
  id,
  label,
  erro,
  dica,
  obrigatorio,
  className,
  ...rest
}: TextareaProps) {
  return (
    <div>
      <RotuloCampo id={id} label={label} obrigatorio={obrigatorio} dica={dica} />
      <textarea
        id={id}
        aria-invalid={Boolean(erro)}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={cn(
          "min-h-32 w-full rounded-xl border border-linha bg-superficie px-3 py-2 text-sm text-tinta placeholder:text-tinta-suave/60",
          erro && "border-erro",
          className,
        )}
        {...rest}
      />
      {erro ? (
        <p id={`${id}-erro`} className="mt-1 text-xs text-erro" role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  );
}

type SelectProps = CampoBaseProps &
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    opcoes: { valor: string; rotulo: string }[];
  };

export function CampoSelect({
  id,
  label,
  erro,
  dica,
  obrigatorio,
  opcoes,
  className,
  ...rest
}: SelectProps) {
  return (
    <div>
      <RotuloCampo id={id} label={label} obrigatorio={obrigatorio} dica={dica} />
      <select
        id={id}
        aria-invalid={Boolean(erro)}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={cn(
          "min-h-11 w-full rounded-xl border border-linha bg-superficie px-3 py-2 text-sm text-tinta",
          erro && "border-erro",
          className,
        )}
        {...rest}
      >
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.rotulo}
          </option>
        ))}
      </select>
      {erro ? (
        <p id={`${id}-erro`} className="mt-1 text-xs text-erro" role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  );
}
