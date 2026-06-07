// components/ui/LayersDiagram.tsx
// Server Component — static SVG exploded-view diagram

const LAYERS = [
  {
    label: "Marco",
    sublabel: "Aluminio anodizado",
    strokeColor: "var(--color-supernova-gold)",
    fillColor: "var(--color-supernova-gold)",
    fillOpacity: 0.04,
    strokeOpacity: 1,
    strokeWidth: 1.5,
    hasGlow: false,
  },
  {
    label: "Vidrio",
    sublabel: "Cristal templado 4mm",
    strokeColor: "var(--color-galaxy-cyan)",
    fillColor: "var(--color-galaxy-cyan)",
    fillOpacity: 0.12,
    strokeOpacity: 0.6,
    strokeWidth: 1,
    hasGlow: false,
  },
  {
    label: "Impresión",
    sublabel: "Fine art / backlit film",
    strokeColor: "var(--color-star-white)",
    fillColor: "var(--color-star-white)",
    fillOpacity: 0.07,
    strokeOpacity: 0.5,
    strokeWidth: 1,
    hasGlow: false,
  },
  {
    label: "Difusor",
    sublabel: "Panel acrílico mate",
    strokeColor: "var(--color-lunar-silver)",
    fillColor: "var(--color-lunar-silver)",
    fillOpacity: 0.08,
    strokeOpacity: 0.4,
    strokeWidth: 1,
    hasGlow: false,
  },
  {
    label: "Panel LED",
    sublabel: "CRI 90+ · regulable",
    strokeColor: "var(--color-supernova-gold)",
    fillColor: "var(--color-supernova-gold)",
    fillOpacity: 0.1,
    strokeOpacity: 0.9,
    strokeWidth: 1,
    hasGlow: true,
  },
] as const;

// Geometry constants
const RECT_W = 240;
const RECT_H = 42;
const OFFSET_X = 10; // horizontal shift per layer
const OFFSET_Y = 46; // vertical shift per layer — fills canvas
const START_X = 12;
const START_Y = 8;
const LABEL_X = START_X + RECT_W + (LAYERS.length - 1) * OFFSET_X + 16;

export function LayersDiagram() {
  return (
    <svg
      viewBox="0 0 420 280"
      className="w-full max-w-sm"
      role="img"
      aria-label="Diagrama de capas del cuadro AURALIS: Marco, Vidrio, Impresión, Difusor y Panel LED"
    >
      <defs>
        {/* Glow filter for LED panel */}
        <filter id="led-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Render layers bottom-up so front layer (Marco) is drawn on top */}
      {[...LAYERS].reverse().map((layer, revIdx) => {
        const i = LAYERS.length - 1 - revIdx; // original index (0=Marco, 4=LED)
        const x = START_X + i * OFFSET_X;
        const y = START_Y + i * OFFSET_Y;
        const connectorX1 = x + RECT_W;
        const connectorY = y + RECT_H / 2;
        const connectorX2 = LABEL_X - 4;

        return (
          <g key={layer.label} filter={layer.hasGlow ? "url(#led-glow)" : undefined}>
            {/* Layer rectangle */}
            <rect
              x={x}
              y={y}
              width={RECT_W}
              height={RECT_H}
              rx={3}
              fill={layer.fillColor}
              fillOpacity={layer.fillOpacity}
              stroke={layer.strokeColor}
              strokeOpacity={layer.strokeOpacity}
              strokeWidth={layer.strokeWidth}
            />

            {/* Connector line */}
            <line
              x1={connectorX1}
              y1={connectorY}
              x2={connectorX2}
              y2={connectorY}
              stroke={layer.strokeColor}
              strokeOpacity={0.3}
              strokeWidth={0.75}
              strokeDasharray="3 3"
            />

            {/* Label */}
            <text
              x={LABEL_X}
              y={connectorY - 6}
              fontSize={11}
              fontWeight={500}
              fill={layer.strokeColor}
              fillOpacity={Math.max(layer.strokeOpacity, 0.7)}
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {layer.label}
            </text>
            <text
              x={LABEL_X}
              y={connectorY + 8}
              fontSize={9}
              fill={layer.strokeColor}
              fillOpacity={0.4}
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {layer.sublabel}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
