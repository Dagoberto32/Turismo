// src/app/(site)/proyecto/ciudades/page.tsx
"use client";
import GridContainer from "@/components/custom/GridContainer";
import CityCard from "@/components/custom/CityCard";
import PageHeader from "@/components/custom/PageHeader";
import { cities } from "@/lib/cities";

export default function CiudadesPage() {
  return (
    <main>
      <PageHeader title="Ciudades de Colombia" subtitle="Explora páginas estáticas por ciudad y una ruta dinámica" />
      
      <div className="mb-6 p-6 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Ciudades disponibles</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {cities.map((city) => (
            <div key={city.slug} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: city.color }}></div>
              <span className="font-medium text-sm text-gray-700">{city.name}</span>
            </div>
          ))}
        </div>
      </div>

      <GridContainer>
        {cities.map((c) => (
          <CityCard key={c.slug} name={c.name} imageSrc={c.image} href={`/proyecto/ciudades/${c.slug}`} />
        ))}
      </GridContainer>

      <div className="mt-12 p-6 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">🔄 Ruta dinámica</h3>
        <p className="text-sm text-gray-700 mb-3">
          También puedes probar la ruta dinámica con cualquier nombre:
        </p>
        <a className="text-blue-600 hover:text-blue-700 font-semibold underline" href="/proyecto/ciudades/guatape">
          /proyecto/ciudades/guatape →
        </a>
      </div>
    </main>
  );
}