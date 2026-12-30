import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Maximize2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ImageFrame from "@/components/common/ImageFrame";
import SectionHeading from "@/components/common/SectionHeading";
import Lightbox from "@/components/common/Lightbox";
import ContactCTA from "@/components/common/ContactCTA";
import NotFound from "@/pages/NotFound";
import { useProjects, useServices } from "@/services/contentRepository";
import { businessSettings } from "@/data/business";
import { breadcrumbStructuredData } from "@/lib/structuredData";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: allProjects } = useProjects();
  const { data: allServices } = useServices();
  const project = slug ? allProjects.find((item) => item.slug === slug) : undefined;
  const relatedProjects = slug
    ? allProjects.filter((item) => item.slug !== slug).slice(0, 3)
    : [];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useScrollReveal(`${slug}:${allProjects.length}`);

  if (!project) {
    return <NotFound />;
  }

  const primaryImage = project.images[0];
  const canonical = `${businessSettings.domain}/projects/${project.slug}`;
  const relatedServices = project.relatedServiceSlugs
    .map((serviceSlug) => allServices.find((item) => item.slug === serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbs = [
    { name: "Home", url: `${businessSettings.domain}/` },
    { name: "Projects", url: `${businessSettings.domain}/projects` },
    { name: project.title, url: canonical },
  ];

  return (
    <>
      <SEO
        title={project.title}
        description={project.summary}
        canonical={canonical}
        image={primaryImage?.url}
        type="article"
        structuredData={breadcrumbStructuredData(breadcrumbs)}
      />

      {/* Project Header */}
      <section className="bg-beige/55 border-b border-charcoal/10 pt-24 pb-10 md:pt-36 md:pb-16">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Projects", to: "/projects" },
              { label: project.title },
            ]}
          />
          <div className="mt-7 max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow={project.categoryLabel}
              title={project.title}
              description={project.summary}
            />
          </div>
        </div>
      </section>

      {/* Main Gallery & Info */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Image Gallery */}
            <div className="lg:col-span-7 reveal space-y-4">
              {primaryImage ? (
                <div className="relative group">
                  {primaryImage.mediaType === "video" ? (
                    primaryImage.externalProvider === "youtube" ||
                    primaryImage.externalProvider === "vimeo" ? (
                      <div className="aspect-video w-full bg-black">
                        <iframe
                          src={primaryImage.url}
                          title={primaryImage.alt}
                          className="h-full w-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <video
                        src={primaryImage.url}
                        controls
                        playsInline
                        className="aspect-video w-full bg-black"
                      />
                    )
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(0)}
                        aria-label="Open image in fullscreen gallery viewer"
                        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                      >
                        <ImageFrame
                          image={primaryImage}
                          aspectClass="aspect-[4/3]"
                          priority
                          showSourceBadge
                          imgClassName="group-hover:scale-[1.02]"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(0)}
                        aria-label="Enlarge photograph"
                        className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-charcoal/85 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-bronze"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        View Larger
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="aspect-[4/3] bg-beige/70 flex items-center justify-center text-xs uppercase tracking-[0.14em] text-stone">
                  No Media Uploaded Yet
                </div>
              )}

              {project.images.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {project.images.map((image, index) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`View media ${index + 1}`}
                      className="block overflow-hidden border border-charcoal/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                    >
                      {image.mediaType === "video" && !image.thumbnailUrl ? (
                        <div className="aspect-[4/3] bg-charcoal flex items-center justify-center text-[0.65rem] uppercase tracking-[0.12em] text-ivory">
                          Video
                        </div>
                      ) : (
                        <ImageFrame
                          image={image.thumbnailUrl ? { ...image, url: image.thumbnailUrl } : image}
                          aspectClass="aspect-[4/3]"
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {project.statusNote && (
                <p className="text-xs text-stone">{project.statusNote}</p>
              )}
            </div>

            {/* Project Metadata & Description */}
            <div className="lg:col-span-5 reveal space-y-8">
              <dl className="grid grid-cols-1 gap-4 border-y border-charcoal/15 py-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                    Category
                  </dt>
                  <dd className="text-right font-medium text-charcoal">
                    {project.categoryLabel}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                    Location
                  </dt>
                  <dd className="text-right text-charcoal">{project.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                    Photo Source
                  </dt>
                  <dd className="text-right text-charcoal">
                    {project.mediaSource === "authentic"
                      ? "Authentic Site Photo"
                      : "Illustrative Concept"}
                  </dd>
                </div>
              </dl>

              <div className="space-y-4 text-base leading-relaxed text-stone">
                {project.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div>
                <h2 className="font-display text-2xl font-normal text-charcoal">
                  Scope Documented
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal/85"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.materials && project.materials.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                    Observed / Referenced Materials
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.materials.map((material) => (
                      <span
                        key={material}
                        className="border border-charcoal/15 bg-white px-3 py-1 text-xs text-charcoal"
                      >
                        {material}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {relatedServices.length > 0 && (
                <div className="pt-2">
                  <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                    Related Services
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {relatedServices.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services/${service.slug}`}
                        className="editorial-link text-xs uppercase tracking-[0.1em]"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="bg-beige/45 border-t border-charcoal/10 py-14 md:py-24">
        <div className="container">
          <div className="flex items-end justify-between gap-4 reveal">
            <SectionHeading eyebrow="More Work" title="Related Projects" />
            <Link
              to="/projects"
              className="editorial-link shrink-0 hidden sm:inline-flex"
            >
              All projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {relatedProjects.map((item) => (
              <article key={item.id} className="group reveal flex flex-col">
                <Link
                  to={`/projects/${item.slug}`}
                  className="block overflow-hidden"
                >
                  {item.images[0] ? (
                    <ImageFrame
                      image={
                        item.images[0].thumbnailUrl
                          ? { ...item.images[0], url: item.images[0].thumbnailUrl }
                          : item.images[0]
                      }
                      aspectClass="aspect-[4/3]"
                      showSourceBadge
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="aspect-[4/3] bg-beige/70 flex items-center justify-center text-[0.65rem] sm:text-xs uppercase tracking-[0.14em] text-stone">
                      No Media Yet
                    </div>
                  )}
                </Link>
                <div className="mt-2.5 sm:mt-4 flex flex-1 flex-col border-b border-charcoal/15 pb-3.5 sm:pb-5">
                  <p className="truncate text-[0.6rem] sm:text-[0.68rem] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-bronze">
                    {item.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display text-base leading-snug sm:text-xl md:text-2xl font-normal text-charcoal transition-colors group-hover:text-bronze line-clamp-2">
                    <Link to={`/projects/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <Link
                    to={`/projects/${item.slug}`}
                    className="mt-auto pt-2.5 sm:pt-3 inline-flex items-center gap-1 sm:gap-1.5 text-[0.68rem] sm:text-xs font-medium uppercase tracking-[0.08em] sm:tracking-[0.14em] text-stone transition-colors group-hover:text-bronze"
                  >
                    View Project
                    <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={project.images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <ContactCTA title="Interested in a Similar Build?" />
    </>
  );
};

export default ProjectDetailPage;
