import SEO from "@/components/SEO";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import FeaturedProjectsSection from "@/components/home/FeaturedProjectsSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactCTA from "@/components/common/ContactCTA";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { businessSettings } from "@/data/business";
import {
  localBusinessStructuredData,
  websiteStructuredData,
} from "@/lib/structuredData";

const HomePage = () => {
  useScrollReveal();

  return (
    <>
      <SEO
        title="Home"
        description={businessSettings.description}
        canonical={`${businessSettings.domain}/`}
        keywords="Pathibhara Home Decoration, interior decoration Itahari, engineering workshop Sunsari, false ceiling Nepal, wall panels, SY Panel"
        structuredData={[localBusinessStructuredData, websiteStructuredData]}
      />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactCTA />
    </>
  );
};

export default HomePage;
