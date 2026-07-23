import { describe, expect, it } from "vitest";

import { formatarDataCurta, formatarDataHoraEvento } from "~/lib/datas";

describe("formatarDataCurta", () => {
  it("formata dia, mês e ano em pt-BR", () => {
    const resultado = formatarDataCurta(
      "2026-08-15T20:00:00.000Z",
      "America/Sao_Paulo",
    );

    expect(resultado.dia).toMatch(/\d{2}/);
    expect(resultado.ano).toBe("2026");
    expect(resultado.mes.length).toBeGreaterThan(2);
  });
});

describe("formatarDataHoraEvento", () => {
  it("inclui data e horário", () => {
    const resultado = formatarDataHoraEvento(
      "2026-08-15T20:00:00.000Z",
      "America/Sao_Paulo",
    );

    expect(resultado).toContain("2026");
    expect(resultado.toLowerCase()).toMatch(/\d/);
  });
});
