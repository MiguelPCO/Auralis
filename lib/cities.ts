// lib/cities.ts — pure data, no client directive
export const CITIES: Record<string, { name: string; region: string; description: string }> = {
  madrid: {
    name: "Madrid",
    region: "Comunidad de Madrid",
    description:
      "En Madrid, donde el arte forma parte del ADN de la ciudad, los cuadros retroiluminados AURALIS encuentran su hogar natural: galerías, apartamentos de diseño, lofts en Malasaña o salones en La Moraleja.",
  },
  barcelona: {
    name: "Barcelona",
    region: "Cataluña",
    description:
      "Barcelona combina arquitectura modernista y diseño contemporáneo. Los cuadros AURALIS encajan con la estética de los pisos del Eixample, las villas de Pedralbes y los espacios contract de la ciudad.",
  },
  valencia: {
    name: "Valencia",
    region: "Comunitat Valenciana",
    description:
      "La luz mediterránea de Valencia es el contexto perfecto para el arte retroiluminado. En una ciudad de arquitectura blanca y espacios abiertos, la calidez de los paneles AURALIS añade profundidad y carácter.",
  },
  sevilla: {
    name: "Sevilla",
    region: "Andalucía",
    description:
      "El arte siempre ha formado parte de la identidad de Sevilla. Los cuadros AURALIS traen una dimensión contemporánea a los patios andaluces, las casas palaciegas restauradas y los apartamentos del casco histórico.",
  },
  bilbao: {
    name: "Bilbao",
    region: "País Vasco",
    description:
      "Bilbao, la ciudad que se reinventó gracias al arte y el diseño, es el escenario ideal para AURALIS. Desde los pisos modernistas del Ensanche hasta los espacios industriales reconvertidos de la Ría.",
  },
  malaga: {
    name: "Málaga",
    region: "Andalucía",
    description:
      "Málaga ha emergido como uno de los centros culturales más dinámicos de España. Los cuadros AURALIS se integran con naturalidad en los estudios del Soho, los apartamentos de lujo y las villas de la Costa del Sol.",
  },
};
