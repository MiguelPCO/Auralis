// types/configurator.ts

export type StarMapStyle = "minimal" | "deep" | "lunar" | "constellation";
export type FrameType = "obsidian-black" | "lunar-silver" | "dark-bronze" | "warm-walnut";
export type SizeType = "table" | "s" | "m" | "l" | "xl";
export type LightTemp = "2700" | "3000" | "4000";

export interface CustomSkyConfig {
  date: string;        // ISO: "2024-02-14"
  time: string;        // "HH:MM"
  lat: number;         // decimal degrees
  lon: number;
  cityName: string;
  style: StarMapStyle;
  showText: boolean;
  textLine1: string;
  textLine2: string;
  frame: FrameType;
  size: SizeType;
  lightTemp: LightTemp;
}

export interface Star {
  ra: number;   // right ascension in decimal hours (0–24)
  dec: number;  // declination in decimal degrees (-90 to +90)
  mag: number;  // apparent magnitude (lower = brighter)
  name?: string;
}

export interface PlottedStar {
  x: number;     // SVG x coordinate (0–1 normalized)
  y: number;     // SVG y coordinate (0–1 normalized)
  r: number;     // radius in SVG units
  opacity: number;
  name?: string;
}
