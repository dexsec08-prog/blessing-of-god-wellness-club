import { buildWhatsAppLink, CLUB_PHONE_DISPLAY } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-burgundy py-10 text-burgundy-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm md:flex-row md:text-left">
        <p className="font-display text-lg">Blessing <span className="text-primary-glow">of God</span></p>
        <div className="flex gap-5 font-bold">
          <a href={buildWhatsAppLink()} target="_blank" rel="noreferrer" className="hover:text-primary-glow">WhatsApp {CLUB_PHONE_DISPLAY}</a>
          <a href="https://www.tiktok.com/@coachdianalau8" target="_blank" rel="noreferrer" className="hover:text-primary-glow">TikTok</a>
        </div>
        <p className="max-w-sm text-xs opacity-70">
          Club de nutrición con productos Herbalife. Herbalife es marca registrada de Herbalife International. Estos productos no sustituyen una alimentación balanceada.
        </p>
      </div>
    </footer>
  );
}
