import { Helmet } from "react-helmet-async";
import { businessSettings } from "@/data/business";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  type?: "website" | "article";
  structuredData?: object | object[];
  keywords?: string;
  noIndex?: boolean;
}

const SEO = ({
  title,
  description,
  canonical = businessSettings.domain,
  image = `${businessSettings.domain}/images/hero-interior.jpg`,
  type = "website",
  structuredData,
  keywords,
  noIndex = false,
}: SEOProps) => {
  const fullTitle =
    title === "Home"
      ? `${businessSettings.name} | Itahari, Nepal`
      : `${title} | ${businessSettings.shortName} Home Decoration`;

  const resolvedImage = image.startsWith("http")
    ? image
    : `${businessSettings.domain}${image}`;

  const schemaItems = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonical} />
      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:site_name" content={businessSettings.name} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImage} />

      {/* JSON-LD Structured Data */}
      {schemaItems.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
