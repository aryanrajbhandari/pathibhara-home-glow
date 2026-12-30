import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { useBusinessSettings } from "@/services/contentRepository";
import SectionHeading from "@/components/common/SectionHeading";
import EnquiryForm from "@/components/common/EnquiryForm";

interface ContactCTAProps {
  defaultService?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}

const ContactCTA = ({
  defaultService,
  eyebrow = "Start a Conversation",
  title = "Let's Bring Your Vision to Life.",
  description = "Reach out to discuss your home interior, panel extension, ceiling work, or workshop fabrication requirement in Itahari and surrounding areas.",
}: ContactCTAProps) => {
  const { data: businessSettings } = useBusinessSettings();
  return (
    <section
      id="contact-cta"
      className="bg-beige/65 border-t border-charcoal/10 py-14 md:py-28"
    >
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Direct Contact */}
          <div className="lg:col-span-5 reveal">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
            />

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={businessSettings.phoneHref}
                className="inline-flex items-center gap-2.5 bg-charcoal px-5 py-3 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-bronze"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={businessSettings.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-charcoal/30 bg-white px-5 py-3 text-sm font-medium text-charcoal transition-colors duration-300 hover:border-bronze hover:text-bronze"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-10 space-y-6 border-t border-charcoal/10 pt-8">
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={businessSettings.phoneHref}
                    className="mt-1 block text-base font-medium text-charcoal hover:text-bronze transition-colors"
                  >
                    {businessSettings.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                    Location
                  </p>
                  <p className="mt-1 text-base text-charcoal">
                    {businessSettings.fullLocationLabel}
                  </p>
                  {businessSettings.mapsUrl ? (
                    <a
                      href={businessSettings.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-xs text-bronze underline underline-offset-4 hover:text-charcoal transition-colors"
                    >
                      {businessSettings.streetAddressPlaceholder}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-xs text-stone">
                      {businessSettings.streetAddressPlaceholder}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                    Working Hours
                  </p>
                  <p className="mt-1 text-base text-charcoal">
                    {businessSettings.workingHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7 reveal">
            <EnquiryForm defaultService={defaultService} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
