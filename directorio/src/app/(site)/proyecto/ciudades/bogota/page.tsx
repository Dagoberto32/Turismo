// src/app/(site)/proyecto/ciudades/bogota/page.tsx
import PageHeader from "@/components/custom/PageHeader";
import ImageWrapper from "@/components/custom/ImageWrapper";
import Link from "next/link";

export default function BogotaPage() {
  return (
    <main className="[--brand:#1d4ed8]">
      <PageHeader title="Bogotá" subtitle="Capital con historia y cultura" />
      <ImageWrapper src="/assets/Bogota.jpg" alt="Bogotá" width={1200} height={600} className="h-64 w-full" />
      <section className="mt-6 space-y-4">
        <p className="text-gray-700">
          Población aproximada: 7–8 millones de habitantes. Entre sus atractivos destacan el Museo del Oro y el cerro de Monserrate, con vistas del altiplano y el centro histórico.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border p-4">
            <strong>Museo del Oro:</strong> colecciones prehispánicas únicas y patrimonio cultural.
          </li>
          <li className="rounded-lg border p-4">
            <strong>Monserrate:</strong> mirador icónico y sitio religioso accesible por teleférico o funicular.
          </li>
        </ul>
        <p className="text-gray-700">
          Bogotá ofrece una vibrante escena gastronómica, museos y barrios tradicionales como La Candelaria.
        </p>
        <Link href="/proyecto/ciudades" className="mt-4 inline-block underline text-[color:var(--brand)]">
          Volver a ciudades
        </Link>
      </section>
    </main>
  );
}