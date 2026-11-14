import { useState } from "react";
import { Battery, Dumbbell, Heart, Scale } from "lucide-react";
import { MENU } from "@/lib/menu-data";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";

const GOALS = [
  { id: "energia", label: "Más energía", icon: Battery, pick: "te", combo: "Té Frío de Manzana + Batido Fresas & Frutas", why: "Arranca el día con un té refrescante y un batido completo con fruta fresca." },
  { id: "peso", label: "Cuidar mi peso", icon: Scale, pick: "frutas", combo: "Batido Fresas & Frutas + Té Frío", why: "Un batido como comida balanceada y un té para acompañar tu día." },
  { id: "musculo", label: "Ganar músculo", icon: Dumbbell, pick: "sandwich", combo: "Batido con proteína extra + Sándwich Waffle", why: "Más proteína para acompañar tus entrenamientos." },
  { id: "antojo", label: "Un antojo rico", icon: Heart, pick: "gansito", combo: "Batido Gansito o Waffle Proteico", why: "Sabor a postre en una opción que sí te nutre." },
] as const;

export function GoalQuiz() {
  const [goal, setGoal] = useState<(typeof GOALS)[number] | null>(null);
  const item = goal ? MENU.find((m) => m.id === goal.pick) : null;

  return (
    <section className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="reveal text-center">
          <p className="font-bold tracking-widest text-primary uppercase">Tu combo ideal</p>
          <h2 className="mt-2 text-4xl font-semibold md:text-5xl">¿Qué quieres lograr?</h2>
          <p className="mt-3 text-muted-foreground">Elige tu meta y te recomendamos por dónde empezar.</p>
        </div>
        <div className="reveal mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {GOALS.map((g) => (
            <button
              key={g.id}
              onClick={() => setGoal(g)}
              className={cn(
                "flex flex-col items-center gap-3 rounded-3xl border-2 bg-card p-6 font-bold transition-all hover:-translate-y-1 hover:shadow-soft",
                goal?.id === g.id ? "border-primary shadow-pop" : "border-transparent",
              )}
            >
              <span className={cn("grid size-14 place-items-center rounded-2xl", goal?.id === g.id ? "bg-gradient-rose text-primary-foreground" : "bg-secondary text-primary")}>
                <g.icon className="size-7" />
              </span>
              {g.label}
            </button>
          ))}
        </div>

        {goal && item && (
          <div key={goal.id} className="animate-in fade-in slide-in-from-bottom-6 mt-10 grid overflow-hidden rounded-[2rem] border-4 border-card bg-card shadow-soft duration-500 md:grid-cols-[280px_1fr]">
            <img src={item.image} alt={item.name} className="h-64 w-full object-cover md:h-full" />
            <div className="p-6 md:p-8">
              <p className="text-sm font-bold text-primary">Te recomendamos</p>
              <h3 className="mt-1 text-3xl font-semibold">{goal.combo}</h3>
              <p className="mt-3 text-muted-foreground">{goal.why}</p>
              <p className="mt-2 text-sm text-muted-foreground">Tu coach te ayuda a armar un plan a tu medida.</p>
              <Button asChild variant="whatsapp" size="xl" className="mt-6">
                <a href={buildWhatsAppLink(`¡Hola! Mi meta es: ${goal.label}. Me interesa el combo ${goal.combo}.`)} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> Quiero este combo
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
