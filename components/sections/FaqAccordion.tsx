// components/sections/FaqAccordion.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/animations";

const FAQ_ITEMS = [
  {
    q: "¿Qué son los cuadros retroiluminados AURALIS?",
    a: "Son piezas de arte mural que combinan impresión de alta resolución con iluminación LED integrada, creando una experiencia visual única en tu espacio.",
  },
  {
    q: "¿Cuánto consume el panel LED?",
    a: "Menos de 12W en el tamaño más grande. Consumo equivalente a una bombilla LED estándar.",
  },
  {
    q: "¿Puedo personalizar cualquier imagen?",
    a: "Sí, con nuestro configurador Custom Sky puedes crear un mapa estelar de cualquier fecha y lugar. Para otras imágenes, contáctanos.",
  },
  {
    q: "¿Cuánto tiempo dura el panel LED?",
    a: "Los paneles LED duran más de 50.000 horas, equivalente a más de 17 años de uso diario de 8 horas.",
  },
  {
    q: "¿Qué temperatura de luz recomendáis?",
    a: "Para espacios cálidos (salón, dormitorio) recomendamos 2700K o 3000K. Para estudios o espacios modernos, 4000K.",
  },
  {
    q: "¿Hacéis envíos internacionales?",
    a: "Sí, enviamos a toda Europa. Los plazos varían según el destino: 3-5 días en España, 5-10 días en Europa.",
  },
  {
    q: "¿Cómo se instala?",
    a: "Cada pieza incluye el sistema de colgado y las instrucciones. La instalación toma menos de 10 minutos y solo requiere un taladro y un enchufe cercano.",
  },
  {
    q: "¿Tenéis garantía?",
    a: "Sí, 3 años de garantía sobre el panel LED y los componentes electrónicos. 2 años sobre la impresión.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shouldReduce = useReducedMotion();

  const toggle = (i: number) => {
    setOpenIndex(i === openIndex ? null : i);
  };

  return (
    <div className="divide-y divide-[var(--color-border)]">
      {FAQ_ITEMS.map((item, i) => (
        <div key={i}>
          <button
            type="button"
            onClick={() => toggle(i)}
            aria-expanded={openIndex === i}
            className="w-full flex items-center justify-between gap-4 py-5 text-left group"
          >
            <span className="text-base font-medium text-[var(--color-star-white)] leading-snug group-hover:text-[var(--color-supernova-gold)] transition-colors duration-200">
              {item.q}
            </span>
            <span
              className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-[var(--color-border)] transition-colors duration-200 group-hover:border-[var(--color-supernova-gold)]"
              aria-hidden="true"
            >
              <motion.svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                animate={
                  shouldReduce
                    ? undefined
                    : { rotate: openIndex === i ? 45 : 0 }
                }
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                style={{ color: "var(--color-supernova-gold)" }}
              >
                <path
                  d="M5 1V9M1 5H9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </button>

          <AnimatePresence initial={false}>
            {openIndex === i && (
              <motion.div
                key="panel"
                initial={shouldReduce ? undefined : { opacity: 0, y: -8 }}
                animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                className="overflow-hidden"
              >
                <p className="pb-5 text-sm text-[var(--color-lunar-silver)] leading-relaxed max-w-2xl">
                  {item.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
