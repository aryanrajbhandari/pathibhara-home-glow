import { Compass, Layers, MessageSquare, ShieldCheck, Wrench, MapPin } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";

const pillars = [
  {
    icon: Layers,
    title: "Interior & Engineering Together",
    description:
      "Decoration, panel cladding, ceiling lighting, and steel fabrication planned together so transitions stay clean on site.",
  },
  {
    icon: Compass,
    title: "Practical Space Planning",
    description:
      "Every layout starts from real room dimensions, natural light, electrical drops, and everyday usability.",
  },
  {
    icon: Wrench,
    title: "Workshop-Backed Fabrication",
    description:
      "Railings, staircases, gates, and structural panel supports are measured and prepared directly to fit your site.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Material Guidance",
    description:
      "Clear explanations of panel options, ceiling boards, finishes, and maintenance needs before work begins.",
  },
  {
    icon: MessageSquare,
    title: "Direct Local Communication",
    description:
      "Speak directly over phone or WhatsApp for site visits, scope updates, and straightforward quotation discussions.",
  },
  {
    icon: MapPin,
    title: "Rooted in Itahari & Koshi",
    description:
      "Serving homes, shops, and commercial buildings across Itahari, Sunsari, and neighboring eastern Nepal towns.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="bg-charcoal text-ivory py-14 md:py-28">
      <div className="container">
        <div className="grid gap-9 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 reveal">
            <SectionHeading
              eyebrow="Why Pathibhara"
              title="Built on clarity, craft, and accountability."
              description="We focus on dependable execution and honest scope—without inflated claims or unnecessary complexity."
              tone="light"
            />
          </div>

          <div className="lg:col-span-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="reveal border-t border-ivory/15 pt-6"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-5 w-5 text-bronze-light"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="text-xs tracking-[0.16em] text-ivory/35">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-normal text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
