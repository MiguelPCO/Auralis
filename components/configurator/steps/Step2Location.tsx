"use client";
import { useState } from "react";
import type { CustomSkyConfig } from "@/types/configurator";

interface StepProps {
  config: CustomSkyConfig;
  onChange: (updates: Partial<CustomSkyConfig>) => void;
}

const PRESET_CITIES = [
  { name: "Madrid", lat: 40.4168, lon: -3.7038 },
  { name: "Barcelona", lat: 41.3851, lon: 2.1734 },
  { name: "Valencia", lat: 39.4699, lon: -0.3763 },
  { name: "Sevilla", lat: 37.3891, lon: -5.9845 },
  { name: "Bilbao", lat: 43.2627, lon: -2.9253 },
  { name: "Londres", lat: 51.5074, lon: -0.1278 },
  { name: "París", lat: 48.8566, lon: 2.3522 },
  { name: "Nueva York", lat: 40.7128, lon: -74.006 },
];

export function Step2Location({ config, onChange }: StepProps) {
  const [search, setSearch] = useState("");
  const filtered = PRESET_CITIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Buscar ciudad..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-[var(--color-graphite-matter)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-star-white)] text-sm placeholder:text-[var(--color-lunar-silver)] placeholder:opacity-50 focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors"
      />
      <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
        {filtered.map((city) => (
          <button
            key={city.name}
            onClick={() =>
              onChange({ cityName: city.name, lat: city.lat, lon: city.lon })
            }
            className={`px-3 py-2 rounded-lg text-sm text-left transition-all duration-200 border ${
              config.cityName === city.name
                ? "border-[var(--color-supernova-gold)] bg-[rgba(216,168,79,0.1)] text-[var(--color-supernova-gold)]"
                : "border-[var(--color-border)] text-[var(--color-lunar-silver)] hover:border-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)]"
            }`}
          >
            {city.name}
          </button>
        ))}
      </div>
      <p
        className="text-[10px] text-[var(--color-lunar-silver)] opacity-50"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {config.lat.toFixed(4)}° N · {Math.abs(config.lon).toFixed(4)}°{" "}
        {config.lon >= 0 ? "E" : "O"}
      </p>
    </div>
  );
}
