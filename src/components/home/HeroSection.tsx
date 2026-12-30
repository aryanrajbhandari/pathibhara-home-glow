import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { editorialAssets } from "@/data/assets";
import { businessSettings } from "@/data/business";

const HeroSection = () => {
  return (
    <section
      aria-label="Introduction"
      className="relative min-h-[88svh] sm:min-h-[94vh] flex items-end overflow-hidden bg-charcoal"
    >
      {/* Full-bleed editorial background image */}
      <img
        src={editorialAssets.heroInterior.url}
        alt={editorialAssets.heroInterior.alt}
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Restrained directional scrim for crisp editorial legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/85 via-charcoal-deep/35 to-charcoal-deep/30"
      />

      {/* Content */}
      <div className="container relative z-10 pb-16 pt-32 sm:pb-20 md:pb-24">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-eyebrow text-ivory/85">
            <MapPin className="h-3.5 w-3.5 text-bronze-light" aria-hidden="true" />
            <span>{businessSettings.fullLocationLabel}</span>
          </div>

          <h1 className="font-display text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal leading-[1.08] tracking-[-0.015em] text-ivory">
            Transforming Spaces. Creating Experiences.
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ivory/85">
            Thoughtful interior decoration and engineering solutions for beautiful, functional spaces.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2.5 bg-ivory px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors duration-300 hover:bg-bronze hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 border border-ivory/45 bg-charcoal-deep/25 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory backdrop-blur-[2px] transition-colors duration-300 hover:border-ivory hover:bg-ivory/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Subtle image provenance label */}
        <p className="mt-10 text-[0.65rem] uppercase tracking-[0.14em] text-ivory/50">
          Illustrative interior concept photography — authentic site builds featured in Projects.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
