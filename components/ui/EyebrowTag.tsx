// components/ui/EyebrowTag.tsx
import { cn } from "@/lib/cn";

interface EyebrowTagProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}

export function EyebrowTag({
  children,
  className,
  accent = false,
}: EyebrowTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[10px] uppercase font-medium",
        accent
          ? "bg-[rgba(216,168,79,0.12)] text-[var(--color-supernova-gold)] border border-[rgba(216,168,79,0.2)]"
          : "bg-white/5 text-[var(--color-lunar-silver)] border border-[var(--color-border)]",
        className
      )}
      style={{ letterSpacing: "0.2em", fontFamily: "var(--font-mono)" }}
    >
      {children}
    </span>
  );
}
