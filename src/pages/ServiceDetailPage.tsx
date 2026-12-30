import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ImageFrame from "@/components/common/ImageFrame";
import SectionHeading from "@/components/common/SectionHeading";
import ContactCTA from "@/components/common/ContactCTA";
import NotFound from "@/pages/NotFound";
import { useServices } from "@/services/contentRepository";
import { businessSettings } from "@/data/business";
import {
  breadcrumbStructuredData,
  serviceStructuredData,
} from "@/lib/structuredData";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ServiceDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: allServices } = useServices();
  const service = slug ? allServices.find((item) => item.slug === slug) : undefined;
  const relatedServices = slug
    ? allServices.filter((item) => item.slug !== slug).slice(0, 3)
    : [];

  useScrollReveal(`${slug}:${allServices.length}`);

  if (!service) {
    return <NotFound />;
  }

  const canonical = `${businessSettings.domain}/services/${service.slug}`;
  const breadcrumbs = [
    { name: "Home", url: `${businessSettings.domain}/` },
    { name: "Services", url: `${businessSettings.domain}/services` },
    { name: service.title, url: canonical },
  ];

  return (
    <>
      <SEO
        title={service.title}
        description={service.summary}
        canonical={canonical}
        image={service.image.url}
        structuredData={[
          serviceStructuredData(service.title, service.summary, canonical),
          breadcrumbStructuredData(breadcrumbs),
        ]}
      />

      {/* Hero Header */}
      <section className="bg-beige/55 border-b border-charcoal/10 pt-24 pb-10 md:pt-36 md:pb-20">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Services", to: "/services" },
              { label: service.title },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                as="h1"
                eyebrow="Service Category"
                title={service.title}
                description={service.summary}
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact-cta"
                  className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-bronze"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                {service.slug === "pvc-sy-panel-solutions" && (
                  <Link
                    to="/cost-estimator"
                    className="inline-flex items-center gap-2 border border-charcoal/25 bg-white px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-bronze hover:text-bronze"
                  >
                    Open Cost Estimator
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageFrame
                image={service.image}
                aspectClass="aspect-[4/3]"
                priority
                showSourceBadge
              />
            </div>
          </div>
        </div>
      </section>

      {/* Details & Scope */}
      <section className="bg-ivory py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 reveal space-y-5">
              <p className="eyebrow">Overview</p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-charcoal">
                Practical detailing aligned with your space.
              </h2>
              {service.description.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-stone">
                  {paragraph}
                </p>
              ))}

              <div className="pt-6 border-t border-charcoal/10">
                <h3 className="font-display text-2xl font-normal text-charcoal">
                  Typical Scope &amp; Approach
                </h3>
                <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {service.highlights.map((item) => (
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
            </div>

            {/* Process & Ideal For */}
            <div className="lg:col-span-5 reveal space-y-8">
              <div className="border border-charcoal/10 bg-white p-7 sm:p-8">
                <p className="eyebrow mb-4">Process</p>
                <ol className="space-y-5">
                  {service.processSteps.map((step, index) => (
                    <li
                      key={step.title}
                      className="border-t border-charcoal/10 pt-4 first:border-t-0 first:pt-0"
                    >
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-bronze">
                        Step 0{index + 1}
                      </p>
                      <p className="mt-1 font-display text-xl text-charcoal">
                        {step.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-charcoal/10 bg-beige/45 p-7">
                <p className="eyebrow mb-3">Well Suited For</p>
                <div className="flex flex-wrap gap-2">
                  {service.idealFor.map((use) => (
                    <span
                      key={use}
                      className="bg-white border border-charcoal/10 px-3 py-1.5 text-xs uppercase tracking-[0.1em] text-charcoal"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-beige/45 border-t border-charcoal/10 py-16 md:py-24">
        <div className="container">
          <div className="flex items-end justify-between gap-4 reveal">
            <SectionHeading eyebrow="Explore Further" title="Related Services" />
            <Link to="/services" className="editorial-link shrink-0 hidden sm:inline-flex">
              All services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((item) => (
              <article key={item.id} className="group reveal flex flex-col">
                <Link
                  to={`/services/${item.slug}`}
                  className="block overflow-hidden"
                >
                  <ImageFrame
                    image={item.image}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="mt-4 border-b border-charcoal/15 pb-5">
                  <h3 className="font-display text-2xl font-normal text-charcoal transition-colors group-hover:text-bronze">
                    <Link to={`/services/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <Link
                    to={`/services/${item.slug}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-stone transition-colors group-hover:text-bronze"
                  >
                    Learn More
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        defaultService={service.title}
        title={`Plan Your ${service.title} Project.`}
      />
    </>
  );
};

export default ServiceDetailPage;
