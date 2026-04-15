import { Course } from "@/types";

export const courses: Course[] = [
  {
    id: 1,
    name: "Kategoria B - Standard",
    description:
      "Kursi standard për patentë automjeti. Përfshin mësime teorike dhe praktike për të gjithë ata që duan të mësojnë ngasjen.",
    price: "250€",
    duration: "3 muaj",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&q=80&fit=crop",
    features: [
      "30 orë mësim teorik",
      "35 orë praktikë në rrugë",
      "Material mësimor i përfshirë",
      "Provim simulues falas",
      "Certifikatë përfundimi",
    ],
  },
  {
    id: 2,
    name: "Kategoria B - Intensiv",
    description:
      "Kursi intensiv për ata që duan të marrin patentën sa më shpejt. Orë të përditshme me instruktorë të dedikuar.",
    price: "350€",
    duration: "1.5 muaj",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=600&q=80&fit=crop",
    features: [
      "30 orë mësim teorik",
      "40 orë praktikë intensive",
      "Instruktor i dedikuar",
      "Orar fleksibël",
      "Garanci kalimi në provim",
    ],
  },
  {
    id: 3,
    name: "Kategoria A - Motoçikletë",
    description:
      "Kursi për patentë motoçiklete. Mësoni të ngasni me siguri në të gjitha kushtet e rrugës.",
    price: "200€",
    duration: "2 muaj",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80&fit=crop",
    features: [
      "20 orë mësim teorik",
      "25 orë praktikë",
      "Pajisje mbrojtëse të përfshira",
      "Pistë private për praktikë",
      "Certifikatë përfundimi",
    ],
  },
];
