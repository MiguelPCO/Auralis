// app/privacidad/page.tsx
import type { Metadata } from "next";
import { EyebrowTag } from "@/components/ui/EyebrowTag";

export const metadata: Metadata = {
  title: "Política de privacidad — AURALIS",
  description: "Política de privacidad y protección de datos de AURALIS.",
  robots: { index: false, follow: false },
};

export default function PrivacidadPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <EyebrowTag className="mb-4">Legal</EyebrowTag>
        <h1
          className="font-editorial text-5xl font-light text-[var(--color-star-white)] mt-4 mb-12"
          style={{ letterSpacing: "-0.01em" }}
        >
          Política de privacidad
        </h1>

        <div className="flex flex-col gap-10 text-[var(--color-lunar-silver)] text-sm leading-relaxed">
          <Section title="1. Responsable del tratamiento">
            <p>
              <strong className="text-[var(--color-star-white)]">AURALIS</strong> (en adelante,
              &ldquo;AURALIS&rdquo; o &ldquo;nosotros&rdquo;) es el responsable del tratamiento de
              los datos personales recogidos a través del sitio web{" "}
              <span className="text-[var(--color-star-white)]">auralis.studio</span> y de los
              canales de contacto asociados.
            </p>
            <p className="mt-3">
              Dirección de contacto:{" "}
              <a
                href="mailto:hola@auralis.studio"
                className="text-[var(--color-supernova-gold)] hover:underline"
              >
                hola@auralis.studio
              </a>
            </p>
          </Section>

          <Section title="2. Datos que recogemos">
            <ul className="list-disc list-inside space-y-1">
              <li>Datos de contacto: nombre, dirección de correo electrónico.</li>
              <li>Datos de pedido: dirección postal, teléfono, datos de pago (gestionados por Shopify Payments).</li>
              <li>Datos de navegación: cookies técnicas y analíticas (ver Política de cookies).</li>
            </ul>
          </Section>

          <Section title="3. Finalidad y base legal">
            <p>Tratamos tus datos para:</p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Gestionar y enviar tu pedido (ejecución del contrato).</li>
              <li>Responder a consultas y solicitudes de contacto (interés legítimo).</li>
              <li>Enviarte comunicaciones comerciales si has dado tu consentimiento (opt-in).</li>
              <li>Cumplir obligaciones legales y fiscales.</li>
            </ul>
          </Section>

          <Section title="4. Conservación de datos">
            <p>
              Los datos de pedidos se conservan durante el tiempo necesario para cumplir
              las obligaciones legales (mínimo 5 años según normativa fiscal española).
              Los datos de contacto sin compra se eliminan a los 24 meses de inactividad.
            </p>
          </Section>

          <Section title="5. Destinatarios">
            <p>
              Tus datos pueden ser compartidos con proveedores de servicios esenciales:
              plataforma de e-commerce (Shopify), empresa de logística y transporte, y
              pasarelas de pago. Todos operan bajo acuerdos de tratamiento de datos y
              no ceden datos a terceros para sus propios fines.
            </p>
          </Section>

          <Section title="6. Transferencias internacionales">
            <p>
              Shopify Inc. tiene sede en Canadá, país con decisión de adecuación por la
              Comisión Europea. Las transferencias a proveedores en EE.UU. se realizan
              bajo cláusulas contractuales tipo (CCT).
            </p>
          </Section>

          <Section title="7. Tus derechos">
            <p>
              Puedes ejercer tus derechos de acceso, rectificación, supresión,
              oposición, portabilidad y limitación enviando un correo a{" "}
              <a
                href="mailto:hola@auralis.studio"
                className="text-[var(--color-supernova-gold)] hover:underline"
              >
                hola@auralis.studio
              </a>
              . También tienes derecho a presentar una reclamación ante la Agencia
              Española de Protección de Datos (aepd.es).
            </p>
          </Section>

          <Section title="8. Seguridad">
            <p>
              Aplicamos medidas técnicas y organizativas adecuadas para proteger tus
              datos contra acceso no autorizado, pérdida o destrucción. Todas las
              transmisiones se realizan bajo protocolo HTTPS con cifrado TLS 1.2+.
            </p>
          </Section>

          <p className="text-xs opacity-40 pt-6 border-t border-white/[0.08]" style={{ fontFamily: "var(--font-mono)" }}>
            Última actualización: junio 2025
          </p>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2
        className="font-editorial text-xl font-light text-[var(--color-star-white)] mb-3"
        style={{ letterSpacing: "-0.01em" }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
