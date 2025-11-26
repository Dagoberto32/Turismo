// src/app/(site)/proyecto/ciudades/cali/page.tsx
import PageHeader from "@/components/custom/PageHeader";
import ImageWrapper from "@/components/custom/ImageWrapper";
import Link from "next/link";

export default function CaliPage() {
  return (
    <main className="[--brand:#dc2626]">
      <PageHeader title="Cali" subtitle="Capital mundial de la salsa" />
      <ImageWrapper src="/assets/cali.jpg" alt="Cali" width={1200} height={600} className="h-64 w-full" />
      <section className="mt-6 space-y-4">
        <p className="text-gray-700">
          Población aproximada: 2.2–2.5 millones de habitantes. Atractivos destacados: el barrio San Antonio y el mirador de Cristo Rey.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border p-4">
            <strong>San Antonio:</strong> arquitectura tradicional, cafés y vida cultural.
          </li>
          <li className="rounded-lg border p-4">
            <strong>Cristo Rey:</strong> monumento y mirador con panorámicas de la ciudad.
          </li>
        </ul>
        <p className="text-gray-700">
          Cali mezcla ritmos, gastronomía del Pacífico y espacios urbanos con identidad propia.
        </p>
        <Link href="/proyecto/ciudades" className="mt-4 inline-block underline text-[color:var(--brand)]">
          Volver a ciudades
        </Link>
      </section>
    </main>
  );
}