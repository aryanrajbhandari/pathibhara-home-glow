import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ImageFrame from "@/components/common/ImageFrame";
import SectionHeading from "@/components/common/SectionHeading";
import ContactCTA from "@/components/common/ContactCTA";
import { editorialAssets, authenticSitePhotos } from "@/data/assets";
import { businessSettings } from "@/data/business";
import { breadcrumbStructuredData } from "@/lib/structuredData";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const workingPrinciples = [
  {
    title: "Measure & Understand First",
    detail:
      "Every site is different. We start by reviewing actual room proportions, structure, sunlight, and functional goals before proposing finishes.",
  },
  {
    title: "Coordinated Trades",
    detail:
      "Aligning interior decoration, false ceilings, wall panels, and steel workshop fabrication prevents awkward joints and rework on site.",
  },
  {
    title: "Straightforward Material Choices",
    detail:
      "We discuss durability, upkeep, and budget implications openly so clients can choose finishes suited to everyday living in eastern Nepal.",
  },
  {
    title: "Honest Representation",
    detail:
      "We distinguish authentic field photographs clearly from illustrative concepts and avoid exaggerated statistics or unverified claims.",
  },
];

const AboutPage = () => {
  useScrollReveal();

  const breadcrumbs = [
    { name: "Home", url: `${businessSettings.domain}/` },
    { name: "About", url: `${businessSettings.domain}/about` },
  ];

  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Pathibhara Home Decoration and Engineering Workshop in Itahari, Sunsari, Nepal — our approach to interior decoration, panels, ceilings, and workshop fabrication."
        canonical={`${businessSettings.domain}/about`}
        structuredData={breadcrumbStructuredData(breadcrumbs)}
      />

      {/* Page Hero */}
      <section className="bg-beige/55 border-b border-charcoal/10 pt-24 pb-10 md:pt-36 md:pb-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />
          <div className="mt-6 max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow="About Us"
              title="Thoughtful spaces, built with practical engineering."
              description="Pathibhara Home Decoration and Engineering Workshop serves residential and commercial clients from Itahari, Sunsari across eastern Nepal."
            />
          </div>
        </div>
      </section>

      {/* Story & Image */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 reveal">
              <ImageFrame
                image={editorialAssets.aboutStudio}
                aspectClass="aspect-[4/3]"
                showSourceBadge
              />
            </div>

            <div className="lg:col-span-6 reveal space-y-5 text-base leading-relaxed text-stone">
              <p className="eyebrow">Who We Are</p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-charcoal">
                Bridging interior finishing and workshop fabrication.
              </h2>
              <p>
                Many projects falter in the gap between how a room should look and how structural frames, panels, ceilings, and wiring actually meet on site. Pathibhara brings decoration and engineering workshop work closer together so details stay cohesive from measurement to finishing.
              </p>
              <p>
                From insulated panel extensions and exterior steel staircases to layered false ceilings and decorative wall paneling, we aim for clean lines, durable materials, and practical spaces designed for real daily use in Nepal’s climate.
              </p>
              <div className="border-l-2 border-bronze pl-5 py-1 text-sm text-charcoal/85">
                <strong>Note on SY Panel &amp; Company Profile:</strong>{" "}
                The previous website listed official SY Panel dealership status. Confirm exact founding history, dealership authorization, and team credentials with the business owner before publishing additional profile claims.
              </div>
              <div className="pt-3 flex flex-wrap gap-5">
                <Link to="/services" className="editorial-link">
                  Explore our services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/projects" className="editorial-link">
                  View site portfolio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-beige/45 border-y border-charcoal/10 py-20 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 reveal">
              <SectionHeading
                eyebrow="How We Work"
                title="Grounded, transparent, and detail-oriented."
                description="Our workflow prioritizes clarity before construction begins and clean coordination throughout execution."
              />
            </div>

            <div className="lg:col-span-8 grid gap-8 sm:grid-cols-2">
              {workingPrinciples.map((principle, index) => (
                <div
                  key={principle.title}
                  className="reveal border-t border-charcoal/15 pt-6"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-bronze">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-normal text-charcoal">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {principle.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Field Work Highlight */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 reveal">
              <SectionHeading
                eyebrow="On Site"
                title="Serving Itahari & Koshi Province."
                description="Authentic site photos in our portfolio document real panel builds, upper-floor extensions, ceilings, and metalwork across eastern Nepal."
              />
              <ul className="mt-6 space-y-3 text-sm text-charcoal/85">
                {[
                  "Residential homes & floor extensions",
                  "False ceilings & integrated LED lighting",
                  "Commercial buildings & shopfront cladding",
                  "Custom steel stairs, railings & structural framing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  to="/cost-estimator"
                  className="inline-flex items-center gap-2 border border-charcoal/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition-colors hover:border-bronze hover:text-bronze"
                >
                  Try SY Panel Cost Estimator
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4 reveal">
              <ImageFrame
                image={authenticSitePhotos.twoStoryResidential}
                aspectClass="aspect-[4/3]"
                showSourceBadge
              />
              <ImageFrame
                image={authenticSitePhotos.ceilingLighting}
                aspectClass="aspect-[4/3]"
                showSourceBadge
              />
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
};

export default AboutPage;
