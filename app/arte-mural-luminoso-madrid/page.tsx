// app/arte-mural-luminoso-madrid/page.tsx
import type { Metadata } from "next";
import { CityLanding } from "@/components/sections/CityLanding"
import { CITIES } from "@/lib/cities";

export const metadata: Metadata = {
  title: `Arte mural luminoso en ${CITIES.madrid.name} — AURALIS`,
  description: `Cuadros retroiluminados personalizados en ${CITIES.madrid.name}. Mapas estelares y arte mural con luz LED integrada. Envío a domicilio.`,
};

export default function Page() {
  return <CityLanding cityKey="madrid" />;
}
