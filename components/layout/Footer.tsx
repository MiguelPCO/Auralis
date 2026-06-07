// components/layout/Footer.tsx
import Link from "next/link";

const FOOTER_LINKS = {
  "Colecciones": [
    { label: "Deep Space", href: "/colecciones/deep-space" },
    { label: "Lunar", href: "/colecciones/lunar" },
    { label: "Constellation", href: "/colecciones/constellation" },
    { label: "Ocean Light", href: "/colecciones/ocean-light" },
    { label: "Custom Sky", href: "/colecciones/custom-sky" },
  ],
  "Producto": [
    { label: "Cómo funciona", href: "/como-funciona" },
    { label: "Materiales & Luz", href: "/materiales" },
    { label: "Personaliza tu cielo", href: "/personaliza-tu-cielo" },
    { label: "Para interioristas", href: "/para-interioristas" },
    { label: "Regalos", href: "/regalos" },
  ],
  "Empresa": [
    { label: "Sobre AURALIS", href: "/sobre-auralis" },
    { label: "FAQ", href: "/preguntas-frecuentes" },
    { label: "Contacto", href: "/contacto" },
    { label: "Blog", href: "/blog" },
  ],
  "Legal": [
    { label: "Privacidad", href: "/privacidad" },
    { label: "Términos", href: "/terminos" },
    { label: "Envíos y devoluciones", href: "/envios" },
    { label: "Garantía", href: "/garantia" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-space-black)]">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Brand + tagline */}
        <div className="mb-16">
          <p className="font-editorial text-5xl font-light tracking-[0.2em] uppercase text-[var(--color-star-white)] mb-4">
            AURALIS
          </p>
          <p
            className="text-[var(--color-lunar-silver)] text-sm max-w-xs"
            style={{ letterSpacing: "0.06em" }}
          >
            Arte que despierta con la luz.
          </p>
        </div>

        {/* Link grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <p
                className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-lunar-silver)] mb-4 font-medium"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {section}
              </p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[var(--color-border-subtle)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p
            className="text-xs text-[var(--color-lunar-silver)]"
            style={{
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.08em",
              opacity: 0.6,
            }}
          >
            © {new Date().getFullYear()} AURALIS. Todos los derechos reservados.
          </p>
          <p
            className="text-xs text-[var(--color-lunar-silver)]"
            style={{
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.08em",
              opacity: 0.4,
            }}
          >
            Fabricado bajo pedido · Envío a toda Europa
          </p>
        </div>
      </div>
    </footer>
  );
}
