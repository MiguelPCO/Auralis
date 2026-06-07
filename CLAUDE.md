# AURALIS — Claude Code Instructions

Premium illuminated wall art brand (cuadros físicos retroiluminados). Spanish UI. Dark premium ecommerce.

**Project dir:** `D:\Miguel\Portfolio\miguel-dev-workspace\webs\claude\auralis`
**Brand docs:** `auralis_universo_md/` — 30 markdown files, full brand universe
**Implementation plan:** `C:\Users\xtrem\.local\bin\auralis-plan-part*.md` (3 parts, 25 tasks)

---

## Tech Stack

- **Next.js 15** App Router — Server Components for data, `'use client'` only for interactivity
- **TypeScript** strict (`"strict": true`, `"noEmit": true`)
- **Tailwind CSS v4** — PostCSS build, `@theme {}` block in `app/globals.css`, NO `tailwind.config.js`
- **Shopify** — `@shopify/hydrogen-react` (CartProvider, ShopifyProvider, useCart)
- **Framer Motion 11** — animations only (no GSAP mixing in same tree)
- **GSAP 3 + ScrollTrigger** — scroll sequences in Hero/sections (isolated, no FM in same component)
- **@phosphor-icons/react** — light weight only
- **React Hook Form + Zod v4** — all forms
- **Sonner** — toasts
- **Vitest + React Testing Library** — unit/integration tests
- **Playwright** — E2E tests
- **Resend** — contact form emails

---

## Git Rules

- Commits show only **Miguel**. NEVER add `Co-Authored-By` trailers.
- Git user: `Miguel` / `xtremzmiguel@gmail.com`

---

## Design System

### Colors (use CSS custom properties — never hardcode hex)

```css
--color-space-black: #050608        /* bg primary */
--color-observatory-navy: #0b1020   /* bg secondary */
--color-graphite-matter: #1a1c20    /* cards, surfaces */
--color-star-white: #f4f1e8         /* text primary */
--color-lunar-silver: #b9bdc6       /* lines, icons, muted */
--color-supernova-gold: #d8a84f     /* CTA, accents, focus ring */
--color-nebula-magenta: #a64d78     /* Deep Space collection accent */
--color-galaxy-cyan: #67c7d4        /* tech/light accent */
--color-deep-violet: #2d1b4e        /* editorial campaigns */
--color-dark-copper: #7b4a32        /* gift/packaging */
--color-warm-ivory: #e8dfcc         /* certificates */
```

Semantic aliases: `--color-background`, `--color-surface`, `--color-card`, `--color-text`, `--color-muted`, `--color-accent`, `--color-border`, `--color-border-subtle`

### Typography

```
--font-editorial: "Cormorant Garamond", Georgia, serif  → headlines, collection names, claims
--font-sans:      "Geist", system-ui, sans-serif         → body, UI, ecommerce
--font-mono:      "JetBrains Mono", monospace            → coordinates, series, tech data
```

**BANNED:** Inter font — never use.

### Rules

- Background: 80% black/navy/graphite. Text accents: 10–15% star-white/silver. Color pop: 5–10% gold/magenta/cyan.
- NO: rainbow gradients, neon gaming RGB, dominant white backgrounds, childlike space aesthetics.
- Always `min-h-[100dvh]` — NEVER `h-screen`.
- Animate ONLY `transform` and `opacity` (GPU-safe). Never animate layout properties (`height`, `width`, `top`, etc.).
- `backdrop-blur` only on `fixed` or `sticky` elements — never on scrolling content.
- Every animated component must call `useReducedMotion()` from Framer Motion.

### Double-bezel card

```css
.card-shell { background: rgba(185,189,198,0.04); border: 1px solid var(--color-border); padding: 0.375rem; border-radius: var(--radius-card); }
.card-inner  { background: var(--color-card); border-radius: var(--radius-card-inner); box-shadow: var(--shadow-inset-highlight); overflow: hidden; }
```

---

## Architecture

### Routing (App Router)

```
/                              → Home
/shop                          → Product listing (ISR revalidate: 60)
/colecciones                   → Collections index
/colecciones/[slug]            → Collection detail
/productos/[slug]              → PDP
/personaliza-tu-cielo          → Custom Sky configurator (7-step wizard)
/como-funciona                 → How it works editorial
/materiales                    → Materials & light
/inspiracion                   → Inspiration gallery
/para-interioristas            → Trade/designer page
/regalos                       → Gifts page
/sobre-auralis                 → About
/preguntas-frecuentes          → FAQ + Contact
/contacto                      → Contact form
/blog                          → Blog listing
/blog/[slug]                   → Blog post (MDX)
/arte-mural-luminoso-[city]    → SEO landing ×6 (madrid, barcelona, valencia, sevilla, bilbao, malaga)
/api/contact                   → POST — Resend email
/sitemap.xml                   → app/sitemap.ts
/robots.txt                    → app/robots.ts
```

### Server vs Client components

- Server Components: all data-fetching pages, static sections, Layout, Footer
- `'use client'`: Header (scroll state), MobileMenu, BeforeAfterSlider, ScrollReveal, Hero (GSAP), configurator steps, CartDrawer, forms

### Key files

```
app/layout.tsx          → fonts, providers, Header, Footer
app/globals.css         → @import tailwindcss + @theme tokens
app/providers.tsx       → ShopifyProvider + CartProvider + CartDrawerContext
lib/cn.ts               → className merge (clsx + tailwind-merge)
lib/shopify/client.ts   → Storefront API fetch (server-side only)
lib/shopify/queries.ts  → GraphQL query strings
lib/shopify/types.ts    → Shopify data types
lib/animations.ts       → Framer Motion variant definitions
lib/blog.ts             → MDX frontmatter reader (gray-matter + next-mdx-remote)
lib/starmap/astronomy.ts→ Julian Day → GMST → LST → Alt/Az coordinate transforms
lib/starmap/renderer.ts → renderStarMap(config): string — returns SVG
lib/starmap/stars.ts    → BSC5 catalog subset (250 stars, RA/Dec/magnitude)
types/configurator.ts   → CustomSkyConfig + Star + PlottedStar interfaces
hooks/useScrollHeader.ts→ Header style on scroll
```

---

## Shopify Integration

- `@shopify/hydrogen-react` — CartProvider + ShopifyProvider in `app/providers.tsx`
- Server-side fetches via `lib/shopify/client.ts` (never in Client Components)
- Shop/Collection pages: ISR `export const revalidate = 60`
- Without Shopify env vars: show empty state + dev notice — build must NOT fail

### Cart Drawer

- `CartDrawerContext` in `app/providers.tsx` — `{ open, openDrawer, closeDrawer }`
- `useCartDrawer()` hook consumed by Header (trigger) and CartDrawer (state)
- Slide-in from right: `initial={{ x: "100%" }}` → `animate={{ x: 0 }}`, ease `[0.16, 1, 0.3, 1]`

---

## Custom Sky Configurator

7-step wizard at `/personaliza-tu-cielo`:

```
Step 1: Date (ISO date picker)
Step 2: Location (city search → lat/lon)
Step 3: Style (minimal | deep | lunar | constellation)
Step 4: Text (2 optional text lines)
Step 5: Frame (obsidian-black | lunar-silver | dark-bronze | warm-walnut)
Step 6: Size (table | s | m | l | xl)
Step 7: Preview + Add to cart
```

Star map engine (pure TypeScript, no external API):
`Julian Day Number → Greenwich Mean Sidereal Time → Local Sidereal Time → Hour Angle → Alt/Az → stereographic projection → SVG`

`StarMapPreview.tsx` uses `dangerouslySetInnerHTML` — safe because SVG is own-generated (no user HTML).

---

## Blog

- MDX files in `content/blog/*.mdx`
- Frontmatter: `title`, `excerpt`, `date`, `category`, `readTime`
- `lib/blog.ts` exports `getAllPosts()` and `getPost(slug)`
- Rendered via `next-mdx-remote`

---

## Env Vars

```bash
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=
NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=
SHOPIFY_ADMIN_TOKEN=
NEXT_PUBLIC_SITE_URL=
RESEND_API_KEY=
CONTACT_TO_EMAIL=
```

Never commit `.env.local`. `.env.example` is tracked.

---

## Common Patterns

### Shopify client (server only)

```typescript
// lib/shopify/client.ts
const endpoint = `https://${process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN}/api/2024-01/graphql.json`;
```

### Framer Motion with reduced motion

```tsx
const prefersReduced = useReducedMotion();
const variants = prefersReduced ? {} : myVariants;
```

### cn() utility

```typescript
import { cn } from "@/lib/cn";
className={cn("base-classes", condition && "conditional")}
```

### Zod v4 number fields with RHF

```tsx
// z.number() — don't use z.coerce.number()
// manual onChange: (e) => field.onChange(parseFloat(e.target.value) || 0)
```

---

## Testing

### Unit (Vitest)

```bash
npm run test          # vitest run
npm run test:watch    # vitest watch
```

Every component: render test + key behavior test. Server functions: mock Shopify fetch.

### E2E (Playwright)

```bash
npx playwright test
npx playwright test --ui
```

Test files in `__tests__/e2e/`.

---

## Anti-Patterns — Never Do

- Never `h-screen` → always `min-h-[100dvh]`
- Never animate layout properties → only `transform` / `opacity`
- Never `backdrop-blur` on scrolling content
- Never mix GSAP + Framer Motion in same component tree
- Never use Inter font
- Never call Shopify API from Client Components
- Never hardcode color hex values — use CSS custom properties
- Never `tailwindcss` in postcss.config → always `@tailwindcss/postcss`
- Never commit `.env.local`
- Never `Co-Authored-By` in commits

---

## ProductCard ON/OFF Pattern

ON image (lit): visible by default, `opacity-0` on hover
OFF image (unlit): `opacity-0` by default, `opacity-100` on hover
Transition: `duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]`
Metadata (title, price, collection) rendered below card (gallery-style, not overlaid)
