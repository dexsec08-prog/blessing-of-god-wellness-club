import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { MenuGallery } from "@/components/site/MenuGallery";
import { ProductHotspots } from "@/components/site/ProductHotspots";
import { VideoSection } from "@/components/site/VideoSection";
import { GoalQuiz } from "@/components/site/GoalQuiz";
import { ClubLife } from "@/components/site/ClubLife";
import { Steps } from "@/components/site/Steps";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { useRevealOnScroll } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blessing of God · Club de Nutrición Herbalife" },
      {
        name: "description",
        content: "Batidos, tés fríos y snacks con proteína en el club Blessing of God. Pide el tuyo por WhatsApp al 961 712 1793.",
      },
      { property: "og:title", content: "Blessing of God · Club de Nutrición Herbalife" },
      {
        property: "og:description",
        content: "Batidos que te cuidan y saben a gloria. Conoce nuestro menú y pide por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useRevealOnScroll();
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <Marquee />
      <MenuGallery />
      <ProductHotspots />
      <VideoSection />
      <GoalQuiz />
      <ClubLife />
      <Steps />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
