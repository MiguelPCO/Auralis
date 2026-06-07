// app/arte-mural-luminoso-bilbao/page.tsx
import type { Metadata } from "next";
import { CityLanding } from "@/components/sections/CityLanding"
import { CITIES } from "@/lib/cities";

export const metadata: Metadata = {
  title: `Arte mural luminoso en ${CITIES.bilbao.name} — AURALIS`,
  description: `Cuadros retroiluminados personalizados en ${CITIES.bilbao.name}. Mapas estelares y arte mural con luz LED integrada. Envío a domicilio.`,
};

export default function Page() {
  return <CityLanding cityKey="bilbao" />;
}
