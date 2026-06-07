// __tests__/lib/starmap/renderer.test.ts
import { describe, it, expect } from "vitest";
import { renderStarMap } from "@/lib/starmap/renderer";
import type { CustomSkyConfig } from "@/types/configurator";

const baseConfig: CustomSkyConfig = {
  date: "2024-06-15",
  time: "22:00",
  lat: 40.4168,
  lon: -3.7038,
  cityName: "Madrid",
  style: "minimal",
  showText: false,
  textLine1: "",
  textLine2: "",
  frame: "obsidian-black",
  size: "m",
  lightTemp: "3000",
};

describe("renderStarMap", () => {
  it("returns a valid SVG string", () => {
    const svg = renderStarMap(baseConfig);
    expect(svg).toContain("<svg");
    expect(svg).toContain("</svg>");
    expect(svg).toContain('xmlns="http://www.w3.org/2000/svg"');
  });

  it("contains star circles", () => {
    const svg = renderStarMap(baseConfig);
    const circleCount = (svg.match(/<circle/g) ?? []).length;
    expect(circleCount).toBeGreaterThan(5);
  });

  it("renders text overlay when showText is true", () => {
    const svg = renderStarMap({
      ...baseConfig,
      showText: true,
      textLine1: "Madrid",
      textLine2: "14.02.2024",
    });
    expect(svg).toContain("Madrid");
    expect(svg).toContain("14.02.2024");
  });

  it("does not render text when showText is false", () => {
    const svg = renderStarMap({ ...baseConfig, showText: false, textLine1: "SECRET" });
    expect(svg).not.toContain("SECRET");
  });

  it("applies correct background color per style", () => {
    const minimal = renderStarMap({ ...baseConfig, style: "minimal" });
    expect(minimal).toContain("#050608");

    const deep = renderStarMap({ ...baseConfig, style: "deep" });
    expect(deep).toContain("#0b1020");
  });

  it("escapes SVG special characters in text", () => {
    const svg = renderStarMap({
      ...baseConfig,
      showText: true,
      textLine1: "Test & <special>",
    });
    expect(svg).toContain("Test &amp; &lt;special&gt;");
    expect(svg).not.toContain("<special>");
  });
});
