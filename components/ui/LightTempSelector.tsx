// components/ui/LightTempSelector.tsx
"use client";

import { cn } from "@/lib/cn";

const TEMPS = [
  { id: "2700", label: "2700K", desc: "Cálida" },
  { id: "3000", label: "3000K", desc: "Neutra cálida" },
  { id: "4000", label: "4000K", desc: "Neutra fría" },
] as const;

type TempId = (typeof TEMPS)[number]["id"];

interface LightTempSelectorProps {
  selected: TempId;
  onChange: (temp: TempId) => void;
}

export function LightTempSelector({ selected, onChange }: LightTempSelectorProps) {
  return (
    <div className="flex gap-2">
      {TEMPS.map((temp) => (
        <button
          key={temp.id}
          onClick={() => onChange(temp.id)}
          className={cn(
            "flex flex-col items-center px-4 py-3 rounded-xl border text-center transition-all duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-supernova-gold)]",
            selected === temp.id
              ? "border-[var(--color-supernova-gold)] bg-[rgba(216,168,79,0.08)]"
              : "border-[var(--color-border)] hover:border-[var(--color-lunar-silver)]"
          )}
          aria-pressed={selected === temp.id}
        >
          <span
            className={cn(
              "text-sm font-medium",
              selected === temp.id
                ? "text-[var(--color-supernova-gold)]"
                : "text-[var(--color-star-white)]"
            )}
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {temp.label}
          </span>
          <span className="text-[10px] text-[var(--color-lunar-silver)] mt-0.5" style={{ opacity: 0.6 }}>
            {temp.desc}
          </span>
        </button>
      ))}
    </div>
  );
}
