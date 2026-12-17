import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GeorgianDivider from "@/components/GeorgianDivider";
import JsonLdScript from "@/components/JsonLdScript";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad de Georgian Royal Wine: qué datos personales recogemos, para qué los usamos y cómo ejercer sus derechos.",
  alternates: { canonical: "/politica-privacidad" },
  robots: { index: true, follow: true },
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="font-serif text-xl text-burgundy-950 dark:text-cream-100 sm:text-2xl">
        {title}
      </h2>
      <GeorgianDivider className="my-5 justify-start" />
      <div className="space-y-4 text-base leading-relaxed text-stone-700 dark:text-stone-300">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Política de privacidad", path: "/politica-privacidad" },
          ]),
        ]}
      />
      <PageHero
        title="Política de privacidad"
        subtitle="Última actualización: diciembre de 2026"
      />

      <div className="bg-cream-50 py-16 dark:bg-stone-950 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Section title="Responsable del tratamiento">
            <p>
              El responsable del tratamiento de sus datos personales es{" "}
              <strong>STAS BUILDING SERVICIO SL.</strong>, con CIF B16448961 y
              domicilio en Calle Pico Revolcadores, 23 - 8 UR Ciudad QU,
              Rojales (03170), Alicante, España, titular del sitio web{" "}
              {siteConfig.url} bajo la marca comercial{" "}
              <strong>Georgian Royal Wine</strong>.
            </p>
            <p>
              Para cualquier cuestión relacionada con sus datos personales
              puede escribirnos a{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-burgundy-700 underline dark:text-gold-400"
              >
                {siteConfig.email}
              </a>{" "}
              o llamarnos al {siteConfig.phoneDisplay}.
            </p>
          </Section>

          <Section title="Qué datos recogemos">
            <p>Recogemos los datos que usted nos facilita directamente al:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Realizar un pedido: nombre, apellidos, email, teléfono,
                dirección de entrega y, en su caso, datos de la empresa.
              </li>
              <li>
                Contactar con nosotros a través del formulario de contacto o
                WhatsApp: nombre, email y el contenido de su mensaje.
              </li>
              <li>
                Navegar por el sitio web: datos de uso anónimos a través de
                Google Analytics 4 y Microsoft Clarity (ver sección de
                cookies).
              </li>
            </ul>
            <p>
              Los datos de pago (tarjeta) no son recogidos ni almacenados por
              nosotros en ningún momento: el pago se procesa directamente por
              Stripe, Inc., que actúa como encargado del tratamiento para esta
              finalidad.
            </p>
          </Section>

          <Section title="Para qué usamos sus datos">
            <ul className="list-disc space-y-2 pl-6">
              <li>Gestionar y entregar su pedido, y emitir la factura correspondiente.</li>
              <li>Responder a sus consultas enviadas por el formulario de contacto o WhatsApp.</li>
              <li>Enviarle el correo de confirmación de su pedido y, en su caso, el enlace para dejarnos una reseña.</li>
              <li>Cumplir con nuestras obligaciones legales y fiscales (facturación).</li>
              <li>Analizar de forma anónima el uso del sitio web para mejorarlo.</li>
            </ul>
            <p>
              La base legal de estos tratamientos es la ejecución del contrato
              de compraventa (pedidos), el consentimiento (formulario de
              contacto, WhatsApp, cookies analíticas) y el cumplimiento de
              obligaciones legales (facturación).
            </p>
          </Section>

          <Section title="Con quién compartimos sus datos">
            <p>
              Sus datos se comparten únicamente con los proveedores
              necesarios para prestar el servicio: Stripe (procesamiento del
              pago), nuestro proveedor de email para el envío de
              confirmaciones, y Google (Analytics, Search Console) y
              Microsoft (Clarity) para la analítica del sitio web. No vendemos
              ni cedemos sus datos a terceros con fines comerciales.
            </p>
          </Section>

          <Section title="Cuánto tiempo conservamos sus datos">
            <p>
              Conservamos los datos de los pedidos durante el plazo exigido
              por la normativa fiscal y mercantil española (generalmente 6
              años desde la última anotación). Los datos del formulario de
              contacto se conservan mientras sea necesario para atender su
              consulta y, como máximo, 12 meses.
            </p>
          </Section>

          <Section title="Sus derechos">
            <p>
              De acuerdo con el RGPD y la LOPDGDD, puede ejercer en cualquier
              momento sus derechos de acceso, rectificación, supresión,
              oposición, limitación del tratamiento y portabilidad de sus
              datos, escribiéndonos a{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-burgundy-700 underline dark:text-gold-400"
              >
                {siteConfig.email}
              </a>
              . También tiene derecho a presentar una reclamación ante la
              Agencia Española de Protección de Datos (www.aepd.es) si
              considera que el tratamiento no se ajusta a la normativa
              vigente.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              Este sitio utiliza cookies propias y de terceros (Google
              Analytics, Microsoft Clarity) para medir el uso del sitio web de
              forma agregada. Puede configurar o rechazar estas cookies desde
              los ajustes de su navegador en cualquier momento.
            </p>
          </Section>
        </div>
      </div>
    </>
  );
}
