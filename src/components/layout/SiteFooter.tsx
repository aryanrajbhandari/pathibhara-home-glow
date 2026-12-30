import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";
import BrandMark from "@/components/common/BrandMark";
import { useBusinessSettings, useServices } from "@/services/contentRepository";

const SiteFooter = () => {
  const currentYear = new Date().getFullYear();
  const { data: services } = useServices();
  const { data: businessSettings } = useBusinessSettings();

  const navigation = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Projects", to: "/projects" },
    { label: "Cost Estimator", to: "/cost-estimator" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container py-12 md:py-20">
        <div className="grid gap-8 sm:gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Pathibhara Home">
              <BrandMark tone="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              {businessSettings.description}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.14em] text-bronze-light">
              {businessSettings.fullLocationLabel}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ivory/50">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-ivory/80 transition-colors hover:text-bronze-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ivory/50">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-ivory/80 transition-colors hover:text-bronze-light"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ivory/50">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" />
                <a
                  href={businessSettings.phoneHref}
                  className="hover:text-bronze-light transition-colors"
                >
                  {businessSettings.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" />
                {businessSettings.mapsUrl ? (
                  <a
                    href={businessSettings.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-bronze-light transition-colors"
                  >
                    {businessSettings.streetAddressPlaceholder}
                  </a>
                ) : (
                  <span>{businessSettings.fullLocationLabel}</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" />
                <span>{businessSettings.workingHours}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 pt-4 border-t border-ivory/10">
              {businessSettings.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] text-ivory/70 transition-colors hover:text-bronze-light"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {businessSettings.name}. All rights reserved.
          </p>
          <p>
            Portfolio imagery distinguishes authentic site photography from illustrative concepts.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
