
import { Home, Palette, Hammer, Wrench, Lightbulb, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Complete Home Renovation",
      description: "Transform your entire living space with our comprehensive renovation services, from planning to completion."
    },
    {
      icon: Palette,
      title: "Interior Design",
      description: "Professional interior design services that reflect your style and maximize your space's potential."
    },
    {
      icon: Hammer,
      title: "Construction Services",
      description: "Quality construction work including extensions, structural modifications, and new builds."
    },
    {
      icon: Wrench,
      title: "Ceiling Design & Installation",
      description: "Specialized ceiling solutions including false ceilings, decorative designs, and modern installations."
    },
    {
      icon: Lightbulb,
      title: "Electrical & Lighting",
      description: "Complete electrical solutions and modern lighting designs to illuminate your spaces perfectly."
    },
    {
      icon: Shield,
      title: "SY Panel Installation",
      description: "Official SY Panel dealer providing authentic products with professional installation and warranty."
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive construction and decoration services tailored to bring your vision to life
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 animate-on-scroll"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-primary/10 to-orange-100 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Ready to Transform Your Space?
              </h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Contact us today for a free consultation and let our experts help you create the perfect space for your needs.
              </p>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Get Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
