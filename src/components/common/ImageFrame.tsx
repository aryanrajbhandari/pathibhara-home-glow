import { useEffect, useRef, useState } from "react";
import { ManagedImage } from "@/types/content";
import { cn } from "@/lib/utils";

interface ImageFrameProps {
  image: ManagedImage;
  aspectClass?: string;
  priority?: boolean;
  showSourceBadge?: boolean;
  className?: string;
  imgClassName?: string;
}

const aspectMap: Record<NonNullable<ManagedImage["aspectRatio"]>, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
};

/**
 * Aspect-ratio-locked responsive image container that prevents layout shift,
 * supports lazy loading below the fold, and can display a subtle provenance badge
 * distinguishing authentic Pathibhara field photos from illustrative imagery.
 */
const ImageFrame = ({
  image,
  aspectClass,
  priority = false,
  showSourceBadge = false,
  className,
  imgClassName,
}: ImageFrameProps) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const ratioClass =
    aspectClass ?? (image.aspectRatio ? aspectMap[image.aspectRatio] : "aspect-[4/3]");

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [image.url]);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-beige/70",
        ratioClass,
        className
      )}
    >
      <img
        ref={imgRef}
        src={image.url}
        alt={image.alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        style={
          image.objectPosition
            ? { objectPosition: image.objectPosition }
            : undefined
        }
        className={cn(
          "h-full w-full object-cover transition-all duration-700 ease-out",
          loaded ? "opacity-100" : "opacity-0",
          imgClassName
        )}
      />

      {showSourceBadge && (
        <span
          className={cn(
            "pointer-events-none absolute left-1.5 top-1.5 sm:left-3 sm:top-3 max-w-[calc(100%-0.75rem)] truncate px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[0.55rem] sm:text-[0.65rem] font-medium uppercase tracking-[0.08em] sm:tracking-[0.14em]",
            image.source === "authentic"
              ? "bg-charcoal/85 text-ivory"
              : "bg-ivory/90 text-charcoal border border-charcoal/10"
          )}
        >
          {image.source === "authentic"
            ? "Authentic Site Photo"
            : "Illustrative Image"}
        </span>
      )}
    </div>
  );
};

export default ImageFrame;
