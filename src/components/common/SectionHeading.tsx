import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) => {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-xs font-medium uppercase tracking-eyebrow",
            isLight ? "text-bronze-light" : "text-bronze"
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          "font-display font-normal leading-[1.12] tracking-[-0.01em]",
          Tag === "h1"
            ? "text-4xl sm:text-5xl lg:text-[3.5rem]"
            : "text-3xl sm:text-4xl lg:text-[2.75rem]",
          isLight ? "text-ivory" : "text-charcoal"
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-4 text-base md:text-[1.05rem] leading-relaxed",
            isLight ? "text-ivory/75" : "text-stone"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
