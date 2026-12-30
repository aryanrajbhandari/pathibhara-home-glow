import { useState } from "react";
import { ArrowUpRight, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ImageFrame from "@/components/common/ImageFrame";
import SectionHeading from "@/components/common/SectionHeading";
import ContactCTA from "@/components/common/ContactCTA";
import { contentRepository, useServices } from "@/services/contentRepository";
import { businessSettings } from "@/data/business";
import { breadcrumbStructuredData } from "@/lib/structuredData";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

const ServicesPage = () => {
  const { data: allServices } = useServices();
  const categories = contentRepository.getServiceCategories();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredServices =
    selectedCategory === "all"
      ? allServices
      : allServices.filter((service) => service.categoryId === selectedCategory);

  useScrollReveal(`${selectedCategory}:${filteredServices.map((s) => s.id).join(",")}`);

  const breadcrumbs = [
    { name: "Home", url: `${businessSettings.domain}/` },
    { name: "Services", url: `${businessSettings.domain}/services` },
  ];

  return (
    <>
      <SEO
        title="Services"
        description="Explore interior decoration, false ceiling, wall panel, PVC/SY panel, residential, commercial, and engineering workshop service categories from Pathibhara in Itahari, Nepal."
        canonical={`${businessSettings.domain}/services`}
        structuredData={breadcrumbStructuredData(breadcrumbs)}
      />

      <section className="bg-beige/55 border-b border-charcoal/10 pt-24 pb-10 md:pt-36 md:pb-20">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Services" }]}
          />
          <div className="mt-5 md:mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              as="h1"
              eyebrow="Our Services"
              title="Interior, panel, and engineering solutions."
              description="Data-driven service categories covering interior finishing, ceiling systems, wall panels, insulated panel builds, and workshop fabrication."
            />
            <Link
              to="/cost-estimator"
              className="inline-flex shrink-0 self-start lg:self-auto items-center gap-2.5 border border-charcoal/25 bg-white px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition-colors hover:border-bronze hover:text-bronze"
            >
              <Calculator className="h-4 w-4 text-bronze" />
              SY Panel Cost Estimator
            </Link>
          </div>

          {/* Category filter */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="mt-7 md:mt-10 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "px-3 py-1.5 sm:px-4 sm:py-2 text-[0.68rem] sm:text-xs font-medium uppercase tracking-[0.1em] sm:tracking-[0.14em] transition-colors border",
                selectedCategory === "all"
                  ? "border-charcoal bg-charcoal text-ivory"
                  : "border-charcoal/20 bg-transparent text-stone hover:border-charcoal hover:text-charcoal"
              )}
            >
              All Services
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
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

      <section className="bg-ivory py-12 md:py-24">
        <div className="container">
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <article key={service.id} className="group reveal flex flex-col">
                <Link
                  to={`/services/${service.slug}`}
                  className="block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                >
                  <ImageFrame
                    image={service.image}
                    aspectClass="aspect-[4/3]"
                    showSourceBadge
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="mt-5 flex flex-1 flex-col border-b border-charcoal/15 pb-6">
                  <h2 className="font-display text-2xl font-normal text-charcoal transition-colors group-hover:text-bronze">
                    <Link to={`/services/${service.slug}`}>{service.title}</Link>
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone">
                    {service.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.idealFor.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="bg-beige/70 px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.1em] text-charcoal/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors group-hover:text-bronze"
                    >
                      View Service Details
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 border-t border-charcoal/10 pt-6 text-xs text-stone">
            Note: Service imagery is illustrative and specific candidate offerings remain editable pending final confirmation by the business owner.
          </p>
        </div>
      </section>

      <ContactCTA />
    </>
  );
};

export default ServicesPage;
