// app/terminos/page.tsx
import type { Metadata } from "next";
import { EyebrowTag } from "@/components/ui/EyebrowTag";

export const metadata: Metadata = {
  title: "Términos y condiciones — AURALIS",
  description: "Términos y condiciones generales de venta de AURALIS.",
  robots: { index: false, follow: false },
};

export default function TerminosPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <EyebrowTag className="mb-4">Legal</EyebrowTag>
        <h1
          className="font-editorial text-5xl font-light text-[var(--color-star-white)] mt-4 mb-12"
          style={{ letterSpacing: "-0.01em" }}
        >
          Términos y condiciones
        </h1>

        <div className="flex flex-col gap-10 text-[var(--color-lunar-silver)] text-sm leading-relaxed">
          <Section title="1. Objeto y ámbito">
            <p>
              Las presentes condiciones generales regulan la compra de productos
              AURALIS a través del sitio web auralis.studio. La realización de un
              pedido implica la aceptación plena de estas condiciones.
            </p>
          </Section>

          <Section title="2. Productos y fabricación">
            <p>
              Todos los cuadros AURALIS se fabrican bajo pedido en nuestro taller.
              Las dimensiones indicadas son nominales con una tolerancia de ±5 mm.
              Los colores pueden variar ligeramente respecto a la representación
              en pantalla en función de la calibración de tu monitor.
            </p>
            <p className="mt-3">
              Los pedidos personalizados (Custom Sky y configuraciones a medida)
              no pueden cancelarse una vez iniciada la producción.
            </p>
          </Section>

          <Section title="3. Precios y pago">
            <p>
              Los precios incluyen IVA (21 %) y se muestran en euros. AURALIS se
              reserva el derecho de modificar los precios en cualquier momento;
              el precio aplicable es el vigente en el momento de confirmar el
              pedido.
            </p>
            <p className="mt-3">
              Aceptamos tarjeta de crédito/débito, Apple Pay, Google Pay y
              transferencia bancaria. El pago se procesa a través de Shopify
              Payments bajo certificación PCI DSS.
            </p>
          </Section>

          <Section title="4. Proceso de pedido">
            <p>
              Al completar la compra recibirás un email de confirmación. Si
              detectas un error en tu pedido, contáctanos en las siguientes 2
              horas en{" "}
              <a
                href="mailto:hola@auralis.studio"
                className="text-[var(--color-supernova-gold)] hover:underline"
              >
                hola@auralis.studio
              </a>
              . Tras ese plazo, la producción puede haber comenzado y no podremos
              garantizar modificaciones.
            </p>
          </Section>

          <Section title="5. Propiedad intelectual">
            <p>
              Las imágenes utilizadas en las colecciones AURALIS son propiedad de
              AURALIS o están licenciadas para uso comercial. La compra de un
              cuadro no transfiere derechos de autor sobre la imagen impresa. Está
              prohibida su reproducción, distribución o uso comercial sin
              autorización expresa.
            </p>
          </Section>

          <Section title="6. Limitación de responsabilidad">
            <p>
              AURALIS no será responsable de daños indirectos, incidentales o
              lucro cesante derivados del uso o imposibilidad de uso del producto.
              La responsabilidad máxima queda limitada al importe del pedido.
            </p>
          </Section>

          <Section title="7. Legislación aplicable">
            <p>
              Las presentes condiciones se rigen por la legislación española.
              Para la resolución de conflictos, las partes se someten a los
              juzgados y tribunales de Madrid, sin perjuicio de los derechos que
              corresponden al consumidor según la normativa de protección de
              consumidores de su lugar de residencia.
            </p>
          </Section>

          <Section title="8. Contacto">
            <p>
              Para cualquier consulta relacionada con estos términos:{" "}
              <a
                href="mailto:hola@auralis.studio"
                className="text-[var(--color-supernova-gold)] hover:underline"
              >
                hola@auralis.studio
              </a>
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
