// app/personaliza-tu-cielo/page.tsx
import type { Metadata } from "next";
import { CustomSkyConfigurator } from "@/components/configurator/CustomSkyConfigurator";
import { EyebrowTag } from "@/components/ui/EyebrowTag";

export const metadata: Metadata = {
  title: "Personaliza tu cielo — Custom Sky AURALIS",
  description:
    "Crea tu mapa estelar personalizado. Elige la fecha, el lugar y el estilo de tu cielo particular.",
};

export default function PersonalizaTuCieloPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
        <div className="text-center mb-16">
          <EyebrowTag accent className="mb-4">
            Custom Sky
          </EyebrowTag>
          <h1
            className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] mt-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            El cielo de una noche{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              importante.
            </em>
          </h1>
          <p className="text-[var(--color-lunar-silver)] text-base mt-4 max-w-lg mx-auto">
            Configura tu pieza en 7 pasos. La vista previa se actualiza en tiempo real.
          </p>
        </div>

        <CustomSkyConfigurator />
      </div>
    </div>
  );
}
