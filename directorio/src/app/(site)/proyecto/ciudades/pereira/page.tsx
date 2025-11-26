// src/app/(site)/proyecto/ciudades/pereira/page.tsx
import PageHeader from "@/components/custom/PageHeader";
import ImageWrapper from "@/components/custom/ImageWrapper";
import Link from "next/link";

export default function PereiraPage() {
  return (
    <main className="[--brand:#059669]">
      <PageHeader title="Pereira" subtitle="Eje Cafetero colombiano" />
      <ImageWrapper src="/assets/Pereira.jpg" alt="Pereira" width={1200} height={600} className="h-64 w-full" />
      <section className="mt-6 space-y-4">
        <p className="text-gray-700">
          Población aproximada: 400–450 mil habitantes. Pereira es conocida por su arquitectura moderna, parques y su cercanía a destinos turísticos del Eje Cafetero.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border p-4">
            <strong>Teatro Santiago Londoño:</strong> unos de los lugares mas recurrentes de la ciudad.
          </li>
          <li className="rounded-lg border p-4">
            <strong>Zona Cafetera:</strong> paisajes montañosos y cultivo de café de renombre mundial.
          </li>
        </ul>
        <p className="text-gray-700">
          Pereira combina naturaleza, cultura cafetera y un papel estratégico en el turismo del Eje Cafetero.
        </p>
        <Link href="/proyecto/ciudades" className="mt-4 inline-block underline text-[color:var(--brand)]">
          Volver a ciudades
        </Link>
      </section>
    </main>
  );
}
