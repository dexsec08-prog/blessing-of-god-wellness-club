/** Club phone (Tuxtla, Chiapas) in international format for WhatsApp: 52 + 9617121793 */
export const CLUB_PHONE_DISPLAY = "961 712 1793";
export const CLUB_WHATSAPP_NUMBER = "529617121793";

export function buildWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${CLUB_WHATSAPP_NUMBER}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
