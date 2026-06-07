"use client";
import type { CustomSkyConfig } from "@/types/configurator";

interface StepProps {
  config: CustomSkyConfig;
  onChange: (updates: Partial<CustomSkyConfig>) => void;
}

export function Step1Date({ config, onChange }: StepProps) {
  return (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="date"
          className="block text-xs uppercase tracking-[0.18em] text-[var(--color-lunar-silver)] mb-2"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Fecha
        </label>
        <input
          id="date"
          type="date"
          value={config.date}
          onChange={(e) => onChange({ date: e.target.value })}
          className="w-full bg-[var(--color-graphite-matter)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-star-white)] text-sm focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors duration-200"
          style={{ fontFamily: "var(--font-mono)", colorScheme: "dark" }}
        />
      </div>
      <div>
        <label
          htmlFor="time"
          className="block text-xs uppercase tracking-[0.18em] text-[var(--color-lunar-silver)] mb-2"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Hora
        </label>
        <input
          id="time"
          type="time"
          value={config.time}
          onChange={(e) => onChange({ time: e.target.value })}
          className="w-full bg-[var(--color-graphite-matter)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-star-white)] text-sm focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors duration-200"
          style={{ fontFamily: "var(--font-mono)", colorScheme: "dark" }}
        />
      </div>
    </div>
  );
}
