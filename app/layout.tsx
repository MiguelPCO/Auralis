// app/layout.tsx — stub, replaced in Task 4
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURALIS",
  description: "Arte que despierta con la luz.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
