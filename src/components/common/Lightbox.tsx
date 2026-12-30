import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ManagedImage } from "@/types/content";

interface LightboxProps {
  images: ManagedImage[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Accessible keyboard-navigable gallery lightbox (Escape, ArrowLeft, ArrowRight).
 */
const Lightbox = ({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) => {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && images.length > 1) {
        onNavigate((activeIndex + 1) % images.length);
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        onNavigate((activeIndex - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const current = images[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="fixed inset-0 z-[100] flex flex-col bg-charcoal-deep/95 text-ivory animate-fade-in"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-5 py-4 md:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-ivory/70">
          <span>
            {activeIndex + 1} / {images.length}
          </span>
          <span className="h-3 w-px bg-ivory/25" aria-hidden="true" />
          <span>
            {current.source === "authentic"
              ? "Authentic Site Photo"
              : "Illustrative Image"}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-bronze hover:text-bronze-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-16"
        onClick={(event) => event.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + images.length) % images.length)
            }
            aria-label="Previous image"
            className="absolute left-3 md:left-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-charcoal/70 text-ivory transition-colors hover:border-bronze hover:bg-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        {current.mediaType === "video" ? (
          current.externalProvider === "youtube" ||
          current.externalProvider === "vimeo" ? (
            <div className="w-full max-w-4xl aspect-video bg-black shadow-2xl">
              <iframe
                src={current.url}
                title={current.alt}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <video
              src={current.url}
              controls
              playsInline
              className="max-h-[72vh] w-auto max-w-full bg-black shadow-2xl"
            />
          )
        ) : (
          <img
            src={current.url}
            alt={current.alt}
            className="max-h-[72vh] w-auto max-w-full object-contain shadow-2xl"
          />
        )}

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % images.length)}
            aria-label="Next image"
            className="absolute right-3 md:right-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-charcoal/70 text-ivory transition-colors hover:border-bronze hover:bg-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption Bar */}
      <div
        className="border-t border-ivory/10 px-5 py-4 text-center md:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="mx-auto max-w-2xl text-sm text-ivory/85">
          {current.caption || current.alt}
        </p>
      </div>
    </div>
  );
};

export default Lightbox;
