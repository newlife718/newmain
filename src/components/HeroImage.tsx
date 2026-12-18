import Image from "next/image";

interface HeroImageProps {
  src?: string;
  alt?: string;
}

export default function HeroImage({
  src = "/newlife/banner2.jpeg",
  alt = "新生命季刊封面图片",
}: HeroImageProps) {
  return (
    <section className="relative w-full h-[60vh] min-h-[400px]">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
    </section>
  );
}
