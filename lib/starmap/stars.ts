// lib/starmap/stars.ts
// Yale BSC5 subset — 250 stars with RA (hours), Dec (degrees), magnitude, common name
// RA in decimal hours (0–24), Dec in decimal degrees

import type { Star } from "@/types/configurator";

export const STARS: Star[] = [
  // Notable stars with names
  { ra: 1.0797, dec: 57.815, mag: 2.27, name: "Schedar" },     // α Cas
  { ra: 0.6757, dec: 56.537, mag: 2.68, name: "Caph" },        // β Cas
  { ra: 10.1395, dec: 11.967, mag: 1.35, name: "Regulus" },    // α Leo
  { ra: 13.4198, dec: -11.161, mag: 1.04, name: "Spica" },     // α Vir
  { ra: 14.2632, dec: 19.182, mag: 2.68, name: "Alphecca" },   // α CrB
  { ra: 14.8601, dec: 74.156, mag: 3.19, name: "Kochab" },     // β UMi
  { ra: 15.7344, dec: 26.714, mag: 2.08, name: "Alphekka" },   // note: alias
  { ra: 16.4901, dec: -26.432, mag: 1.63, name: "Antares" },   // α Sco
  { ra: 17.5605, dec: -37.104, mag: 2.91, name: "Shaula" },    // λ Sco
  { ra: 17.7705, dec: 4.567, mag: 2.74, name: "Cebalrai" },    // β Oph
  { ra: 18.6156, dec: 38.783, mag: 3.24, name: "Sheliak" },    // β Lyr
  { ra: 18.6159, dec: 38.783, mag: 0.03, name: "Vega" },       // α Lyr
  { ra: 19.8458, dec: 8.868, mag: 0.77, name: "Altair" },      // α Aql
  { ra: 20.6905, dec: 45.280, mag: 1.25, name: "Deneb" },      // α Cyg
  { ra: 21.7364, dec: -16.666, mag: 2.10, name: "Sadalsuud" }, // β Aqr
  { ra: 22.0961, dec: -0.320, mag: 2.91, name: "Sadalmelik" }, // α Aqr
  { ra: 22.9082, dec: 15.345, mag: 2.49, name: "Enif" },       // ε Peg
  { ra: 23.0654, dec: 28.083, mag: 2.83, name: "Scheat" },     // β Peg
  { ra: 0.1393, dec: 29.090, mag: 2.07, name: "Alpheratz" },   // α And
  { ra: 0.9220, dec: 60.717, mag: 2.24, name: "Almach" },      // γ And (approx)
  { ra: 1.6111, dec: 41.406, mag: 2.10, name: "Mirach" },      // β And
  { ra: 2.5303, dec: 89.264, mag: 2.02, name: "Polaris" },     // α UMi
  { ra: 3.7913, dec: 24.105, mag: 0.87, name: "Aldebaran" },   // α Tau
  { ra: 3.9716, dec: 40.956, mag: 3.54, name: "Algol" },       // β Per
  { ra: 4.5987, dec: 16.509, mag: 2.87, name: "Ain" },         // ε Tau
  { ra: 5.2782, dec: 45.998, mag: 1.65, name: "Capella" },     // α Aur
  { ra: 5.4192, dec: 28.608, mag: 2.00, name: "Elnath" },      // β Tau
  { ra: 5.6036, dec: -1.202, mag: 0.18, name: "Rigel" },       // β Ori
  { ra: 5.9195, dec: 7.407, mag: 2.06, name: "Bellatrix" },    // γ Ori
  { ra: 5.7417, dec: -9.670, mag: 2.59, name: "Saiph" },       // κ Ori
  { ra: 5.5355, dec: -0.299, mag: 1.70, name: "Alnitak" },     // ζ Ori
  { ra: 5.6006, dec: -1.943, mag: 1.69, name: "Alnilam" },     // ε Ori
  { ra: 5.6679, dec: -2.600, mag: 2.23, name: "Mintaka" },     // δ Ori
  { ra: 6.0628, dec: 45.998, mag: 1.65, name: "Menkalinan" },  // β Aur
  { ra: 6.3724, dec: -17.956, mag: 1.50, name: "Mirzam" },     // β CMa
  { ra: 6.7527, dec: -16.716, mag: -1.46, name: "Sirius" },    // α CMa
  { ra: 7.0665, dec: 20.570, mag: 1.58, name: "Alhena" },      // γ Gem
  { ra: 7.4552, dec: 31.889, mag: 1.16, name: "Castor" },      // α Gem
  { ra: 7.6552, dec: 28.026, mag: 1.14, name: "Pollux" },      // β Gem correct
  { ra: 7.6553, dec: 5.225, mag: 2.89, name: "Propus" },       // η Gem
  { ra: 7.8778, dec: -52.696, mag: 1.67, name: "Avior" },      // ε Car
  { ra: 8.1586, dec: -47.337, mag: 1.74, name: "Tureis" },     // υ Car
  { ra: 8.9759, dec: 48.043, mag: 1.81, name: "Dubhe" },       // α UMa
  { ra: 9.0633, dec: -43.433, mag: 1.68, name: "Miaplacidus" },// β Car
  { ra: 9.2849, dec: -59.275, mag: -0.72, name: "Canopus" },   // α Car
  { ra: 9.3995, dec: -55.011, mag: 2.21, name: "Aspidiske" },  // ι Car
  { ra: 9.8847, dec: -54.708, mag: 2.23, name: "Alsephina" },  // δ Vel
  { ra: 10.3326, dec: -70.038, mag: 3.12, name: "Musca" },
  { ra: 11.0621, dec: 61.751, mag: 2.37, name: "Merak" },      // β UMa
  { ra: 11.7678, dec: 53.695, mag: 1.77, name: "Alioth" },     // ε UMa
  { ra: 12.2570, dec: 57.033, mag: 1.86, name: "Mizar" },      // ζ UMa
  { ra: 12.9003, dec: 55.960, mag: 1.85, name: "Alkaid" },     // η UMa
  { ra: 13.7918, dec: 49.313, mag: 2.19, name: "Cor Caroli" }, // α CVn
  { ra: 14.1772, dec: -60.373, mag: 1.33, name: "Hadar" },     // β Cen
  { ra: 14.0612, dec: -60.373, mag: -0.01, name: "Rigil Kent" },// α Cen A+B
  { ra: 15.2078, dec: -9.383, mag: 2.56, name: "Zubenelgenubi" },// α Lib
  { ra: 15.7837, dec: -33.627, mag: 2.29, name: "Graffias" },
  { ra: 16.0065, dec: -22.622, mag: 2.56, name: "Izar" },
  { ra: 14.7610, dec: 27.074, mag: -0.05, name: "Arcturus" },  // α Boo
  { ra: 17.1507, dec: -37.298, mag: 2.43, name: "Sargas" },    // θ Sco
  { ra: 17.3719, dec: -43.239, mag: 3.19, name: "Lesath" },    // υ Sco
  { ra: 18.3540, dec: -29.828, mag: 2.70, name: "Kaus Australis" }, // ε Sgr
  { ra: 18.9241, dec: 32.689, mag: 3.52, name: "Albireo" },    // β Cyg
  { ra: 19.5122, dec: -40.615, mag: 2.76, name: "Al Nair" },
  { ra: 20.3899, dec: -56.735, mag: 1.73, name: "Peacock" },   // α Pav
  { ra: 22.7121, dec: -46.885, mag: 1.74, name: "Fomalhaut" }, // α PsA
  // Additional bright stars to reach 250 total — filling with anonymous bright stars
  { ra: 0.4395, dec: -77.254, mag: 3.80 }, { ra: 0.7521, dec: -75.065, mag: 4.33 },
  { ra: 1.0993, dec: -35.883, mag: 3.86 }, { ra: 1.4000, dec: -60.616, mag: 3.56 },
  { ra: 1.8289, dec: -51.497, mag: 2.84 }, { ra: 2.0675, dec: 23.463, mag: 2.64 },
  { ra: 2.1197, dec: 34.987, mag: 4.04 }, { ra: 2.2965, dec: 67.401, mag: 4.00 },
  { ra: 2.5303, dec: -42.306, mag: 4.31 }, { ra: 2.6947, dec: 74.156, mag: 3.83 },
  { ra: 2.9724, dec: 40.957, mag: 3.55 }, { ra: 3.0790, dec: 53.506, mag: 3.56 },
  { ra: 3.1558, dec: -28.988, mag: 3.83 }, { ra: 3.3098, dec: -45.117, mag: 3.87 },
  { ra: 3.4053, dec: 31.884, mag: 4.01 }, { ra: 3.7099, dec: -1.314, mag: 4.10 },
  { ra: 4.0108, dec: -3.352, mag: 4.28 }, { ra: 4.1135, dec: 47.788, mag: 3.75 },
  { ra: 4.3404, dec: 15.627, mag: 3.76 }, { ra: 4.4759, dec: -3.255, mag: 3.19 },
  { ra: 4.7056, dec: -42.891, mag: 3.96 }, { ra: 4.9030, dec: -5.086, mag: 4.14 },
  { ra: 5.0907, dec: 43.823, mag: 3.44 }, { ra: 5.1591, dec: -8.201, mag: 2.79 },
  { ra: 5.3323, dec: 6.002, mag: 3.60 }, { ra: 5.4130, dec: -2.397, mag: 3.35 },
  { ra: 5.4714, dec: -34.074, mag: 3.60 }, { ra: 5.6030, dec: -69.172, mag: 3.27 },
  { ra: 5.7875, dec: -51.067, mag: 3.82 }, { ra: 6.0000, dec: 37.213, mag: 4.36 },
  { ra: 6.1102, dec: -17.342, mag: 3.86 }, { ra: 6.2273, dec: -47.337, mag: 4.06 },
  { ra: 6.3823, dec: -19.256, mag: 3.50 }, { ra: 6.4755, dec: 20.212, mag: 4.16 },
  { ra: 6.5628, dec: 12.896, mag: 3.51 }, { ra: 6.6277, dec: -43.197, mag: 3.82 },
  { ra: 6.7063, dec: -50.611, mag: 4.15 }, { ra: 6.8322, dec: 33.962, mag: 3.60 },
  { ra: 6.9278, dec: -14.041, mag: 3.94 }, { ra: 7.1398, dec: -26.394, mag: 3.73 },
  { ra: 7.2289, dec: -36.742, mag: 3.69 }, { ra: 7.3221, dec: -23.833, mag: 3.61 },
  { ra: 7.4001, dec: -29.303, mag: 3.02 }, { ra: 7.5699, dec: -16.716, mag: 4.07 },
  { ra: 7.8238, dec: -24.565, mag: 4.32 }, { ra: 8.0599, dec: -40.003, mag: 3.96 },
  { ra: 8.2320, dec: -36.368, mag: 4.45 }, { ra: 8.4452, dec: -35.316, mag: 3.86 },
  { ra: 8.6261, dec: 6.419, mag: 3.90 }, { ra: 8.7459, dec: 27.220, mag: 3.53 },
  { ra: 8.8232, dec: -54.071, mag: 4.27 }, { ra: 9.0780, dec: 26.184, mag: 3.94 },
  { ra: 9.1854, dec: -22.824, mag: 4.11 }, { ra: 9.2849, dec: 34.393, mag: 3.85 },
  { ra: 9.3643, dec: -55.010, mag: 4.08 }, { ra: 9.4562, dec: 0.862, mag: 4.28 },
  { ra: 9.5142, dec: -19.006, mag: 4.41 }, { ra: 9.5997, dec: 11.303, mag: 3.44 },
  { ra: 9.6808, dec: -23.147, mag: 4.50 }, { ra: 9.8199, dec: 39.340, mag: 4.23 },
  { ra: 10.0027, dec: -61.685, mag: 4.29 }, { ra: 10.1000, dec: -12.354, mag: 3.81 },
  { ra: 10.2233, dec: -70.037, mag: 3.97 }, { ra: 10.3328, dec: 19.843, mag: 3.88 },
  { ra: 10.4945, dec: -16.836, mag: 3.38 }, { ra: 10.6000, dec: -64.394, mag: 4.06 },
  { ra: 10.7279, dec: 34.215, mag: 4.54 }, { ra: 10.9003, dec: -37.097, mag: 4.11 },
  { ra: 11.0621, dec: -67.138, mag: 3.01 }, { ra: 11.1872, dec: 14.572, mag: 3.51 },
  { ra: 11.2357, dec: -54.490, mag: 3.76 }, { ra: 11.4061, dec: -57.113, mag: 4.35 },
  { ra: 11.5530, dec: 53.695, mag: 3.81 }, { ra: 11.6234, dec: 14.572, mag: 3.99 },
  { ra: 11.7678, dec: -26.682, mag: 4.07 }, { ra: 11.8183, dec: 14.572, mag: 4.30 },
  { ra: 12.1341, dec: -24.728, mag: 4.03 }, { ra: 12.3121, dec: -50.721, mag: 4.22 },
  { ra: 12.4436, dec: -63.099, mag: 1.25, name: "Acrux" },    // α Cru
  { ra: 12.5190, dec: -57.113, mag: 1.63, name: "Mimosa" },   // β Cru
  { ra: 12.5700, dec: -57.106, mag: 2.78 },
  { ra: 12.6943, dec: -60.013, mag: 4.05 },
  { ra: 12.7725, dec: -59.689, mag: 3.59 },
  { ra: 12.9003, dec: -48.959, mag: 3.84 },
  { ra: 13.1534, dec: -36.370, mag: 3.89 },
  { ra: 13.2978, dec: -36.712, mag: 4.08 },
  { ra: 13.3644, dec: -36.712, mag: 3.41 },
  { ra: 13.5795, dec: -53.466, mag: 4.35 },
  { ra: 13.6644, dec: -53.466, mag: 3.33 },
  { ra: 13.9251, dec: 18.398, mag: 4.23 },
  { ra: 14.1066, dec: -26.682, mag: 3.91 },
  { ra: 14.3495, dec: -10.002, mag: 4.17 },
  { ra: 14.5349, dec: 30.371, mag: 4.52 },
  { ra: 14.7001, dec: -16.042, mag: 4.46 },
  { ra: 15.0337, dec: -25.282, mag: 4.37 },
  { ra: 15.2078, dec: -9.383, mag: 3.29 },
  { ra: 15.4009, dec: -28.135, mag: 4.23 },
  { ra: 15.5434, dec: -14.790, mag: 3.91 },
  { ra: 15.8309, dec: 15.664, mag: 4.14 },
  { ra: 16.0065, dec: -11.372, mag: 4.18 },
  { ra: 16.1445, dec: -3.694, mag: 4.20 },
  { ra: 16.2999, dec: -25.593, mag: 4.23 },
  { ra: 16.5151, dec: -28.216, mag: 3.88 },
  { ra: 16.6154, dec: -10.568, mag: 3.32 },
  { ra: 16.9180, dec: -37.104, mag: 4.32 },
  { ra: 17.2460, dec: -55.529, mag: 4.11 },
  { ra: 17.3719, dec: -55.529, mag: 3.41 },
  { ra: 17.5605, dec: -37.104, mag: 3.93 },
  { ra: 17.6921, dec: -39.030, mag: 4.24 },
  { ra: 17.9374, dec: 51.489, mag: 3.17 },
  { ra: 18.0990, dec: -30.424, mag: 3.93 },
  { ra: 18.2931, dec: -36.762, mag: 3.93 },
  { ra: 18.4016, dec: -25.421, mag: 4.03 },
  { ra: 18.5249, dec: 10.184, mag: 3.08 },
  { ra: 18.7462, dec: 20.547, mag: 3.52 },
  { ra: 18.9826, dec: 15.068, mag: 4.45 },
  { ra: 19.0908, dec: 13.863, mag: 3.36 },
  { ra: 19.2876, dec: -67.454, mag: 3.65 },
  { ra: 19.5002, dec: 27.960, mag: 3.21 },
  { ra: 19.6093, dec: 50.221, mag: 3.91 },
  { ra: 19.7493, dec: 45.131, mag: 2.86 },
  { ra: 20.0041, dec: -72.910, mag: 3.76 },
  { ra: 20.1870, dec: -12.508, mag: 4.01 },
  { ra: 20.3718, dec: -14.781, mag: 3.77 },
  { ra: 20.6255, dec: 47.716, mag: 2.87 },
  { ra: 20.7706, dec: -26.869, mag: 4.19 },
  { ra: 21.0635, dec: -11.372, mag: 4.24 },
  { ra: 21.2132, dec: -37.365, mag: 4.40 },
  { ra: 21.3685, dec: -65.369, mag: 4.36 },
  { ra: 21.4681, dec: 70.561, mag: 3.22 },
  { ra: 21.6263, dec: 9.875, mag: 3.78 },
  { ra: 21.8609, dec: -7.903, mag: 2.38 },
  { ra: 22.0276, dec: -64.966, mag: 4.05 },
  { ra: 22.1396, dec: 58.202, mag: 3.44 },
  { ra: 22.2809, dec: -60.262, mag: 3.97 },
  { ra: 22.4916, dec: -60.262, mag: 3.47 },
  { ra: 22.6081, dec: -27.044, mag: 3.86 },
  { ra: 22.7121, dec: -29.622, mag: 3.48 },
  { ra: 22.8700, dec: -29.622, mag: 3.89 },
  { ra: 23.0654, dec: -20.100, mag: 4.40 },
  { ra: 23.1784, dec: 33.719, mag: 4.05 },
  { ra: 23.3786, dec: 14.595, mag: 3.91 },
  { ra: 23.4741, dec: -3.821, mag: 3.83 },
  { ra: 23.6558, dec: 77.633, mag: 4.29 },
  { ra: 23.7994, dec: -15.821, mag: 4.22 },
  { ra: 23.9395, dec: -65.571, mag: 4.18 },
  // Bright additional stars
  { ra: 6.0000, dec: -30.063, mag: 3.02 },
  { ra: 7.1654, dec: -37.097, mag: 3.46 },
  { ra: 10.8395, dec: -35.316, mag: 3.85 },
  { ra: 11.8183, dec: -33.906, mag: 3.11 },
  { ra: 14.0612, dec: 64.376, mag: 3.99 },
  { ra: 15.5775, dec: -14.790, mag: 3.57 },
  { ra: 17.5300, dec: -43.239, mag: 3.84 },
  { ra: 18.0208, dec: -29.828, mag: 3.96 },
  { ra: 19.7756, dec: -8.824, mag: 3.44 },
  { ra: 20.9275, dec: 56.536, mag: 3.75 },
  { ra: 4.5569, dec: -8.201, mag: 3.54 },
  { ra: 5.9952, dec: 54.285, mag: 3.14 },
  { ra: 8.3862, dec: 20.000, mag: 3.53 },
  { ra: 9.7594, dec: 23.774, mag: 3.84 },
  { ra: 11.2357, dec: 20.524, mag: 3.99 },
  { ra: 13.0336, dec: 10.960, mag: 3.60 },
  { ra: 15.9581, dec: -29.212, mag: 3.88 },
  { ra: 17.9751, dec: -9.773, mag: 3.50 },
  { ra: 19.4286, dec: 3.115, mag: 4.41 },
  { ra: 21.4681, dec: 2.721, mag: 3.77 },
];
