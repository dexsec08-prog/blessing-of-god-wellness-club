import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import video from "@/assets/video-productos.mp4.asset.json";
import poster from "@/assets/productos-herbalife.jpg";

export function VideoSection() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };
  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section id="video" className="mx-auto max-w-6xl px-4 py-24">
      <div className="reveal text-center">
        <p className="font-bold tracking-widest text-primary uppercase">Conoce los productos</p>
        <h2 className="mt-2 text-4xl font-semibold md:text-5xl">La nutrición que preparamos para ti</h2>
      </div>
      <div className="reveal group relative mt-10 overflow-hidden rounded-[2rem] border-4 border-burgundy bg-card shadow-badge">
        <video
          ref={ref}
          src={video.url}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          className="aspect-video w-full cursor-pointer object-cover"
          onClick={toggle}
        />
        <div className="absolute bottom-4 left-4 flex gap-2">
          <button
            onClick={toggle}
            className="grid size-12 place-items-center rounded-full bg-burgundy text-burgundy-foreground shadow-pop transition-transform hover:scale-105"
            aria-label={playing ? "Pausar video" : "Reproducir video"}
          >
            {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
          </button>
          <button
            onClick={toggleSound}
            className="grid size-12 place-items-center rounded-full bg-card text-foreground shadow-soft transition-transform hover:scale-105"
            aria-label={muted ? "Activar sonido" : "Silenciar"}
          >
            {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </button>
        </div>
      </div>
    </section>
  );
}
