
// src/components/CityCard.tsx
import Image from "next/image";
import Link from "next/link";

type Props = {
  name: string;
  imageSrc: string;
  href: string;
};

export default function CityCard({ name, imageSrc, href }: Props) {
  return (
    <Link href={href} className="group block rounded-2xl border border-gray-200 bg-white shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 hover:border-blue-300">
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gray-100">
        <Image src={imageSrc} alt={name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{name}</h3>
        <p className="text-sm text-gray-600 mt-2">Descubre más sobre {name}</p>
      </div>
    </Link>
  );
}