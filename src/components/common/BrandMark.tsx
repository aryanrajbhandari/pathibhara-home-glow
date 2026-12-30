import { cn } from "@/lib/utils";

interface BrandMarkProps {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Refined typographic brand identity with a minimal architectural monogram.
 * Designed specifically for Pathibhara Home Decoration and Engineering Workshop.
 */
const BrandMark = ({
  tone = "dark",
  compact = false,
  className,
}: BrandMarkProps) => {
  const isLight = tone === "light";

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <img
        src="/favicon.ico"
        alt="Pathibhara Home Decoration & Engineering Workshop"
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 object-contain"
      />

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg md:text-[1.25rem] font-medium tracking-[0.02em]",
            isLight ? "text-ivory" : "text-charcoal"
          )}
        >
          Pathibhara
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 text-[0.625rem] md:text-[0.68rem] uppercase tracking-[0.16em] font-medium",
              isLight ? "text-ivory/70" : "text-stone"
            )}
          >
            Home Decoration &amp; Eng.
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandMark;
