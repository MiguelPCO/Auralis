// components/ui/FrameSelector.tsx
"use client";

import { cn } from "@/lib/cn";

const FRAMES = [
  { id: "obsidian-black", label: "Obsidian Black", color: "#0a0b0c" },
  { id: "lunar-silver", label: "Lunar Silver", color: "#b9bdc6" },
  { id: "dark-bronze", label: "Dark Bronze", color: "#4a3020" },
  { id: "warm-walnut", label: "Warm Walnut", color: "#7b4a32" },
] as const;

type FrameId = (typeof FRAMES)[number]["id"];

interface FrameSelectorProps {
  selected: FrameId;
  onChange: (frame: FrameId) => void;
}

export function FrameSelector({ selected, onChange }: FrameSelectorProps) {
  return (
    <div className="flex gap-3">
      {FRAMES.map((frame) => (
        <button
          key={frame.id}
          onClick={() => onChange(frame.id)}
          title={frame.label}
          className={cn(
            "w-8 h-8 rounded-full border-2 transition-all duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-supernova-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-space-black)]",
            selected === frame.id
              ? "border-[var(--color-supernova-gold)] scale-110"
              : "border-transparent hover:border-[var(--color-lunar-silver)]"
          )}
          style={{ backgroundColor: frame.color }}
          aria-pressed={selected === frame.id}
          aria-label={frame.label}
        />
      ))}
    </div>
  );
}
