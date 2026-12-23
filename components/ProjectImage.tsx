import Image from "next/image";

interface ProjectImageProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
}

// Gambar proyek persegi dengan judul tercetak di 15% bagian atas; potongan 6:5 ini membuang judulnya
// tanpa memangkas produk.
export default function ProjectImage({ src, alt, sizes, preload }: ProjectImageProps) {
  return (
    <div className="relative aspect-6/5 overflow-hidden bg-white">
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-[50%_95%]" />
    </div>
  );
}
