import { useState } from "react";
import logo from "@/assets/logo-blessing-of-god.webp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildWhatsAppLink, CLUB_PHONE_DISPLAY } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Phone } from "lucide-react";

export function Contact() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `¡Hola! Soy ${name.trim() || "un nuevo cliente"}. ${msg.trim() || "Quiero información del club."}`;
    window.open(buildWhatsAppLink(text), "_blank", "noopener");
  };

  return (
    <section id="contacto" className="bg-gradient-blush py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <div className="reveal text-center md:text-left">
          <img src={logo} alt="Logo Blessing of God" width={240} height={240} className="animate-float mx-auto w-48 md:mx-0 md:w-60" />
          <h2 className="mt-6 text-4xl font-semibold md:text-5xl">Tu primer batido te está esperando</h2>
          <p className="mt-3 text-muted-foreground">Escríbenos y te respondemos por WhatsApp.</p>
          <a href={`tel:+52${CLUB_PHONE_DISPLAY.replace(/\s/g, "")}`} className="mt-6 inline-flex items-center gap-2 font-display text-2xl font-semibold text-primary hover:underline">
            <Phone className="size-5" /> {CLUB_PHONE_DISPLAY}
          </a>
        </div>
        <form onSubmit={onSubmit} className="reveal rounded-[2rem] border-4 border-burgundy bg-card p-6 shadow-badge md:p-8">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-bold">Tu nombre</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Mariana" maxLength={60} className="h-12 rounded-xl" />
          </div>
          <div className="mt-5 space-y-2">
            <Label htmlFor="msg" className="font-bold">¿Qué te gustaría?</Label>
            <Textarea id="msg" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Quiero probar el batido de mango..." maxLength={400} rows={4} className="rounded-xl" />
          </div>
          <Button type="submit" variant="whatsapp" size="xl" className="mt-6 w-full">
            <WhatsAppIcon /> Enviar por WhatsApp
          </Button>
        </form>
      </div>
    </section>
  );
}
