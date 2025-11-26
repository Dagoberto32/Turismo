// src/app/(site)/proyecto/ciudades/barranquilla/page.tsx
import PageHeader from "@/components/custom/PageHeader";
import ImageWrapper from "@/components/custom/ImageWrapper";
import Link from "next/link";

export default function CartagenaPage() {
  return (
    <main className="[--brand:#f97316]">
      <PageHeader title="Cartagena" subtitle="La ciudad amurrallada de Colombia" />
      <ImageWrapper src="/assets/cartagena.jpg" alt="Cartagena" width={1200} height={600} className="h-64 w-full" />
      <section className="mt-6 space-y-4">
        <p className="text-gray-700">
          Población aproximada: 1.0–1.1 millones de habitantes. Cartagena es reconocida por su carnaval y su importancia cultural y económica en la región Caribe.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border p-4">
            <strong>Ciudad Amurallada:</strong> Centro histórico y fortificado, declarado Patrimonio de la Humanidad por la UNESCO.
          </li>
          <li className="rounded-lg border p-4">
            <strong>Centro Cultural:</strong> realizacion de multiples eventos y actividades artísticas que reflejan la riqueza cultural de la ciudad.
          </li>
        </ul>
        <p className="text-gray-700">
          Cartagena mezcla tradición, música y modernidad, siendo un epicentro cultural y económico del Caribe colombiano.
        </p>
        <Link href="/proyecto/ciudades" className="mt-4 inline-block underline text-[color:var(--brand)]">
          Volver a ciudades
        </Link>
      </section>
    </main>
  );
}