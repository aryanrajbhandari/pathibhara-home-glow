import { businessSettings } from "@/data/business";

/**
 * Schema.org structured data using ONLY confirmed or repository-existing business details.
 * Removed fabricated coordinates (previously pointed to Kathmandu instead of Itahari),
 * placeholder phone numbers, and unconfirmed SearchAction endpoints.
 */
export const localBusinessStructuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: businessSettings.name,
  description: businessSettings.description,
  url: businessSettings.domain,
  telephone: businessSettings.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: businessSettings.streetAddressPlaceholder,
    addressLocality: businessSettings.city,
    addressRegion: businessSettings.region,
    addressCountry: "NP",
  },
  ...(businessSettings.geo && {
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessSettings.geo.latitude,
      longitude: businessSettings.geo.longitude,
    },
  }),
  ...(businessSettings.mapsUrl && {
    hasMap: businessSettings.mapsUrl,
  }),
  areaServed: [
    {
      "@type": "City",
      name: "Itahari",
    },
    {
      "@type": "AdministrativeArea",
      name: "Sunsari",
    },
    {
      "@type": "AdministrativeArea",
      name: "Koshi Province",
    },
  ],
  sameAs: businessSettings.socials
    .filter((social) => social.platform !== "whatsapp")
    .map((social) => social.url),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: businessSettings.name,
  url: businessSettings.domain,
  description: businessSettings.description,
};

export const breadcrumbStructuredData = (
  breadcrumbs: Array<{ name: string; url: string }>
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: breadcrumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: crumb.url,
  })),
});

export const serviceStructuredData = (
  serviceName: string,
  description: string,
  url: string
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: serviceName,
  description,
  url,
  provider: {
    "@type": "LocalBusiness",
    name: businessSettings.name,
    telephone: businessSettings.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: businessSettings.city,
      addressRegion: businessSettings.region,
      addressCountry: "NP",
    },
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Koshi Province, Nepal",
  },
});
