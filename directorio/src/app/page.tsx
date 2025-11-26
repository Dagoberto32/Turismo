// src/app/(site)/page.tsx
import StudentCard from "@/components/custom/StudentCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-2">Bienvenido</h1>
        <p className="text-xl text-gray-600">Al Directorio Turístico de Colombia</p>
      </div>

      <StudentCard
        name="Dagoberto Montaño Torres"
        program="Servicio Nacional de Aprendizaje SENA · Web React 2025-4"
        bio="Desarrollador en formación, apasionado por el UI/UX y las buenas prácticas. Este proyecto demuestra rutas estáticas y dinámicas, componentes propios y estilos diferenciados."
        photoSrc="/assets/foto.jpg"
      />

      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 shadow-md">
          <h2 className="text-2xl font-bold text-blue-900 mb-3">🌍 Explora Ciudades</h2>
          <p className="text-gray-700 mb-4">
            Descubre las principales ciudades turísticas de Colombia con información detallada, imágenes y atractivos principales.
          </p>
          <Link href="/proyecto/ciudades">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              Ver Ciudades →
            </Button>
          </Link>
        </div>

        <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 shadow-md">
          <h2 className="text-2xl font-bold text-purple-900 mb-3">🚀 Tecnología</h2>
          <p className="text-gray-700 mb-4">
            Construido con Next.js 16, TailwindCSS y React. Demuestra rutas estáticas, dinámicas y componentes reutilizables.
          </p>
          <Link href="/proyecto">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold">
              Ir al Proyecto →
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}