"use client"; // Add this line at the top of the file
import Image from "next/image";

interface HeroSectionProps {
  altText: string;
}

export function HeroSection({ altText }: HeroSectionProps) {
  const imageSrc = "/images/IMG_7280-v4x1.webp";
  return (
    <div className="relative">
      {/* Hero Image Section */}
      {imageSrc && (
        <div
          className="w-full h-[20vh] md:h-[40vh] lg:h-[50vh] relative bg-gray-200"
          aria-hidden="true"
        >
          <Image
            src={imageSrc}
            alt={altText}
            fill
            priority
            quality={100}
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 100vw"
            style={{
              objectPosition: "center center",
              // Add subtle sharpening for high-DPI displays
              imageRendering: "crisp-edges",
            }}
          />
          {/* Add high-DPI background fallback */}
          <style jsx>{`
            @media (-webkit-min-device-pixel-ratio: 2),
              (min-resolution: 192dpi) {
              .hero-image {
                background-image: url(${imageSrc});
                background-size: cover;
                background-position: center center;
              }
            }
          `}</style>
        </div>
      )}

      {/* Fallback when no image is provided */}
      {!imageSrc && (
        <div className="w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] xl:h-[80vh] bg-gray-200 flex items-center justify-center">
          <span className="text-gray-500">Image not available</span>
        </div>
      )}
    </div>
  );
}
