
import { Shield, Clock, Star, DollarSign, Users, Award } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Users,
      title: "Trusted by Hundreds",
      description: "Over 500 satisfied clients across Purwanchal trust us with their homes and businesses."
    },
    {
      icon: Award,
      title: "Official SY Panel Dealer",
      description: "One of only 40 authorized SY Panel dealers in Nepal, ensuring authentic quality materials."
    },
    {
      icon: DollarSign,
      title: "Affordable Pricing",
      description: "Competitive rates without compromising on quality. Transparent pricing with no hidden costs."
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "We respect your time and deliver projects on schedule, every time."
    },
    {
      icon: Star,
      title: "Quality Craftsmanship",
      description: "Skilled artisans and modern techniques ensure superior quality in every project."
    },
    {
      icon: Shield,
      title: "Warranty Protection",
      description: "Comprehensive warranty on all our work and materials for your peace of mind."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose Pathibhara?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Here's what sets us apart in the construction and home decoration industry
            </p>
          </div>

          {/* Reasons Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => {
              const IconComponent = reason.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-on-scroll group"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="mt-20 bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="animate-on-scroll">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-gray-600 font-medium">Happy Clients</div>
              </div>
              <div className="animate-on-scroll">
                <div className="text-4xl font-bold text-primary mb-2">1000+</div>
                <div className="text-gray-600 font-medium">Projects Completed</div>
              </div>
              <div className="animate-on-scroll">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-gray-600 font-medium">Years Experience</div>
              </div>
              <div className="animate-on-scroll">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-gray-600 font-medium">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
