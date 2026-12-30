import { Quote } from "lucide-react";
import { businessSettings } from "@/data/business";
import { useVerifiedTestimonials } from "@/services/contentRepository";
import SectionHeading from "@/components/common/SectionHeading";

/**
 * Renders ONLY verified client testimonials.
 * When none are published yet, hides gracefully on production (unless
 * `showEmptyTestimonialsNotice` is enabled in business settings).
 */
const TestimonialsSection = () => {
  const { data: verified } = useVerifiedTestimonials();

  if (verified.length === 0) {
    if (!businessSettings.showEmptyTestimonialsNotice) {
      return null;
    }

    return (
      <section className="bg-ivory border-t border-charcoal/10 py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl border border-dashed border-charcoal/25 bg-beige/40 px-6 py-10 text-center">
            <p className="eyebrow mb-2">Client Feedback</p>
            <p className="font-display text-2xl text-charcoal">
              Verified testimonials coming soon.
            </p>
            <p className="mt-2 text-sm text-stone">
              Only authentic client reviews will be published here once confirmed.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-ivory border-t border-charcoal/10 py-20 md:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Client Voices"
          title="Trusted by homeowners & businesses."
          align="center"
          className="reveal"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {verified.map((item) => (
            <figure
              key={item.id}
              className="reveal flex flex-col justify-between border border-charcoal/10 bg-white p-8"
            >
              <div>
                <Quote
                  className="h-5 w-5 text-bronze"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <blockquote className="mt-4 font-display text-lg leading-relaxed text-charcoal">
                  “{item.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-charcoal/10 pt-4">
                <p className="text-sm font-medium text-charcoal">
                  {item.clientName}
                </p>
                <p className="text-xs text-stone">
                  {item.location}
                  {item.projectType ? ` · ${item.projectType}` : ""}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
