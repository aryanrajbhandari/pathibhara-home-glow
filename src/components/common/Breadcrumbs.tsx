import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: "dark" | "light";
  className?: string;
}

const Breadcrumbs = ({
  items,
  tone = "dark",
  className,
}: BreadcrumbsProps) => {
  const isLight = tone === "light";

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center flex-wrap gap-1.5 text-xs", className)}
    >
      <ol className="flex items-center flex-wrap gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={cn(
                    "h-3.5 w-3.5",
                    isLight ? "text-ivory/50" : "text-stone/60"
                  )}
                  aria-hidden="true"
                />
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={cn(
                    "transition-colors duration-200 uppercase tracking-[0.12em]",
                    isLight
                      ? "text-ivory/75 hover:text-ivory"
                      : "text-stone hover:text-charcoal"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    "uppercase tracking-[0.12em] font-medium",
                    isLight ? "text-ivory" : "text-charcoal"
                  )}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
