// src/app/(site)/proyecto/page.tsx
import PageHeader from "@/components/custom/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProyectoIndex() {
  return (
    <main>
      <PageHeader
        title="Directorio Turístico Interactivo"
        subtitle="Next.js (App Router), TailwindCSS y shadcn/ui"
      />
      <Card className="mb-6 border-gray-200 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50 hover:shadow-xl transition-shadow">
        <CardHeader className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10">
          <CardTitle className="text-xl font-bold text-gray-900">Descripción del proyecto</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <p className="text-gray-700 leading-relaxed">
            Este índice enlaza a la lista de ciudades y al contacto. Incluye rutas estáticas por ciudad,
            una ruta dinámica de demostración y componentes personalizados con estilos coherentes.
          </p>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-4">
        <Link href="/proyecto/ciudades">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all">
            🌍 Ver ciudades
          </Button>
        </Link>
        <Link href="/proyecto/contacto">
          <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-6 py-3 rounded-lg transition-all">
            📧 Contacto
          </Button>
        </Link>
      </div>
    </main>
  );
}