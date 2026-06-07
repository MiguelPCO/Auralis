"use client";
import type { CustomSkyConfig, FrameType } from "@/types/configurator";
import { cn } from "@/lib/cn";

interface StepProps {
  config: CustomSkyConfig;
  onChange: (updates: Partial<CustomSkyConfig>) => void;
}

const FRAMES: { id: FrameType; label: string; color: string }[] = [
  { id: "obsidian-black", label: "Obsidian Black", color: "#0a0b0c" },
  { id: "lunar-silver", label: "Lunar Silver", color: "#b9bdc6" },
  { id: "dark-bronze", label: "Dark Bronze", color: "#4a3020" },
  { id: "warm-walnut", label: "Warm Walnut", color: "#7b4a32" },
];

export function Step5Frame({ config, onChange }: StepProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {FRAMES.map((frame) => (
        <button
          key={frame.id}
          onClick={() => onChange({ frame: frame.id })}
          className={cn(
            "flex flex-col items-center gap-3 p-4 rounded-xl border transition-all duration-200",
            config.frame === frame.id
              ? "border-[var(--color-supernova-gold)] bg-[rgba(216,168,79,0.06)]"
              : "border-[var(--color-border)] hover:border-[var(--color-lunar-silver)]"
          )}
        >
          <div
            className="w-10 h-10 rounded-full border-2"
            style={{
              backgroundColor: frame.color,
              borderColor:
                config.frame === frame.id
                  ? "var(--color-supernova-gold)"
                  : "transparent",
            }}
          />
          <span
            className={cn(
              "text-xs text-center",
              config.frame === frame.id
                ? "text-[var(--color-supernova-gold)]"
                : "text-[var(--color-lunar-silver)]"
            )}
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {frame.label}
          </span>
        </button>
      ))}
    </div>
  );
}
