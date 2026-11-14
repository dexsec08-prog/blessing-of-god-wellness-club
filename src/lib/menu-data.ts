import batidoMango from "@/assets/batido-mango.jpg";
import batidoFrutas from "@/assets/batido-frutas.jpg";
import batidoGansito from "@/assets/batido-gansito.jpg";
import teFrio from "@/assets/te-frio.jpg";
import waffleFresas from "@/assets/waffle-fresas.jpg";
import sandwichWaffle from "@/assets/sandwich-waffle.jpg";

export type MenuCategory = "Batidos" | "Tés" | "Snacks";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  image: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export const MENU: MenuItem[] = [
  {
    id: "mango",
    name: "Batido Mango Chamoy",
    category: "Batidos",
    image: batidoMango,
    tagline: "Cremoso, frutal y con su toque enchilado",
    description:
      "Nuestro batido estrella: cremoso de mango con un toque de chamoy. Todo el sabor que se te antoja en una comida nutritiva.",
    highlights: ["Proteína", "Vitaminas y minerales", "Sabor mexicano"],
  },
  {
    id: "frutas",
    name: "Batido Fresas & Frutas",
    category: "Batidos",
    image: batidoFrutas,
    tagline: "Coronado con fruta fresca",
    description:
      "Batido de fresa cremoso, decorado con plátano, fresas, manzana y arándanos. Ideal para empezar el día con energía.",
    highlights: ["Fruta fresca", "Proteína", "Desayuno completo"],
  },
  {
    id: "gansito",
    name: "Batido Gansito",
    category: "Batidos",
    image: batidoGansito,
    tagline: "Tu antojo favorito en versión batido",
    description:
      "Fresa con trocitos de chocolate y fresas frescas. Sabe a postre y te nutre como una comida.",
    highlights: ["Sabor postre", "Proteína", "Favorito del club"],
  },
  {
    id: "te",
    name: "Té Frío de Manzana",
    category: "Tés",
    image: teFrio,
    tagline: "Refrescante y lleno de energía",
    description:
      "Té concentrado de hierbas con trocitos de manzana, servido bien frío. Perfecto para el calor de Chiapas.",
    highlights: ["Refrescante", "Energía", "Con manzana"],
  },
  {
    id: "waffle",
    name: "Waffle Proteico",
    category: "Snacks",
    image: waffleFresas,
    tagline: "Con fresas, plátano y chocolate",
    description:
      "Waffle preparado con batido, coronado con fresas, plátano y trocitos de chocolate. Un gusto que sí te ayuda.",
    highlights: ["Proteína", "Fruta fresca", "Para compartir"],
  },
  {
    id: "sandwich",
    name: "Sándwich Waffle",
    category: "Snacks",
    image: sandwichWaffle,
    tagline: "9 g de proteína y fibra",
    description:
      "Sándwich en pan waffle con jamón, acompañado de ensalada con fresas y manzana verde. Llena sin sentirte pesado.",
    highlights: ["9 g de proteína", "Fibra", "Comida ligera"],
  },
];

export const CATEGORIES: ("Todos" | MenuCategory)[] = ["Todos", "Batidos", "Tés", "Snacks"];
