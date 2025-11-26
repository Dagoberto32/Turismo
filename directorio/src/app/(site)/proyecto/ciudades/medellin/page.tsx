// src/app/(site)/proyecto/ciudades/medellin/page.tsx
import PageHeader from "@/components/custom/PageHeader";
import ImageWrapper from "@/components/custom/ImageWrapper";
import Link from "next/link";

export default function MedellinPage() {
  return (
    <main className="[--brand:#16a34a]">
      <PageHeader title="Medellín" subtitle="Ciudad de la eterna primavera" />
      <ImageWrapper src="/assets/Medellin.jpg" alt="Medellín" width={1200} height={600} className="h-64 w-full" />
      <section className="mt-6 space-y-4">
        <p className="text-gray-700">
          Población aproximada: 2.5 millones de habitantes. Principales atractivos incluyen el Jardín Botánico y el Parque Arví, además del sistema de Metrocable que conecta zonas altas y ofrece vistas panorámicas.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border p-4">
            <strong>Jardín Botánico:</strong> espacio natural con colecciones de flora y eventos culturales.
          </li>
          <li className="rounded-lg border p-4">
            <strong>Parque Arví:</strong> reserva ecológica ideal para senderismo y naturaleza.
          </li>
        </ul>
        <p className="text-gray-700">
          Medellín combina innovación urbana con espacios verdes y cultura paisa, ofreciendo clima agradable y movilidad eficiente.
        </p>
        <Link href="/proyecto/ciudades" className="mt-4 inline-block underline text-[color:var(--brand)]">
          Volver a ciudades
        </Link>
      </section>
    </main>
  );
}