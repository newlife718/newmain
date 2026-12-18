import Image, { ImageProps } from "next/image";
import { useState } from "react";

const blurDataURL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAgAB/1h8JAAAAABJRU5ErkJggg==";

interface CustomImageProps extends ImageProps {
  priority?: boolean;
  quality?: number;
}

export default function CustomImage({
  priority = false,
  quality = 75,
  ...props
}: CustomImageProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={`relative ${props.className || ""}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      <Image
        {...props}
        placeholder="blur"
        blurDataURL={blurDataURL}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        quality={quality}
        priority={priority}
        onLoadingComplete={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
        style={{
          imageRendering: "crisp-edges",
        }}
      />
      {/* Add high-DPI background fallback */}
      <style jsx>{`
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .custom-image {
            background-image: url(${props.src});
            background-size: cover;
            background-position: center center;
          }
        }
      `}</style>
    </div>
  );
}
