// src/lib/cities.ts
export const cities = [
  { slug: "medellin", name: "Medellín", image: "/assets/Medellin.jpg", color: "#16a34a", bgColor: "from-green-50 to-green-100" },
  { slug: "bogota", name: "Bogotá", image: "/assets/Bogota.jpg", color: "#1d4ed8", bgColor: "from-blue-50 to-blue-100" },
  { slug: "cali", name: "Cali", image: "/assets/cali.jpg", color: "#dc2626", bgColor: "from-red-50 to-red-100" },
  { slug: "cartagena", name: "Cartagena", image: "/assets/Cartagena.jpg", color: "#7c3aed", bgColor: "from-purple-50 to-purple-100" },
  { slug: "bucaramanga", name: "Bucaramanga", image: "/assets/Bucaramanga.jpg", color: "#0ea5e9", bgColor: "from-cyan-50 to-cyan-100" },
  { slug: "pereira", name: "Pereira", image: "/assets/Pereira.jpg", color: "#059669", bgColor: "from-emerald-50 to-emerald-100" },
] as const;

export function getCityStyles(slug?: string) {
  const city = cities.find((c) => c.slug === slug);
  return city ? { color: city.color, bgColor: city.bgColor } : { color: "#1d4ed8", bgColor: "from-blue-50 to-blue-100" };
}
