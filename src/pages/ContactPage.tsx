import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import SectionHeading from "@/components/common/SectionHeading";
import EnquiryForm from "@/components/common/EnquiryForm";
import { useBusinessSettings } from "@/services/contentRepository";
import {
  breadcrumbStructuredData,
  localBusinessStructuredData,
} from "@/lib/structuredData";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ContactPage = () => {
  useScrollReveal();
  const { data: businessSettings } = useBusinessSettings();

  const breadcrumbs = [
    { name: "Home", url: `${businessSettings.domain}/` },
    { name: "Contact", url: `${businessSettings.domain}/contact` },
  ];

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Pathibhara Home Decoration and Engineering Workshop in Itahari, Sunsari, Nepal for consultations, panel work, ceilings, and custom fabrication enquiries."
        canonical={`${businessSettings.domain}/contact`}
        structuredData={[
          localBusinessStructuredData,
          breadcrumbStructuredData(breadcrumbs),
        ]}
      />

      <section className="bg-beige/55 border-b border-charcoal/10 pt-24 pb-10 md:pt-36 md:pb-20">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Contact" }]}
          />
          <div className="mt-6 max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow="Contact"
              title="Let's Bring Your Vision to Life."
              description="Reach out for site visits, interior decoration plans, false ceiling work, panel builds, or engineering workshop enquiries across Itahari and Sunsari."
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Contact Details */}
            <div className="lg:col-span-5 reveal space-y-8">
              <div className="border border-charcoal/10 bg-white p-7 sm:p-8 space-y-6">
                <h2 className="font-display text-2xl font-normal text-charcoal">
                  Direct Contact Details
                </h2>

                <div className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-bronze" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                      Phone
                    </p>
                    <a
                      href={businessSettings.phoneHref}
                      className="mt-1 block text-lg font-medium text-charcoal hover:text-bronze transition-colors"
                    >
                      {businessSettings.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-bronze" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                      WhatsApp
                    </p>
                    <a
                      href={businessSettings.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-base font-medium text-charcoal hover:text-bronze transition-colors"
                    >
                      Start a WhatsApp chat
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-bronze" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
                      Workshop &amp; Service Area
                    </p>
                    <p className="mt-1 text-base text-charcoal">
                      {businessSettings.fullLocationLabel}
                    </p>
                    <p className="mt-0.5 text-sm text-stone">
                      {businessSettings.streetAddressPlaceholder}
                    </p>
                    {businessSettings.mapsUrl && (
                      <a
                        href={businessSettings.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-bronze hover:text-charcoal transition-colors"
                      >
                        Open in Google Maps
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-bronze" />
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

              <div className="border border-charcoal/10 bg-beige/45 p-7 sm:p-8">
                <p className="eyebrow mb-4">Social Profiles</p>
                <div className="grid grid-cols-2 gap-3">
                  {businessSettings.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-charcoal/15 bg-white px-4 py-3 text-sm font-medium text-charcoal transition-colors hover:border-bronze hover:text-bronze"
                    >
                      {social.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-xs text-stone">
                  Social links and phone number were carried over from the previous site repository; confirm active accounts before final launch.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 reveal">
              <EnquiryForm />
            </div>
          </div>

          {businessSettings.mapsEmbedUrl && (
            <div className="mt-14 reveal border border-charcoal/12 bg-white p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3">
                <div>
                  <p className="eyebrow">Find Us</p>
                  <p className="font-display text-xl text-charcoal">
                    {businessSettings.streetAddressPlaceholder}
                  </p>
                </div>
                {businessSettings.mapsUrl && (
                  <a
                    href={businessSettings.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-charcoal/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition-colors hover:border-bronze hover:text-bronze"
                  >
                    Get Directions
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-beige/60">
                <iframe
                  title="Pathibhara Home Decoration and Engineering Workshop Location Map"
                  src={businessSettings.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default ContactPage;
