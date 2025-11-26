// src/app/proyecto/contacto/page.tsx
import React from "react";
import SectionTitle from "@/components/custom/SectionTitle";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = {
  title: "Contacto | Directorio Turístico",
  description: "Formulario de contacto del proyecto de Directorio Turístico",
};

export default function ContactoPage() {
  return (
    <main className="container mx-auto max-w-2xl px-4 py-8">
      {/* Título de sección */}
      <SectionTitle
        title="Contacto"
        description="Escríbeme cualquier consulta sobre el Directorio Turístico."
      />

      {/* Formulario sin funcionalidad real */}
      <form
        className="space-y-6"
        aria-label="Formulario de contacto"
        // sin onSubmit: solo estructura visual
      >
        {/* Nombre */}
        <div className="grid gap-2">
          <label htmlFor="nombre" className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Nombre
          </label>
          <Input
            id="nombre"
            type="text"
            placeholder="Tu nombre completo"
            required
            className="focus-visible:ring-2 focus-visible:ring-blue-500"
          />
        </div>

        {/* Correo electrónico */}
        <div className="grid gap-2">
          <label htmlFor="correo" className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Correo electrónico
          </label>
          <Input
            id="correo"
            type="email"
            placeholder="tu@correo.com"
            required
            className="focus-visible:ring-2 focus-visible:ring-blue-500"
          />
        </div>

        {/* Mensaje */}
        <div className="grid gap-2">
          <label htmlFor="mensaje" className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Mensaje
          </label>
          <Textarea
            id="mensaje"
            placeholder="Cuéntame en qué puedo ayudarte"
            rows={5}
            required
            className="focus-visible:ring-2 focus-visible:ring-blue-500"
          />
        </div>

        {/* Botones */}
        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            Enviar
          </Button>

          <Link href="/proyecto/ciudades" className="text-sm text-blue-600 hover:underline">
            Volver a ciudades
          </Link>
        </div>
      </form>
    </main>
  );
}