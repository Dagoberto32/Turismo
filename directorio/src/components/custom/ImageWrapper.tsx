// src/components/ImageWrapper.tsx
import Image, { ImageProps } from "next/image";

export default function ImageWrapper(props: ImageProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border">
      {/* Imagen principal con estilos comunes */}
      <Image {...props} className={`object-cover ${props.className ?? ""}`} />
    </div>
  );
}