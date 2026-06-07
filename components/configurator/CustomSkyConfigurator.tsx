// components/configurator/CustomSkyConfigurator.tsx
"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Step1Date } from "./steps/Step1Date";
import { Step2Location } from "./steps/Step2Location";
import { Step3Style } from "./steps/Step3Style";
import { Step4Text } from "./steps/Step4Text";
import { Step5Frame } from "./steps/Step5Frame";
import { Step6Size } from "./steps/Step6Size";
import { Step7Preview } from "./steps/Step7Preview";
import { StarMapPreview } from "./StarMapPreview";
import type { CustomSkyConfig } from "@/types/configurator";

const DEFAULT_CONFIG: CustomSkyConfig = {
  date: new Date().toISOString().split("T")[0],
  time: "22:00",
  lat: 40.4168,
  lon: -3.7038,
  cityName: "Madrid",
  style: "minimal",
  showText: true,
  textLine1: "Madrid",
  textLine2: "40.4168° N · 3.7038° O",
  frame: "obsidian-black",
  size: "m",
  lightTemp: "3000",
};

const STEPS = [
  { label: "Fecha", component: Step1Date },
  { label: "Lugar", component: Step2Location },
  { label: "Estilo", component: Step3Style },
  { label: "Texto", component: Step4Text },
  { label: "Marco", component: Step5Frame },
  { label: "Tamaño", component: Step6Size },
  { label: "Vista previa", component: Step7Preview },
];

export function CustomSkyConfigurator() {
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<CustomSkyConfig>(DEFAULT_CONFIG);
  const shouldReduce = useReducedMotion();

  const updateConfig = (updates: Partial<CustomSkyConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  const StepComponent = STEPS[step].component;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
      {/* Live preview — left */}
      <div className="order-2 lg:order-1 flex justify-center sticky top-24">
        <div className="w-80 h-80 rounded-full overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
          <StarMapPreview config={config} />
        </div>
      </div>

      {/* Step wizard — right */}
      <div className="order-1 lg:order-2">
        {/* Step indicators */}
        <div className="flex gap-1.5 mb-8">
          {STEPS.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setStep(i)}
              className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                i === step
                  ? "bg-[var(--color-supernova-gold)]"
                  : i < step
                  ? "bg-[var(--color-lunar-silver)] opacity-60"
                  : "bg-[var(--color-border)]"
              }`}
              aria-label={`Paso ${i + 1}: ${s.label}`}
            />
          ))}
        </div>

        <p
          className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-lunar-silver)] mb-2"
          style={{ fontFamily: "var(--font-mono)", opacity: 0.5 }}
        >
          Paso {step + 1} de {STEPS.length}
        </p>
        <h2 className="font-editorial text-3xl text-[var(--color-star-white)] mb-6">
          {STEPS[step].label}
        </h2>

        {/* Animated step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={shouldReduce ? undefined : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduce ? undefined : { opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <StepComponent config={config} onChange={updateConfig} />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="flex-1 py-3 rounded-full border border-[var(--color-border)] text-[var(--color-lunar-silver)] text-sm hover:border-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)] transition-all duration-200"
            >
              ← Atrás
            </button>
          )}
          {step < STEPS.length - 1 && (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="flex-1 py-3 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] text-sm font-medium hover:bg-[#e8b85a] transition-colors duration-200"
            >
              Siguiente →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
