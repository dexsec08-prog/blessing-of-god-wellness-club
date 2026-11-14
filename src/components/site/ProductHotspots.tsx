import { useState } from "react";
import { Plus, X } from "lucide-react";
import productos from "@/assets/productos-herbalife.jpg";
import aloe from "@/assets/aloe-termo.jpg";
import { cn } from "@/lib/utils";

interface Spot {
  id: string;
  x: number;
  y: number;
  name: string;
  text: string;
}

const SET_SPOTS: Spot[] = [
  { id: "f1", x: 50, y: 36, name: "Fórmula 1 · Batido", text: "La base de cada batido: una comida práctica con proteína, vitaminas y minerales." },
  { id: "ppp", x: 19, y: 46, name: "Personalized Protein Powder", text: "Proteína extra para tu batido, ideal si entrenas o quieres sentirte satisfecho más tiempo." },
  { id: "fiber", x: 81, y: 46, name: "Active Fiber Complex", text: "Fibra para complementar tu alimentación de todos los días." },
  { id: "te", x: 37, y: 80, name: "Concentrado de Hierbas", text: "El té instantáneo con el que preparamos nuestros tés fríos y calientes." },
  { id: "cell", x: 60, y: 80, name: "Cell-U-Loss", text: "Tabletas con minerales y vegetales." },
];

const ALOE_SPOTS: Spot[] = [
  { id: "aloe", x: 25, y: 62, name: "AloeMax Concentrate", text: "97 % jugo de aloe vera. Se toma diluido en agua, bien fresco." },
  { id: "termo", x: 60, y: 45, name: "Termo Herbalife", text: "Lleva tu té o tu agua con aloe a donde vayas." },
];

function HotspotImage({ src, alt, spots, w, h }: { src: string; alt: string; spots: Spot[]; w: number; h: number }) {
  const [active, setActive] = useState<string | null>(null);
  const activeSpot = spots.find((s) => s.id === active);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border-4 border-card bg-card shadow-soft">
      <img src={src} alt={alt} width={w} height={h} loading="lazy" className="w-full" />
      {spots.map((s) => (
        <button
          key={s.id}
          onClick={() => setActive(active === s.id ? null : s.id)}
          className={cn(
            "absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-card text-primary-foreground shadow-pop transition-transform hover:scale-110",
            active === s.id ? "bg-burgundy" : "animate-pulse-ring bg-primary",
          )}
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          aria-label={`Ver ${s.name}`}
        >
          {active === s.id ? <X className="size-4" /> : <Plus className="size-4" />}
        </button>
      ))}
      {activeSpot && (
        <div className="animate-in slide-in-from-bottom-4 fade-in absolute inset-x-3 bottom-3 rounded-2xl bg-burgundy p-4 text-burgundy-foreground shadow-pop duration-300">
          <p className="font-display text-lg font-semibold">{activeSpot.name}</p>
          <p className="mt-1 text-sm opacity-90">{activeSpot.text}</p>
        </div>
      )}
    </div>
  );
}

export function ProductHotspots() {
  return (
    <section id="productos" className="bg-gradient-leaf py-24 text-leaf-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <div className="reveal max-w-2xl">
          <p className="font-bold tracking-widest uppercase opacity-80">Productos Herbalife</p>
          <h2 className="mt-2 text-4xl font-semibold md:text-5xl">Lo que hay detrás de cada batido</h2>
          <p className="mt-3 opacity-85">
            Toca los puntos <span className="inline-grid size-5 place-items-center rounded-full bg-primary text-xs">+</span> para conocer cada producto que usamos.
          </p>
        </div>
        <div className="mt-12 grid items-start gap-8 md:grid-cols-[1.15fr_1fr]">
          <div className="reveal">
            <HotspotImage src={productos} alt="Productos Herbalife: Fórmula 1, proteína, fibra, té y Cell-U-Loss" spots={SET_SPOTS} w={848} h={848} />
          </div>
          <div className="reveal md:mt-16">
            <HotspotImage src={aloe} alt="Aloe Max Herbalife con termo y sandía" spots={ALOE_SPOTS} w={896} h={896} />
          </div>
        </div>
      </div>
    </section>
  );
}
