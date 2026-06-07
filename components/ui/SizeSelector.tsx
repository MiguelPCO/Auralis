// components/ui/SizeSelector.tsx
"use client";

import { cn } from "@/lib/cn";

interface SizeSelectorProps {
  sizes: string[];
  selected: string;
  onChange: (size: string) => void;
}

export function SizeSelector({ sizes, selected, onChange }: SizeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => (
        <button
          key={size}
          onClick={() => onChange(size)}
          className={cn(
            "px-4 py-2 rounded-full text-xs border transition-all duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-supernova-gold)]",
            selected === size
              ? "border-[var(--color-supernova-gold)] bg-[rgba(216,168,79,0.1)] text-[var(--color-supernova-gold)]"
              : "border-[var(--color-border)] text-[var(--color-lunar-silver)] hover:border-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)]"
          )}
          style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}
          aria-pressed={selected === size}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
