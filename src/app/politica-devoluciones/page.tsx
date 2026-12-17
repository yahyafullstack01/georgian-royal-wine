import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GeorgianDivider from "@/components/GeorgianDivider";
import JsonLdScript from "@/components/JsonLdScript";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de devoluciones y derecho de desistimiento",
  description:
    "Política de devoluciones de Georgian Royal Wine: derecho de desistimiento de 14 días, condiciones y proceso para devolver un pedido.",
  alternates: { canonical: "/politica-devoluciones" },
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

export default function ReturnsPolicyPage() {
  return (
    <>
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Devoluciones", path: "/politica-devoluciones" },
          ]),
        ]}
      />
      <PageHero
        title="Devoluciones y derecho de desistimiento"
        subtitle="14 días para cambiar de opinión sobre su pedido"
      />

      <div className="bg-cream-50 py-16 dark:bg-stone-950 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Section title="Derecho de desistimiento de 14 días">
            <p>
              Como consumidor, dispone de un plazo de <strong>14 días
              naturales</strong> desde la recepción de su pedido para
              desistir de la compra, sin necesidad de justificación, conforme
              al Real Decreto Legislativo 1/2007 (TRLGDCU).
            </p>
            <p>
              Para ejercer este derecho, basta con que nos lo comunique de
              forma inequívoca antes de que finalice el plazo, por email a{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-burgundy-700 underline dark:text-gold-400"
              >
                {siteConfig.email}
              </a>{" "}
              o por WhatsApp/teléfono al {siteConfig.phoneDisplay}, indicando
              su nombre, el número de pedido y la fecha de recepción.
            </p>
          </Section>

          <Section title="Condiciones para la devolución">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Las botellas deben estar <strong>sin abrir</strong>, en su
                estado y embalaje original, y en condiciones de ser
                comercializadas de nuevo.
              </li>
              <li>
                Una vez abierta o consumida una botella, por razones de
                higiene y protección de la salud, esa unidad concreta ya no
                puede devolverse.
              </li>
              <li>
                Los gastos de devolución del pedido corren por cuenta del
                cliente, salvo que el motivo de la devolución sea un error
                nuestro o un producto defectuoso.
              </li>
            </ul>
          </Section>

          <Section title="Cómo se gestiona la devolución">
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                Contáctenos dentro del plazo de 14 días indicando el pedido
                que desea devolver.
              </li>
              <li>
                Le confirmaremos la dirección y el procedimiento para el envío
                de vuelta de las botellas.
              </li>
              <li>
                Una vez recibido y verificado el producto, procederemos al
                reembolso en un plazo máximo de 14 días, utilizando el mismo
                medio de pago empleado en la compra.
              </li>
            </ol>
          </Section>

          <Section title="Producto defectuoso o pedido erróneo">
            <p>
              Si recibe una botella rota, defectuosa o un pedido distinto al
              solicitado, contáctenos cuanto antes con fotos del producto
              recibido: en ese caso asumimos nosotros los gastos de devolución
              y gestionamos la sustitución o el reembolso completo.
            </p>
          </Section>

          <Section title="Contacto">
            <p>
              Para cualquier duda sobre esta política, puede escribirnos a{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-burgundy-700 underline dark:text-gold-400"
              >
                {siteConfig.email}
              </a>{" "}
              o llamarnos al {siteConfig.phoneDisplay}.
            </p>
          </Section>
        </div>
      </div>
    </>
  );
}
