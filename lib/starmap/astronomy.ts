// lib/starmap/astronomy.ts
// Pure TS astronomical coordinate transforms — no external dependencies

export function julianDay(date: Date): number {
  let Y = date.getUTCFullYear();
  let M = date.getUTCMonth() + 1;
  const D =
    date.getUTCDate() +
    (date.getUTCHours() +
      date.getUTCMinutes() / 60 +
      date.getUTCSeconds() / 3600) /
      24;

  if (M <= 2) {
    Y -= 1;
    M += 12;
  }

  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);

  return (
    Math.floor(365.25 * (Y + 4716)) +
    Math.floor(30.6001 * (M + 1)) +
    D +
    B -
    1524.5
  );
}

export function greenwichMST(date: Date): number {
  const jd = julianDay(date);
  const T = (jd - 2451545.0) / 36525.0;
  let gmst =
    280.46061837 +
    360.98564736629 * (jd - 2451545.0) +
    0.000387933 * T * T -
    (T * T * T) / 38710000;
  gmst = ((gmst % 360) + 360) % 360;
  return gmst;
}

export function localSiderealTime(date: Date, lon: number): number {
  const gmst = greenwichMST(date);
  return ((gmst + lon + 360) % 360);
}

export function raDecToAltAz(
  ra: number,
  dec: number,
  lat: number,
  lon: number,
  date: Date
): { alt: number; az: number } {
  const lst = localSiderealTime(date, lon);
  // RA in hours → degrees
  const raDeg = ra * 15;
  // Hour angle (degrees)
  let ha = lst - raDeg;
  ha = ((ha % 360) + 360) % 360;

  const haRad = (ha * Math.PI) / 180;
  const decRad = (dec * Math.PI) / 180;
  const latRad = (lat * Math.PI) / 180;

  const sinAlt =
    Math.sin(decRad) * Math.sin(latRad) +
    Math.cos(decRad) * Math.cos(latRad) * Math.cos(haRad);
  const alt = (Math.asin(sinAlt) * 180) / Math.PI;

  const cosAz =
    (Math.sin(decRad) - Math.sin((alt * Math.PI) / 180) * Math.sin(latRad)) /
    (Math.cos((alt * Math.PI) / 180) * Math.cos(latRad));
  const clampedCosAz = Math.max(-1, Math.min(1, cosAz));
  let az = (Math.acos(clampedCosAz) * 180) / Math.PI;

  if (Math.sin(haRad) > 0) {
    az = 360 - az;
  }

  return { alt, az };
}

export function project(
  alt: number,
  az: number
): { x: number; y: number } | null {
  if (alt < 0) return null;

  // Stereographic projection
  // alt=90 (zenith) → center (0.5, 0.5)
  // alt=0 (horizon) → edge (r=0.5)
  const r = 0.5 * Math.cos((alt * Math.PI) / 180) / (1 + Math.sin((alt * Math.PI) / 180));
  const azRad = (az * Math.PI) / 180;

  const x = 0.5 + r * Math.sin(azRad);
  const y = 0.5 - r * Math.cos(azRad);

  return { x, y };
}
