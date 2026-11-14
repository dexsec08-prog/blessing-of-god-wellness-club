const STEPS = [
  { n: "01", title: "Escríbenos", text: "Mándanos un WhatsApp y cuéntanos qué se te antoja o qué meta tienes." },
  { n: "02", title: "Prueba tu batido", text: "Ven al club o pide el tuyo. Lo preparamos al momento, a tu gusto." },
  { n: "03", title: "Acompañamiento", text: "Tu coach te da seguimiento y consejos para que veas tu avance." },
];

export function Steps() {
  return (
    <section className="bg-burgundy py-24 text-burgundy-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="reveal text-center text-4xl font-semibold md:text-5xl">Empezar es muy fácil</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.n} className="reveal rounded-[1.75rem] border-2 border-burgundy-foreground/15 p-8 transition-colors hover:bg-burgundy-foreground/5" style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="font-display text-5xl font-semibold text-primary-glow">{s.n}</span>
              <h3 className="mt-4 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 opacity-80">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
