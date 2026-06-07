// __tests__/lib/starmap/astronomy.test.ts
import { describe, it, expect } from "vitest";
import { julianDay, greenwichMST, raDecToAltAz, project } from "@/lib/starmap/astronomy";

describe("julianDay", () => {
  it("computes J2000.0 epoch correctly", () => {
    const j2000 = new Date("2000-01-01T12:00:00Z");
    expect(julianDay(j2000)).toBeCloseTo(2451545.0, 1);
  });

  it("computes modern date JDN reasonably", () => {
    const date = new Date("2024-06-15T00:00:00Z");
    const jd = julianDay(date);
    expect(jd).toBeGreaterThan(2460000);
    expect(jd).toBeLessThan(2470000);
  });
});

describe("raDecToAltAz", () => {
  it("Polaris near north pole is always high altitude from European latitudes", () => {
    const date = new Date("2024-01-15T22:00:00Z");
    // Polaris: RA ~2.53h, Dec ~89.26°
    const { alt } = raDecToAltAz(2.53, 89.26, 40.0, 0, date);
    // At lat 40°N, Polaris altitude ≈ 40°
    expect(alt).toBeGreaterThan(35);
    expect(alt).toBeLessThan(50);
  });

  it("returns altitude in range -90 to 90", () => {
    const date = new Date("2024-06-15T00:00:00Z");
    const { alt } = raDecToAltAz(18.6, 38.78, 40, -3.7, date);
    expect(alt).toBeGreaterThanOrEqual(-90);
    expect(alt).toBeLessThanOrEqual(90);
  });
});

describe("project", () => {
  it("returns null for below-horizon stars", () => {
    expect(project(-10, 180)).toBeNull();
  });

  it("zenith maps to center", () => {
    const pt = project(90, 0);
    expect(pt).not.toBeNull();
    expect(pt!.x).toBeCloseTo(0.5, 3);
    expect(pt!.y).toBeCloseTo(0.5, 3);
  });

  it("horizon star is near edge", () => {
    const pt = project(0, 0);
    expect(pt).not.toBeNull();
    // At alt=0, r = 0.5 * 1 / (1+0) = 0.5, az=0 → north → x=0.5, y=0.5-0.5=0
    expect(pt!.x).toBeCloseTo(0.5, 3);
    expect(pt!.y).toBeCloseTo(0.0, 3);
  });
});
