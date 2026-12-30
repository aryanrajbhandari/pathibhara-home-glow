import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { editorialAssets } from "@/data/assets";
import ImageFrame from "@/components/common/ImageFrame";
import SectionHeading from "@/components/common/SectionHeading";

const AboutSection = () => {
  return (
    <section className="bg-ivory py-14 md:py-28">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Editorial Image */}
          <div className="lg:col-span-6 reveal">
            <ImageFrame
              image={editorialAssets.aboutStudio}
              aspectClass="aspect-[4/3]"
              showSourceBadge
            />
            <p className="mt-3 text-xs text-stone">
              Material harmony, clean ceiling geometry, and practical structural detailing.
            </p>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-6 reveal">
            <SectionHeading
              eyebrow="About Pathibhara"
              title="Interior craft grounded in engineering discipline."
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-stone">
              <p>
                Based in Itahari, Sunsari, Pathibhara Home Decoration and Engineering Workshop brings interior finishing and practical workshop fabrication under one roof for residential and commercial spaces across eastern Nepal.
              </p>
              <p>
                Whether shaping a false ceiling with integrated lighting, lining walls with durable decorative panels, or fabricating steel supports and staircases for an extension, we focus on clean proportions, reliable materials, and straightforward site coordination.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-charcoal/10 pt-7">
              <div>
                <p className="font-display text-lg text-charcoal">Design &amp; Finish</p>
                <p className="mt-1 text-sm text-stone">
                  Interior decoration, false ceilings, lighting, and panel systems.
                </p>
              </div>
              <div>
                <p className="font-display text-lg text-charcoal">Workshop Build</p>
                <p className="mt-1 text-sm text-stone">
                  Structural framing, railings, staircases, and panel extensions.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <Link to="/about" className="editorial-link">
                Learn more about our approach
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
