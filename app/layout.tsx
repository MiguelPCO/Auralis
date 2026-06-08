// app/layout.tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, JetBrains_Mono } from "next/font/google";
import { Providers } from "./providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "AURALIS — Arte que despierta con la luz",
    template: "%s | AURALIS",
  },
  description:
    "Cuadros físicos retroiluminados. Arte mural premium con LED integrado, microperforaciones y colecciones astronómicas. Una ventana de luz a otro lugar.",
  keywords: [
    "cuadros con luz",
    "arte mural luminoso",
    "mapa estelar personalizado",
    "lightbox decorativo",
    "arte astronómico",
  ],
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "AURALIS",
    title: "AURALIS — Arte que despierta con la luz",
    description:
      "Cuadros físicos retroiluminados. Arte mural premium con LED integrado.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AURALIS — Arte que despierta con la luz",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${cormorantGaramond.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "AURALIS",
              url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://auralis.studio",
              description:
                "Arte mural luminoso premium. Cuadros retroiluminados con LED integrado.",
              sameAs: ["https://instagram.com/auralis.studio"],
              contactPoint: {
                "@type": "ContactPoint",
                email: "hola@auralis.studio",
                contactType: "customer service",
              },
            }),
          }}
        />
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
