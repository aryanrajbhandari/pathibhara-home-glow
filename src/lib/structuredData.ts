// Structured Data for JSON-LD Schema Markup

export const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Pathibhara Home Decoration",
  "description": "Quality decoration, engineering & construction services in Nepal. Panels, awnings & more.",
  "url": "https://www.pathibharahome.com.np",
  "telephone": "+977-XXXXXXXXX",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "NP",
    "addressRegion": "Purwanchal",
    "addressLocality": "Nepal"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "27.7172",
    "longitude": "85.3240"
  },
  "openingHours": "Mo-Su 09:00-18:00",
  "priceRange": "$$",
  "currenciesAccepted": "NPR",
  "paymentAccepted": "Cash, Credit Card",
  "areaServed": "Nepal",
  "serviceArea": {
    "@type": "Country",
    "name": "Nepal"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Home Decoration Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Interior Decoration",
          "description": "Professional interior decoration services"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Exterior Decoration",
          "description": "Exterior decoration and construction services"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "SY Panel Installation",
          "description": "Official SY Panel dealer and installation services"
        }
      }
    ]
  }
};

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Pathibhara Home Decoration",
  "url": "https://www.pathibharahome.com.np",
  "description": "Quality decoration, engineering & construction services in Nepal",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.pathibharahome.com.np/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Pathibhara Home Decoration",
  "url": "https://www.pathibharahome.com.np",
  "logo": "https://www.pathibharahome.com.np/favicon.ico",
  "sameAs": [
    "https://www.facebook.com/pathibharahome",
    "https://www.instagram.com/pathibharahome"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+977-XXXXXXXXX",
    "contactType": "customer service",
    "availableLanguage": ["English", "Nepali"]
  }
};

export const breadcrumbStructuredData = (breadcrumbs: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": breadcrumbs.map((crumb, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": crumb.name,
    "item": crumb.url
  }))
});

export const serviceStructuredData = (serviceName: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": serviceName,
  "description": description,
  "provider": {
    "@type": "LocalBusiness",
    "name": "Pathibhara Home Decoration"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Nepal"
  }
}); 