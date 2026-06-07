// components/ui/BeforeAfterSlider.tsx
"use client";

import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";
import { cn } from "@/lib/cn";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  className?: string;
  aspectRatio?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  className,
  aspectRatio = "4/3",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    dragging.current = true;
    updatePosition(e.clientX);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (dragging.current) updatePosition(e.clientX);
    };
    const handleMouseUp = () => {
      dragging.current = false;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [updatePosition]);

  const handleTouchStart = (e: React.TouchEvent) => {
    dragging.current = true;
    updatePosition(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (dragging.current) {
        e.preventDefault();
        updatePosition(e.touches[0].clientX);
      }
    };
    const handleTouchEnd = () => {
      dragging.current = false;
    };
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);
    return () => {
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [updatePosition]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 2));
    if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 2));
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-2xl select-none cursor-col-resize",
        className
      )}
      style={{ aspectRatio }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* AFTER image (ON / full background) */}
      <div className="absolute inset-0">
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          className="object-cover"
          draggable={false}
        />
      </div>

      {/* BEFORE image (OFF) — clipped to left of position */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          className="object-cover"
          draggable={false}
        />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-white/60 pointer-events-none"
        style={{ left: `${position}%` }}
      />

      {/* Drag handle — role=slider for ARIA */}
      <div
        role="slider"
        aria-label="Deslizar para comparar apagado y encendido"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center cursor-col-resize focus-visible:ring-2 focus-visible:ring-[var(--color-supernova-gold)]"
        style={{ left: `${position}%` }}
      >
        <span className="text-white/80 text-xs select-none pointer-events-none">⟺</span>
      </div>

      {/* OFF / ON labels */}
      <span
        className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] text-white/60 pointer-events-none"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        OFF
      </span>
      <span
        className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.2em] text-white/60 pointer-events-none"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        ON
      </span>
    </div>
  );
}
