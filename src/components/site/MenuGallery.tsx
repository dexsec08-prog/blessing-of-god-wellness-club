import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { CATEGORIES, MENU, type MenuItem } from "@/lib/menu-data";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { useTilt } from "@/hooks/use-tilt";
import { WhatsAppIcon } from "./WhatsAppIcon";

function MenuCard({ item, onOpen }: { item: MenuItem; onOpen: () => void }) {
  const tilt = useTilt<HTMLButtonElement>(10);
  return (
    <button
      ref={tilt.ref}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      onClick={onOpen}
      className="tilt group relative block aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border-4 border-card bg-card text-left shadow-soft focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none"
      aria-label={`Ver ${item.name}`}
    >
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-burgundy/85 via-burgundy/10 to-transparent" />
      <span className="absolute top-4 left-4 rounded-full bg-card/90 px-3 py-1 text-xs font-bold text-primary">
        {item.category}
      </span>
      <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-card/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100">
        <Expand className="size-4" />
      </span>
      <div className="absolute inset-x-0 bottom-0 p-5 text-burgundy-foreground" style={{ transform: "translateZ(40px)" }}>
        <h3 className="text-2xl font-semibold">{item.name}</h3>
        <p className="mt-1 text-sm opacity-90">{item.tagline}</p>
        <span className="mt-3 inline-block max-h-0 overflow-hidden text-sm font-bold underline-offset-4 transition-all duration-300 group-hover:max-h-8 group-hover:underline">
          Toca para ver más →
        </span>
      </div>
    </button>
  );
}

export function MenuGallery() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("Todos");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = useMemo(
    () => (filter === "Todos" ? MENU : MENU.filter((m) => m.category === filter)),
    [filter],
  );
  const current = openIndex !== null ? items[openIndex] : null;
  const go = (d: number) =>
    setOpenIndex((i) => (i === null ? i : (i + d + items.length) % items.length));

  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-24">
      <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-bold tracking-widest text-primary uppercase">Nuestro menú</p>
          <h2 className="mt-2 text-4xl font-semibold md:text-5xl">Antojos que sí te nutren</h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Toca cualquier foto para verla en grande y pedirla directo por WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist">
          {CATEGORIES.map((c) => (
            <Button
              key={c}
              variant="chip"
              data-active={filter === c}
              onClick={() => setFilter(c)}
              role="tab"
              aria-selected={filter === c}
            >
              {c}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <div key={item.id} className="animate-in fade-in zoom-in-95 duration-500">
            <MenuCard item={item} onOpen={() => setOpenIndex(i)} />
          </div>
        ))}
      </div>

      <Dialog open={current !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent className="max-w-3xl overflow-hidden rounded-[2rem] border-4 border-card bg-card p-0">
          {current && (
            <div className="grid md:grid-cols-2">
              <div className="relative">
                <img src={current.image} alt={current.name} className="h-72 w-full object-cover md:h-full" />
                <div className="absolute inset-x-3 bottom-3 flex justify-between">
                  <button onClick={() => go(-1)} aria-label="Anterior" className="grid size-10 place-items-center rounded-full bg-card/90 shadow-soft hover:bg-card">
                    <ChevronLeft className="size-5" />
                  </button>
                  <button onClick={() => go(1)} aria-label="Siguiente" className="grid size-10 place-items-center rounded-full bg-card/90 shadow-soft hover:bg-card">
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </div>
              <div className="flex flex-col p-6 md:p-8">
                <span className="text-sm font-bold text-primary">{current.category}</span>
                <DialogTitle className="mt-1 font-display text-3xl font-semibold">{current.name}</DialogTitle>
                <DialogDescription className="mt-3 text-base text-muted-foreground">
                  {current.description}
                </DialogDescription>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {current.highlights.map((h) => (
                    <li key={h} className="rounded-full bg-secondary px-3 py-1 text-sm font-bold text-secondary-foreground">
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Button asChild variant="whatsapp" size="xl" className="w-full">
                    <a
                      href={buildWhatsAppLink(`¡Hola! Quiero pedir un ${current.name} 😋`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <WhatsAppIcon /> Pedir este
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
