import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useProjects } from "@/services/contentRepository";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ImageFrame from "@/components/common/ImageFrame";
import SectionHeading from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";

const FeaturedProjectsSection = () => {
  const { data: allProjects } = useProjects();
  const featured = allProjects.filter((project) => project.isFeatured).slice(0, 4);
  useScrollReveal(featured.map((p) => p.id).join(","));

  return (
    <section className="bg-ivory py-14 md:py-28">
      <div className="container">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between reveal">
          <SectionHeading
            eyebrow="Selected Work"
            title="Authentic site builds & interior work."
            description="A transparent look at residential, commercial, and ceiling projects photographed on site from the Pathibhara archive."
          />
          <Link to="/projects" className="editorial-link shrink-0 self-start md:self-auto">
            Explore full portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 2-column e-commerce style grid on mobile, asymmetric editorial grid on md+ */}
        <div className="mt-8 md:mt-14 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-6 sm:gap-y-10 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
          {featured.map((project, index) => {
            const primaryImage = project.images[0];
            const isWide = index === 0 || index === 3;

            return (
              <article
                key={project.id}
                className={cn(
                  "group reveal flex flex-col",
                  isWide ? "md:col-span-7" : "md:col-span-5"
                )}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                >
                  {primaryImage ? (
                    <ImageFrame
                      image={primaryImage}
                      aspectClass={isWide ? "aspect-[4/3] md:aspect-[16/10]" : "aspect-[4/3]"}
                      showSourceBadge
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className={cn("bg-beige/70 flex items-center justify-center text-xs uppercase tracking-[0.14em] text-stone", isWide ? "aspect-[4/3] md:aspect-[16/10]" : "aspect-[4/3]")}>
                      No Media Yet
                    </div>
                  )}
                </Link>

                <div className="mt-2.5 sm:mt-4 flex flex-1 flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 border-b border-charcoal/12 pb-3.5 sm:pb-5">
                  <div className="min-w-0 flex-1 flex flex-col">
                    <p className="truncate text-[0.6rem] sm:text-[0.68rem] font-medium uppercase tracking-[0.1em] sm:tracking-[0.16em] text-bronze">
                      {project.categoryLabel}
                    </p>
                    <h3 className="mt-1 sm:mt-1.5 font-display text-base leading-snug sm:text-xl md:text-2xl font-normal text-charcoal transition-colors duration-300 group-hover:text-bronze line-clamp-2">
                      <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="mt-1.5 sm:mt-2 max-w-xl text-xs sm:text-sm leading-relaxed text-stone line-clamp-2 sm:line-clamp-none">
                      {project.summary}
                    </p>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="mt-auto pt-2.5 inline-flex items-center gap-1 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-charcoal transition-colors group-hover:text-bronze sm:hidden"
                    >
                      View Project
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    aria-label={`View ${project.title}`}
                    className="mt-1 hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/20 text-charcoal transition-colors duration-300 group-hover:border-bronze group-hover:bg-bronze group-hover:text-ivory"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjectsSection;
