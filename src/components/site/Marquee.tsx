const WORDS = ["Batidos", "Tés fríos", "Proteína", "Energía", "Waffles", "Bienestar", "Comunidad", "Sabor"];

export function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden border-y-2 border-burgundy bg-burgundy py-4 text-burgundy-foreground">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl italic">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w} <span className="text-primary-glow">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
