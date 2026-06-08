# AURALIS — Arte Mural Retroiluminado

> Cuadros de arte con luz LED integrada. Mapas estelares, cosmos y naturaleza convertidos en obra mural para interiores premium.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss)
![Shopify](https://img.shields.io/badge/Shopify-Storefront_API-96BF48?style=flat-square&logo=shopify)

---

## Sobre AURALIS

AURALIS fabrica cuadros retroiluminados de edición limitada. Cada pieza combina impresión fine art giclée con panel LED regulable, marco de aluminio anodizado y vidrio antirreflejos de transmitancia 99 %. El resultado es una obra que existe en dos estados: apagada como fotografía, encendida como luz ambiental.

Las colecciones cubren cosmos profundo, mapas lunares, constelaciones, océano bioluminiscente, bosques y tierra nocturna desde la ISS. El servicio Custom Sky genera mapas estelares personalizados para una fecha y coordenadas exactas.

---

## Stack técnico

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16 — App Router, Server Components |
| UI | React 19 + TypeScript 5 (strict) |
| Estilos | Tailwind CSS v4 + PostCSS |
| Animaciones | Framer Motion 12 + GSAP 3 |
| Comercio | Shopify Storefront API + `@shopify/hydrogen-react` |
| Formularios | React Hook Form v7 + Zod v4 |
| Blog | MDX via `next-mdx-remote` + `gray-matter` |
| Notificaciones | Sonner |
| Testing | Vitest + Testing Library + Playwright |
| Deploy | Vercel (SPA rewrites en `vercel.json`) |

---

## Estructura del proyecto

```
auralis/
├── app/
│   ├── page.tsx                        # Home
│   ├── colecciones/
│   │   ├── page.tsx                    # Grid de colecciones
│   │   └── [slug]/page.tsx             # Página por colección (Shopify o local)
│   ├── productos/[slug]/page.tsx       # Ficha de producto (Shopify PDP)
│   ├── personaliza-tu-cielo/           # Configurador Custom Sky
│   ├── inspiracion/                    # Espacios e ideas
│   ├── regalos/                        # Guía de regalos
│   ├── como-funciona/                  # Proceso y tecnología
│   ├── sobre-auralis/                  # Historia de marca
│   ├── materiales/                     # Materiales y calidad
│   ├── para-interioristas/             # Programa trade B2B
│   ├── preguntas-frecuentes/           # FAQ + contacto
│   ├── contacto/                       # Formulario de contacto
│   ├── blog/                           # Blog MDX
│   ├── arte-mural-luminoso-[ciudad]/   # 6 landing pages SEO (Madrid, Barcelona…)
│   ├── envios/                         # Política de envíos
│   ├── garantia/                       # Garantía de producto
│   ├── privacidad/                     # Política de privacidad
│   └── terminos/                       # Términos y condiciones
├── components/
│   ├── configurator/                   # CustomSkyConfigurator
│   ├── layout/                         # Header, Footer, Navigation
│   ├── sections/                       # Hero, CollectionsGrid, HowItWorks…
│   └── ui/                             # EyebrowTag, ScrollReveal, ContactForm…
├── lib/
│   ├── images.ts                       # Manifest de 73 imágenes de marca
│   ├── shopify/                        # Client, queries, tipos Storefront API
│   ├── starmap/                        # Generador de mapas estelares
│   ├── blog.ts                         # Parser MDX
│   ├── cities.ts                       # Datos de ciudades SEO
│   ├── cn.ts                           # Utilidad clsx + tailwind-merge
│   └── animations.ts                   # Variantes Framer Motion
├── content/                            # Posts MDX del blog
├── public/
│   └── img/
│       ├── brand/                      # 73 imágenes de marca (01–73)
│       └── collections/                # 80 imágenes (8 colecciones × 10)
└── types/                              # Tipos globales TypeScript
```

---

## Colecciones

| Slug | Nombre | Temática |
|------|--------|---------|
| `deep-space` | Deep Space | Nebulosas y galaxias lejanas |
| `lunar` | Lunar | Superficie de la luna en detalle |
| `constellation` | Constellation | Mapas estelares de precisión |
| `ocean-light` | Ocean Light | Bioluminiscencia oceánica |
| `forest-glow` | Forest Glow | Bosques al amanecer y anochecer |
| `earth-at-night` | Earth at Night | Tierra nocturna desde la ISS |
| `observatory` | Observatory Series | Colaboración con observatorios |
| `custom-sky` | Custom Sky | Mapa estelar personalizado por fecha y lugar |

---

## Integración Shopify

El proyecto soporta Shopify Storefront API de forma opcional. Si las variables de entorno no están configuradas, todas las páginas cargan datos e imágenes locales sin errores.

```bash
# .env.local
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=tu-tienda.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=tu_token_aqui
```

**Lógica de fallback** en `app/colecciones/[slug]/page.tsx`:

1. Intenta fetch a Shopify Storefront API
2. Si retorna datos reales → renderiza UI Shopify con `ProductGrid`
3. Si retorna `null` (token no configurado o colección inexistente) → renderiza página local con imágenes del manifest
4. Solo devuelve 404 si el slug no existe en `COLLECTION_DATA`

---

## Inicio rápido

```bash
# Clonar
git clone https://github.com/MiguelPCO/Auralis.git
cd Auralis

# Instalar dependencias
npm install

# Variables de entorno (Shopify es opcional)
cp .env.local.example .env.local   # editar con tus valores

# Desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

---

## Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # ESLint

npx vitest              # Tests unitarios
npx playwright test     # Tests E2E
```

---

## Variables de entorno

| Variable | Requerida | Descripción |
|----------|-----------|-------------|
| `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` | No | Dominio Shopify (ej: `auralis.myshopify.com`) |
| `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` | No | Token público Storefront API |
| `RESEND_API_KEY` | No | API key Resend para emails desde `/contacto` |

Sin variables de Shopify el sitio funciona completamente con datos e imágenes locales.

---

## SEO

- `app/sitemap.ts` — sitemap.xml generado dinámicamente
- `app/robots.ts` — robots.txt
- JSON-LD schema (`Organization`, `Product`) en páginas clave
- Open Graph + Twitter Card en cada página
- 6 landing pages por ciudad:

| Ruta | Ciudad |
|------|--------|
| `/arte-mural-luminoso-madrid` | Madrid |
| `/arte-mural-luminoso-barcelona` | Barcelona |
| `/arte-mural-luminoso-valencia` | Valencia |
| `/arte-mural-luminoso-sevilla` | Sevilla |
| `/arte-mural-luminoso-bilbao` | Bilbao |
| `/arte-mural-luminoso-malaga` | Málaga |

---

## Imágenes

El manifest en `lib/images.ts` mapea 73 imágenes de marca con nombres semánticos:

```ts
import { BRAND, COLLECTIONS } from "@/lib/images";

// Marca
BRAND.tripticoLobby       // /img/brand/60-triptico-lobby.png
BRAND.productoEncendido   // /img/brand/07-producto-encendido.png
BRAND.temperaturasLuz     // /img/brand/18-temperaturas-luz.png

// Colecciones — hero + array completo de 10 imágenes
COLLECTIONS["deep-space"].hero   // /img/collections/deep-space/01.png
COLLECTIONS["deep-space"].all    // string[] de 10 paths
```

---

## Deploy

Configurado para Vercel. `vercel.json` incluye rewrite catch-all para SPA routing.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/MiguelPCO/Auralis)

---

## Contacto

**AURALIS Studio** — [hola@auralis.studio](mailto:hola@auralis.studio)

---

*Fabricado a mano en Europa. Cada pieza lleva número de serie y firma del artesano responsable.*
