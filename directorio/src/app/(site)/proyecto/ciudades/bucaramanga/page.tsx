// src/app/(site)/proyecto/ciudades/bucaramanga/page.tsx
import PageHeader from "@/components/custom/PageHeader";
import ImageWrapper from "@/components/custom/ImageWrapper";
import Link from "next/link";

export default function BucaramangaPage() {
  return (
    <main className="[--brand:#0ea5e9]">
      <PageHeader title="Bucaramanga" subtitle="Ciudad de los parques y aventura" />
      <ImageWrapper src="/assets/Bucaramanga.jpg" alt="Bucaramanga" width={1200} height={600} className="h-64 w-full" />
      <section className="mt-6 space-y-4">
        <p className="text-gray-700">
          Población aproximada: 600–700 mil habitantes (área metropolitana supera 1 millón). Atractivos: el Parque Nacional del Chicamocha y el ecoparque Cerro del Santísimo.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border p-4">
            <strong>Parque Chicamocha:</strong> paisaje del cañón, teleférico y actividades.
          </li>
          <li className="rounded-lg border p-4">
            <strong>Cerro del Santísimo:</strong> mirador y escultura emblemática.
          </li>
        </ul>
        <p className="text-gray-700">
          Bucaramanga destaca por sus parques, clima agradable y oferta de turismo de naturaleza.
        </p>
        <Link href="/proyecto/ciudades" className="mt-4 inline-block underline text-[color:var(--brand)]">
          Volver a ciudades
        </Link>
      </section>
    </main>
  );
}