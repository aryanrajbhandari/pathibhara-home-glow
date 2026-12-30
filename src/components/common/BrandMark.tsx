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
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          stroke={isLight ? "#C4A47D" : "#A47D52"}
          strokeWidth="1.25"
        />
        <path
          d="M11 26V10H19.5C22.5 10 24.5 11.8 24.5 14.6C24.5 17.4 22.5 19.2 19.5 19.2H11"
          stroke={isLight ? "#F5F1E9" : "#252724"}
          strokeWidth="1.5"
        />
        <line
          x1="17"
          y1="19.2"
          x2="25"
          y2="26"
          stroke={isLight ? "#C4A47D" : "#A47D52"}
          strokeWidth="1.25"
        />
      </svg>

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
