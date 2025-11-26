// src/app/(site)/proyecto/ciudades/[nombre]/page.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ImageWrapper from "@/components/custom/ImageWrapper";
import PageHeader from "@/components/custom/PageHeader";
import Link from "next/link";
import { useParams } from "next/navigation";


export default function CiudadDinamicaPage() {
  const params = useParams();
  const nombre = params?.nombre as string;
  return (
    <main>
      <PageHeader title={`Ciudad dinámica: ${nombre}`} subtitle="Ruta dinámca en Next.js" />
      <ImageWrapper src="/assets/ciudad.jpg" alt={`${nombre}`} width={1200} height={600} className="h-64 w-full rounded-xl mb-6" />
      <Card className="mt-4 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-transparent">
          <CardTitle className="text-xl font-bold text-gray-900">Ruta dinámica en Next.js</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <p className="text-gray-700 leading-relaxed">
            Esta página demuestra el uso de rutas dinámicas en Next.js (App Router). El nombre de la ciudad se recibe dinámicamente a través de los parámetros de la ruta.
          </p>
        </CardContent>
      </Card>
      <Link href="/proyecto/ciudades" className="mt-6 inline-block underline text-blue-600 hover:text-blue-700 font-medium transition-colors">
        ← Volver a ciudades
      </Link>
    </main>
  );
}