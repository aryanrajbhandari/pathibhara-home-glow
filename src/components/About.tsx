
import { Award, Users, Clock, MapPin } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, number: "500+", label: "Happy Clients" },
    { icon: Award, number: "40", label: "SY Panel Dealers in Nepal" },
    { icon: Clock, number: "10+", label: "Years Experience" },
    { icon: MapPin, number: "1", label: "Based in Purwanchal" }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Pathibhara Home Decoration
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Your trusted partner for quality construction and home decoration services in Nepal
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Content */}
            <div className="animate-on-scroll">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Transforming Homes Across Purwanchal
              </h3>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded with a vision to transform living spaces across Nepal, Pathibhara Home Decoration 
                  has established itself as a leading name in construction and interior design services. 
                  Based in the beautiful region of Purwanchal, we bring local expertise combined with 
                  modern design principles to every project.
                </p>
                <p>
                  What sets us apart is our exclusive partnership as one of only <strong className="text-primary">40 official SY Panel dealers</strong> in 
                  all of Nepal. This prestigious designation ensures that our clients receive authentic, 
                  high-quality materials backed by manufacturer warranties and expert installation.
                </p>
                <p>
                  Our team of skilled craftsmen and designers work closely with each client to understand 
                  their vision and deliver results that exceed expectations. From complete home renovations 
                  to intricate ceiling designs, we handle every project with the same attention to detail 
                  and commitment to excellence.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1524230572899-a752b3835840?w=800&h=600&fit=crop"
                alt="Construction and decoration work"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center animate-on-scroll">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
