import logo from "@/assets/logo-blessing-of-god.webp";
import batidoMango from "@/assets/batido-mango.jpg";
import batidoFrutas from "@/assets/batido-frutas.jpg";
import waffle from "@/assets/waffle-fresas.jpg";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { useTilt } from "@/hooks/use-tilt";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Sparkles } from "lucide-react";

export function Hero() {
  const tilt = useTilt<HTMLDivElement>(8);

  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-blush pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary-glow/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-teal/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <div className="reveal" data-visible="true">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-burgundy/15 bg-card/70 px-4 py-1.5 text-sm font-bold text-primary backdrop-blur">
            <Sparkles className="size-4" /> Club de nutrición Herbalife
          </span>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] md:text-7xl">
            Batidos que <em className="text-gradient-rose not-italic">te cuidan</em> y saben a gloria
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Batidos, tés y snacks llenos de proteína, preparados con cariño. Ven a probarlos y empieza hoy tu cambio con nosotros.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl">
              <a href={buildWhatsAppLink("¡Hola! Quiero pedir mi primer batido 🥤")} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> Pedir mi batido
              </a>
            </Button>
            <Button asChild variant="soft" size="xl">
              <a href="#menu">Ver el menú</a>
            </Button>
          </div>
          <dl className="mt-10 flex gap-8">
            {[
              ["6+", "delicias en el menú"],
              ["100%", "preparado al momento"],
              ["💖", "trato de familia"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="font-display text-3xl font-semibold text-primary">{k}</dt>
                <dd className="text-sm text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          ref={tilt.ref}
          onPointerMove={tilt.onPointerMove}
          onPointerLeave={tilt.onPointerLeave}
          className="tilt relative mx-auto aspect-square w-full max-w-md"
        >
          <img
            src={batidoMango}
            alt="Batido de mango con chamoy"
            width={704}
            height={944}
            className="absolute top-0 left-[18%] h-[78%] w-[56%] rounded-[2rem] border-4 border-card object-cover shadow-pop"
            style={{ transform: "translateZ(40px) rotate(-3deg)" }}
          />
          <img
            src={batidoFrutas}
            alt="Batido de fresas con fruta"
            width={624}
            height={1088}
            className="absolute bottom-0 left-0 h-[52%] w-[38%] rounded-[1.5rem] border-4 border-card object-cover shadow-soft"
            style={{ transform: "translateZ(70px) rotate(-8deg)" }}
          />
          <img
            src={waffle}
            alt="Waffle proteico con fresas"
            width={816}
            height={816}
            className="absolute right-0 bottom-[6%] h-[40%] w-[40%] rounded-[1.5rem] border-4 border-card object-cover shadow-soft"
            style={{ transform: "translateZ(90px) rotate(7deg)" }}
          />
          <img
            src={logo}
            alt=""
            width={160}
            height={160}
            className="animate-float absolute -top-4 -right-2 w-28 drop-shadow-xl md:w-36"
            style={{ transform: "translateZ(120px)" }}
          />
        </div>
      </div>
    </section>
  );
}
