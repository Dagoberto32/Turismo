// src/components/StudentCard.tsx
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

type Props = {
  name: string;
  program: string;
  bio: string;
  photoSrc?: string;
};

export default function StudentCard({ name, program, bio, photoSrc }: Props) {
  return (
    <div className="flex items-center gap-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-blue-100 shadow-md flex-shrink-0">
        {photoSrc ? (
          <Image src={photoSrc} alt={name} fill className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 text-sm text-gray-600 font-medium">
            Avatar
          </div>
        )}
      </div>
      <div className="flex-1">
        <h2 className="text-2xl font-bold text-gray-900">{name}</h2>
        <p className="text-sm font-medium text-blue-600 mt-1">{program}</p>
        <p className="mt-3 text-gray-700 leading-relaxed">{bio}</p>
        <Link href="/proyecto">
          <Button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors">Ir al proyecto</Button>
        </Link>
      </div>
    </div>
  );
}