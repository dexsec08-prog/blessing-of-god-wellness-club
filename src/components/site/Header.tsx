import { useEffect, useState } from "react";
import logo from "@/assets/logo-blessing-of-god.webp";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#menu", label: "Menú" },
  { href: "#productos", label: "Productos" },
  { href: "#video", label: "Video" },
  { href: "#club", label: "El club" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled ? "bg-background/85 py-2 shadow-soft backdrop-blur-md" : "py-4",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4">
        <a href="#inicio" className="flex items-center gap-2">
          <img src={logo} alt="Blessing of God" width={48} height={48} className="h-12 w-12" />
          <span className="font-display text-lg font-semibold leading-none">
            Blessing <span className="text-primary">of God</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-bold text-foreground/80 transition-colors hover:text-primary"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="whatsapp" size="sm" className="h-10 px-4">
          <a href={buildWhatsAppLink("¡Hola! Quiero información del club Blessing of God 💖")} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-4" />
            <span className="hidden sm:inline">Escríbenos</span>
            <span className="sm:hidden">Pedir</span>
          </a>
        </Button>
      </div>
    </header>
  );
}
