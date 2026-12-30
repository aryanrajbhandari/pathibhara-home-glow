import { useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ImageFrame from "@/components/common/ImageFrame";
import SectionHeading from "@/components/common/SectionHeading";
import Lightbox from "@/components/common/Lightbox";
import ContactCTA from "@/components/common/ContactCTA";
import { contentRepository, useProjects } from "@/services/contentRepository";
import { businessSettings } from "@/data/business";
import { breadcrumbStructuredData } from "@/lib/structuredData";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

const ProjectsPage = () => {
  const categories = contentRepository.getProjectCategories();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { data: allProjects } = useProjects();
  const filteredProjects =
    selectedCategory === "all"
      ? allProjects
      : allProjects.filter((project) => project.categoryId === selectedCategory);

  const galleryImages = filteredProjects
    .filter((project) => project.images.length > 0)
    .map((project) => ({
      ...project.images[0],
      caption: `${project.title} — ${project.statusNote || project.summary}`,
    }));

  useScrollReveal(`${selectedCategory}:${filteredProjects.map((p) => p.id).join(",")}`);

  const breadcrumbs = [
    { name: "Home", url: `${businessSettings.domain}/` },
    { name: "Projects", url: `${businessSettings.domain}/projects` },
  ];

  return (
    <>
      <SEO
        title="Projects"
        description="Browse authentic residential, commercial, and ceiling renovation projects documented from the Pathibhara Home Decoration and Engineering Workshop archive."
        canonical={`${businessSettings.domain}/projects`}
        structuredData={breadcrumbStructuredData(breadcrumbs)}
      />

      <section className="bg-beige/55 border-b border-charcoal/10 pt-24 pb-10 md:pt-36 md:pb-20">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Projects" }]}
          />
          <div className="mt-5 md:mt-6 max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow="Portfolio"
              title="Selected builds & site photography."
              description="Every photograph below comes directly from the existing Pathibhara repository archive. Exact client sites and final post-handover imagery will be updated once confirmed."
            />
          </div>

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-7 md:mt-10 flex flex-wrap gap-2"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "px-3 py-1.5 sm:px-4 sm:py-2 text-[0.68rem] sm:text-xs font-medium uppercase tracking-[0.1em] sm:tracking-[0.14em] transition-colors border",
                  selectedCategory === category.id
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-charcoal/20 bg-transparent text-stone hover:border-charcoal hover:text-charcoal"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-10 sm:py-16 md:py-24">
        <div className="container">
          {filteredProjects.length === 0 ? (
            <div className="border border-charcoal/15 bg-white p-12 text-center">
              <p className="font-display text-2xl text-charcoal">
                No projects in this category yet.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="mt-4 editorial-link"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-6 sm:gap-y-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14 lg:grid-cols-3">
              {filteredProjects.map((project) => {
                const primaryImage = project.images[0];
                return (
                  <article
                    key={project.id}
                    className="group reveal flex flex-col"
                  >
                    <div className="relative overflow-hidden">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                      >
                        {primaryImage ? (
                          primaryImage.mediaType === "video" && !primaryImage.thumbnailUrl ? (
                            <div className="aspect-[4/3] bg-charcoal flex items-center justify-center text-[0.65rem] sm:text-xs uppercase tracking-[0.14em] text-ivory">
                              Project Video
                            </div>
                          ) : (
                            <ImageFrame
                              image={
                                primaryImage.thumbnailUrl
                                  ? { ...primaryImage, url: primaryImage.thumbnailUrl }
                                  : primaryImage
                              }
                              aspectClass="aspect-[4/3]"
                              showSourceBadge
                              imgClassName="group-hover:scale-[1.03]"
                            />
                          )
                        ) : (
                          <div className="aspect-[4/3] bg-beige/70 flex items-center justify-center text-[0.65rem] sm:text-xs uppercase tracking-[0.14em] text-stone">
                            No Media Yet
                          </div>
                        )}
                      </Link>
                      {primaryImage && (
                        <button
                          type="button"
                          onClick={() => {
                            const galleryIdx = galleryImages.findIndex((g) => g.id === primaryImage.id);
                            if (galleryIdx >= 0) setLightboxIndex(galleryIdx);
                          }}
                          aria-label={`Open ${project.title} in gallery viewer`}
                          className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 inline-flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center bg-charcoal/80 text-ivory opacity-90 transition-all duration-200 hover:bg-bronze focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze sm:opacity-0 sm:group-hover:opacity-100"
                        >
                          <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </button>
                      )}
                    </div>

                    <div className="mt-2.5 sm:mt-5 flex flex-1 flex-col border-b border-charcoal/15 pb-3.5 sm:pb-6">
                      <p className="truncate text-[0.6rem] sm:text-[0.68rem] font-medium uppercase tracking-[0.1em] sm:tracking-[0.16em] text-bronze">
                        {project.categoryLabel}
                      </p>
                      <h2 className="mt-1 sm:mt-1.5 font-display text-base leading-snug sm:text-xl md:text-2xl font-normal text-charcoal transition-colors group-hover:text-bronze line-clamp-2">
                        <Link to={`/projects/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h2>
                      <p className="mt-1.5 sm:mt-2.5 flex-1 text-xs sm:text-sm leading-relaxed text-stone line-clamp-2 sm:line-clamp-none">
                        {project.summary}
                      </p>
                      <div className="mt-auto pt-3 sm:pt-5 flex items-center justify-between gap-2">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 sm:gap-1.5 text-[0.68rem] sm:text-xs font-medium uppercase tracking-[0.08em] sm:tracking-[0.14em] text-charcoal transition-colors group-hover:text-bronze"
                        >
                          View Project
                          <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </Link>
                        {project.isPlaceholderDetails && (
                          <span className="hidden sm:inline text-[0.65rem] uppercase tracking-[0.1em] text-stone/75">
                            Details pending
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        images={galleryImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <ContactCTA />
    </>
  );
};

export default ProjectsPage;
