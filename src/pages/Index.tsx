import { useEffect } from 'react';
import SEO from '../components/SEO';
import { businessStructuredData, breadcrumbStructuredData } from '../lib/structuredData';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Testimonials from '../components/Testimonials';
import WhyChooseUs from '../components/WhyChooseUs';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Index = () => {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach((el) => observer.observe(el));

    return () => {
      animateElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const breadcrumbs = [
    { name: 'Home', url: 'https://www.pathibharahome.com.np/' }
  ];

  return (
    <>
      <SEO 
        title="Home"
        description="Transform your spaces with Pathibhara Home Decoration. Professional construction and home decoration services in Purwanchal, Nepal. Official SY Panel dealer with trusted quality."
        canonical="https://www.pathibharahome.com.np/"
        keywords="home decoration, construction, renovation, Nepal, Purwanchal, SY Panel, interior design, ceiling design, home improvement"
        structuredData={[
          businessStructuredData,
          breadcrumbStructuredData(breadcrumbs)
        ]}
      />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Hero />
          <About />
          <Services />
          <Projects />
          <WhyChooseUs />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
