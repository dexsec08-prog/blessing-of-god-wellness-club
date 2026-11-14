import { useState } from "react";
import clubInterior from "@/assets/club-interior.jpg";
import amigos from "@/assets/amigos-batidos.jpg";
import energia from "@/assets/energia-manana.jpg";
import { cn } from "@/lib/utils";

const PANELS = [
  { img: clubInterior, w: 1600, h: 1008, title: "Un lugar para ti", text: "Un espacio fresco, lleno de plantas y color, para que disfrutes tu batido sin prisas." },
  { img: amigos, w: 1408, h: 1008, title: "Comunidad", text: "Aquí haces amigos que, como tú, quieren sentirse mejor. Juntos es más fácil." },
  { img: energia, w: 1008, h: 1264, title: "Energía para tu día", text: "Empieza la mañana nutrido y con ánimo para lo que venga." },
];

export function ClubLife() {
  const [active, setActive] = useState(0);
  return (
    <section id="club" className="mx-auto max-w-6xl px-4 py-24">
      <div className="reveal max-w-2xl">
        <p className="font-bold tracking-widest text-primary uppercase">La vida en el club</p>
        <h2 className="mt-2 text-4xl font-semibold md:text-5xl">Más que batidos: un estilo de vida</h2>
      </div>
      <div className="reveal mt-10 flex h-[34rem] flex-col gap-3 md:h-[28rem] md:flex-row">
        {PANELS.map((p, i) => (
          <button
            key={p.title}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className={cn(
              "group relative overflow-hidden rounded-[1.75rem] text-left transition-all duration-700 ease-out",
              active === i ? "flex-[4]" : "flex-[1]",
            )}
            aria-expanded={active === i}
          >
            <img src={p.img} alt={p.title} width={p.w} height={p.h} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy/90 via-burgundy/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-burgundy-foreground md:p-7">
              <h3 className="text-xl font-semibold md:text-3xl">{p.title}</h3>
              <p className={cn("mt-2 max-w-md text-sm transition-all duration-500 md:text-base", active === i ? "opacity-100" : "max-h-0 overflow-hidden opacity-0")}>
                {p.text}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
