// Image manifest — brief number → public path
// Brand images: /img/brand/<slug>.png
// Collections:  /img/collections/<slug>/<nn>.png

export const BRAND = {
  // 1-5: Marca general
  hero:                "/img/brand/01-hero.png",
  arteDespiertaLuz:    "/img/brand/02-arte-despierta-luz.png",
  brandMoodboard:      "/img/brand/03-brand-moodboard.png",
  galeriaAuralis:      "/img/brand/04-galeria-auralis.png",
  editorialCampana:    "/img/brand/05-editorial-campana.png",
  // 6-12: Producto físico
  productoApagado:     "/img/brand/06-producto-apagado.png",
  productoEncendido:   "/img/brand/07-producto-encendido.png",
  vistaLateral:        "/img/brand/08-vista-lateral.png",
  detalleEsquina:      "/img/brand/09-detalle-esquina.png",
  parteTrasera:        "/img/brand/10-parte-trasera.png",
  cableFuente:         "/img/brand/11-cable-fuente.png",
  controlDimmer:       "/img/brand/12-control-dimmer.png",
  // 13-18: Tecnología
  diagramaCapas:       "/img/brand/13-diagrama-capas.png",
  macroMicroperf:      "/img/brand/14-macro-microperforaciones.png",
  luzLamina:           "/img/brand/15-luz-lamina.png",
  difusorOptico:       "/img/brand/16-difusor-optico.png",
  panelLed:            "/img/brand/17-panel-led.png",
  temperaturasLuz:     "/img/brand/18-temperaturas-luz.png",
  // 19-23: Instalación
  instalacionPersona:  "/img/brand/19-instalacion-persona.png",
  sistemaColgado:      "/img/brand/20-sistema-colgado.png",
  plantillaInstalacion:"/img/brand/21-plantilla-instalacion.png",
  cableDiscreto:       "/img/brand/22-cable-discreto.png",
  productoInstalado:   "/img/brand/23-producto-instalado.png",
  // 24-30: Packaging
  cajaCerrada:         "/img/brand/24-caja-cerrada.png",
  cajaAbierta:         "/img/brand/25-caja-abierta.png",
  certificado:         "/img/brand/26-certificado.png",
  manual:              "/img/brand/27-manual.png",
  tarjetaAgradecimiento:"/img/brand/28-tarjeta-agradecimiento.png",
  packagingRegalo:     "/img/brand/29-packaging-regalo.png",
  unboxingCompleto:    "/img/brand/30-unboxing.png",
  // 31-37: Configurador Custom Sky
  configuradorDesktop: "/img/brand/31-configurador-desktop.png",
  configuradorMovil:   "/img/brand/32-configurador-movil.png",
  paseFecha:           "/img/brand/33-paso-fecha.png",
  pasoEstilo:          "/img/brand/34-paso-estilo.png",
  pasoMensaje:         "/img/brand/35-paso-mensaje.png",
  previewOffOn:        "/img/brand/36-preview-off-on.png",
  certificadoPersonalizado:"/img/brand/37-certificado-personalizado.png",
  // 38-45: UI web
  homeDesktop:         "/img/brand/38-home-desktop.png",
  homeMobile:          "/img/brand/39-home-mobile.png",
  paginaColeccion:     "/img/brand/40-pagina-coleccion.png",
  paginaProducto:      "/img/brand/41-pagina-producto.png",
  shopGrid:            "/img/brand/42-shop-grid.png",
  configuradorCustomSky:"/img/brand/43-configurador-custom-sky.png",
  paginaInterioristas: "/img/brand/44-pagina-interioristas.png",
  checkout:            "/img/brand/45-checkout.png",
  // 46-55: Espacios
  salonPremium:        "/img/brand/46-salon-premium.png",
  dormitorio:          "/img/brand/47-dormitorio.png",
  oficinaEstudio:      "/img/brand/48-oficina-estudio.png",
  hotelBoutique:       "/img/brand/49-hotel-boutique.png",
  restauranteLounge:   "/img/brand/50-restaurante-lounge.png",
  spaWellness:         "/img/brand/51-spa-wellness.png",
  recibidor:           "/img/brand/52-recibidor.png",
  pasilloTriptico:     "/img/brand/53-pasillo-triptico.png",
  habitacionInfantil:  "/img/brand/54-habitacion-infantil.png",
  casaMontana:         "/img/brand/55-casa-montana.png",
  // 56-60: B2B
  catalogoProfesional: "/img/brand/56-catalogo-profesional.png",
  materialBoard:       "/img/brand/57-material-board.png",
  proyectoHospitality: "/img/brand/58-proyecto-hospitality.png",
  instalacionProfesional:"/img/brand/59-instalacion-profesional.png",
  tripticoLobby:       "/img/brand/60-triptico-lobby.png",
  // 61-68: Campañas
  campanaOffOn:        "/img/brand/61-campana-off-on.png",
  campanaNightChose:   "/img/brand/62-campana-night-chose.png",
  campanaWindows:      "/img/brand/63-campana-windows.png",
  campanaEditorial:    "/img/brand/64-campana-editorial.png",
  carruselMateriales:  "/img/brand/65-carrusel-materiales.png",
  carruselRegalos:     "/img/brand/66-carrusel-regalos.png",
  carruselColecciones: "/img/brand/67-carrusel-colecciones.png",
  reelVisual:          "/img/brand/68-reel-visual.png",
  // 69-73: SEO/Journal
  queEsCuadro:         "/img/brand/69-que-es-cuadro.png",
  decorarLuzAmbiental: "/img/brand/70-decorar-luz-ambiental.png",
  regalosPersonalizados:"/img/brand/71-regalos-personalizados.png",
  mapasEstelares:      "/img/brand/72-mapas-estelares.png",
  arteMuralDormitorios:"/img/brand/73-arte-mural-dormitorios.png",
} as const;

// Each collection has 10 images: 01–10.png
// First image (01) is used as hero in grids/cards.
export const COLLECTIONS = {
  "deep-space":    { hero: "/img/collections/deep-space/01.png",    all: range(10, "deep-space") },
  "lunar":         { hero: "/img/collections/lunar/01.png",         all: range(10, "lunar") },
  "constellation": { hero: "/img/collections/constellation/01.png", all: range(10, "constellation") },
  "ocean-light":   { hero: "/img/collections/ocean-light/01.png",   all: range(10, "ocean-light") },
  "forest-glow":   { hero: "/img/collections/forest-glow/01.png",   all: range(10, "forest-glow") },
  "earth-at-night":{ hero: "/img/collections/earth-at-night/01.png",all: range(10, "earth-at-night") },
  "observatory":   { hero: "/img/collections/observatory/01.png",   all: range(10, "observatory") },
  "custom-sky":    { hero: "/img/collections/custom-sky/01.png",    all: range(10, "custom-sky") },
} as const;

function range(n: number, slug: string): string[] {
  return Array.from({ length: n }, (_, i) => `/img/collections/${slug}/${String(i + 1).padStart(2, "0")}.png`);
}
