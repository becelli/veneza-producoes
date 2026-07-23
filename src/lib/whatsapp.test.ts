import { describe, expect, it } from "vitest";

import { construirUrlWhatsApp, whatsappEhPlaceholder } from "~/lib/whatsapp";

describe("whatsapp", () => {
  it("monta deep link com mensagem", () => {
    const url = construirUrlWhatsApp("5518999999999", "Olá");
    expect(url).toBe(
      "https://wa.me/5518999999999?text=" + encodeURIComponent("Olá"),
    );
  });

  it("detecta número placeholder", () => {
    expect(whatsappEhPlaceholder("5518999999999")).toBe(true);
    expect(whatsappEhPlaceholder("5518111111111")).toBe(false);
  });
});
