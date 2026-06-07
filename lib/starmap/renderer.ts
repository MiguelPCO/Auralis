// lib/starmap/renderer.ts
import { STARS } from "./stars";
import { raDecToAltAz, project } from "./astronomy";
import type { CustomSkyConfig, PlottedStar } from "@/types/configurator";

type StyleConfig = {
  bg: string;
  starColor: string;
  gridColor: string;
  textColor: string;
  constellationColor: string;
  showGrid: boolean;
  showConstellations: boolean;
};

const STYLE_MAP: Record<CustomSkyConfig["style"], StyleConfig> = {
  minimal: {
    bg: "#050608",
    starColor: "#f4f1e8",
    gridColor: "rgba(185,189,198,0.06)",
    textColor: "#b9bdc6",
    constellationColor: "rgba(185,189,198,0.15)",
    showGrid: true,
    showConstellations: false,
  },
  deep: {
    bg: "#0b1020",
    starColor: "#f4f1e8",
    gridColor: "rgba(103,199,212,0.08)",
    textColor: "#67c7d4",
    constellationColor: "rgba(103,199,212,0.2)",
    showGrid: true,
    showConstellations: true,
  },
  lunar: {
    bg: "#0d0d0f",
    starColor: "#e8dfcc",
    gridColor: "rgba(232,223,204,0.05)",
    textColor: "#b9bdc6",
    constellationColor: "rgba(232,223,204,0.12)",
    showGrid: false,
    showConstellations: false,
  },
  constellation: {
    bg: "#050608",
    starColor: "#d8a84f",
    gridColor: "rgba(216,168,79,0.06)",
    textColor: "#d8a84f",
    constellationColor: "rgba(216,168,79,0.3)",
    showGrid: true,
    showConstellations: true,
  },
};

function starRadius(mag: number): number {
  // Brighter stars (lower mag) → larger radius
  // mag range roughly -1.5 to 6
  const normalized = Math.max(0, Math.min(1, (6 - mag) / 7.5));
  return 0.5 + normalized * 3;
}

function starOpacity(mag: number): number {
  const normalized = Math.max(0, Math.min(1, (6 - mag) / 7.5));
  return 0.3 + normalized * 0.7;
}

export function renderStarMap(config: CustomSkyConfig): string {
  const style = STYLE_MAP[config.style];
  const size = 500; // SVG viewport size

  // Parse date+time
  const [year, month, day] = config.date.split("-").map(Number);
  const [hours, minutes] = config.time.split(":").map(Number);
  const date = new Date(
    Date.UTC(year, month - 1, day, hours, minutes, 0)
  );

  // Plot above-horizon stars
  const plotted: (PlottedStar & { x: number; y: number })[] = [];
  for (const star of STARS) {
    const { alt, az } = raDecToAltAz(star.ra, star.dec, config.lat, config.lon, date);
    const pt = project(alt, az);
    if (!pt) continue;
    plotted.push({
      x: pt.x * size,
      y: pt.y * size,
      r: starRadius(star.mag),
      opacity: starOpacity(star.mag),
      name: star.name,
    });
  }

  // Build SVG parts
  const parts: string[] = [];

  // Background
  parts.push(`<rect width="${size}" height="${size}" fill="${style.bg}"/>`);

  // Circular clip region (hemisphere)
  parts.push(`<defs>
    <clipPath id="hemisphere">
      <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 10}"/>
    </clipPath>
  </defs>`);

  // Grid circles (altitude rings) — 30°, 60° horizons
  if (style.showGrid) {
    for (const altDeg of [0, 30, 60]) {
      const pt0 = project(altDeg, 0);
      const pt180 = project(altDeg, 180);
      if (!pt0 || !pt180) continue;
      // Radius = distance from center to point at this altitude, az=0
      const r = Math.abs(size / 2 - pt0.y * size);
      parts.push(
        `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${style.gridColor}" stroke-width="0.5" clip-path="url(#hemisphere)"/>`
      );
    }
    // Cardinal direction marks
    const cardinals = [
      { label: "N", az: 0 },
      { label: "E", az: 90 },
      { label: "S", az: 180 },
      { label: "O", az: 270 },
    ];
    for (const { label, az } of cardinals) {
      const pt = project(0, az);
      if (!pt) continue;
      const x = pt.x * size;
      const y = pt.y * size;
      parts.push(
        `<text x="${x}" y="${y}" fill="${style.textColor}" font-size="10" font-family="monospace" text-anchor="middle" dominant-baseline="middle" opacity="0.5">${label}</text>`
      );
    }
  }

  // Star dots
  const starsGroup = plotted
    .map(
      (s) =>
        `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${s.r.toFixed(1)}" fill="${style.starColor}" opacity="${s.opacity.toFixed(2)}"/>`
    )
    .join("");
  parts.push(`<g clip-path="url(#hemisphere)">${starsGroup}</g>`);

  // Star name labels for bright named stars (mag < 1.5)
  if (config.style === "constellation") {
    const nameLabels = plotted
      .filter((s) => s.name && s.r > 2)
      .slice(0, 15)
      .map(
        (s) =>
          `<text x="${(s.x + 5).toFixed(1)}" y="${(s.y - 3).toFixed(1)}" fill="${style.textColor}" font-size="7" font-family="monospace" opacity="0.6">${s.name}</text>`
      )
      .join("");
    if (nameLabels) {
      parts.push(`<g clip-path="url(#hemisphere)">${nameLabels}</g>`);
    }
  }

  // Outer ring border
  parts.push(
    `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 10}" fill="none" stroke="${style.gridColor}" stroke-width="1"/>`
  );

  // Text overlay (city + date)
  if (config.showText) {
    const textY = size - 36;
    if (config.textLine1) {
      parts.push(
        `<text x="${size / 2}" y="${textY}" fill="${style.textColor}" font-size="11" font-family="serif" text-anchor="middle" opacity="0.9" letter-spacing="2">${escSvg(config.textLine1)}</text>`
      );
    }
    if (config.textLine2) {
      parts.push(
        `<text x="${size / 2}" y="${textY + 16}" fill="${style.textColor}" font-size="9" font-family="monospace" text-anchor="middle" opacity="0.5" letter-spacing="1">${escSvg(config.textLine2)}</text>`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="border-radius:50%;display:block;">${parts.join("")}</svg>`;
}

function escSvg(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
