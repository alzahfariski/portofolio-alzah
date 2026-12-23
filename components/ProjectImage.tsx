import Image from "next/image";

interface ProjectImageProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
}

// Project images are square with the title printed in the top 15%; this 6:5 crop removes the title
// without cutting off the product.
export default function ProjectImage({ src, alt, sizes, preload }: ProjectImageProps) {
  return (
    <div className="relative aspect-6/5 overflow-hidden bg-white">
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-[50%_95%]" />
    </div>
  );
}
