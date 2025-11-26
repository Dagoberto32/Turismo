// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Directorio Turístico ",
  description: "Proyecto de rutas estáticas y dinámicas con Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 text-gray-900 antialiased">
        <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">{children}</div>
      </body>
    </html>
  );
}