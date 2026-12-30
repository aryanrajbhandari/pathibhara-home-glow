import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useServices } from "@/services/contentRepository";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ImageFrame from "@/components/common/ImageFrame";
import SectionHeading from "@/components/common/SectionHeading";

const ServicesSection = () => {
  const { data: allServices } = useServices();
  const featuredServices = allServices.filter((service) => service.isFeatured);
  useScrollReveal(featuredServices.map((s) => s.id).join(","));

  return (
    <section className="bg-beige/50 border-y border-charcoal/10 py-14 md:py-28">
      <div className="container">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between reveal">
          <SectionHeading
            eyebrow="Capabilities"
            title="Tailored interior & panel solutions."
            description="Explore core interior, ceiling, panel, and workshop service categories. Scopes can be adapted to your room layout, structure, and budget."
          />
          <Link to="/services" className="editorial-link shrink-0 self-start md:self-auto">
            View all services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 md:mt-14 grid gap-x-8 gap-y-9 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <article key={service.id} className="group reveal flex flex-col">
              <Link
                to={`/services/${service.slug}`}
                className="block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
              >
                <ImageFrame
                  image={service.image}
                  aspectClass="aspect-[4/3]"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </Link>

              <div className="mt-5 flex flex-1 flex-col border-b border-charcoal/15 pb-6">
                <h3 className="font-display text-2xl font-normal text-charcoal transition-colors duration-300 group-hover:text-bronze">
                  <Link to={`/services/${service.slug}`}>{service.title}</Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone">
                  {service.summary}
                </p>
                <div className="mt-5">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors group-hover:text-bronze"
                  >
                    Learn More
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-xs text-stone">
          Service photography shown above is illustrative. Final offerings and material specifications are confirmed during consultation.
        </p>
      </div>
    </section>
  );
};

export default ServicesSection;
