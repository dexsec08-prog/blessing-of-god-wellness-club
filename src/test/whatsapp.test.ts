import { describe, expect, it } from "vitest";
import { buildWhatsAppLink, CLUB_WHATSAPP_NUMBER } from "@/lib/whatsapp";

describe("WhatsApp link", () => {
  it("uses the club phone 961 712 1793 with Mexico code", () => {
    expect(CLUB_WHATSAPP_NUMBER).toBe("529617121793");
    expect(buildWhatsAppLink()).toBe("https://wa.me/529617121793");
  });

  it("encodes the prefilled message", () => {
    expect(buildWhatsAppLink("Hola, quiero un batido")).toBe(
      "https://wa.me/529617121793?text=Hola%2C%20quiero%20un%20batido",
    );
  });
});
