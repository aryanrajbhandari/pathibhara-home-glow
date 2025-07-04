import { useState, useEffect } from 'react';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'residential', name: 'Residential' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'renovation', name: 'Renovation' }
  ];

  const projects = [
    {
      id: 1,
      title: "Modern Ceiling Design with LED Lighting",
      category: "renovation",
      image: "/lovable-uploads/90f5d4a3-a89c-4a60-960c-a8596c3bb2b9.png",
      description: "Contemporary ceiling renovation featuring geometric patterns with integrated LED strip lighting and ambient illumination"
    },
    {
      id: 2,
      title: "Two-Story Residential Construction",
      category: "residential",
      image: "/lovable-uploads/4f3e5f59-5610-4a30-a1ee-c03cd14c6444.png",
      description: "Beautiful two-story home with decorative balcony railings, modern color scheme, and quality construction"
    },
    {
      id: 3,
      title: "Commercial Building Construction",
      category: "commercial",
      image: "/lovable-uploads/2e9c3f57-47f7-427a-a7c3-76cc833f1ebe.png",
      description: "Multi-story commercial building with modern facade, glass elements, and professional finish"
    },
    {
      id: 4,
      title: "Single Story Home Construction",
      category: "residential",
      image: "/lovable-uploads/649eccfb-5645-4b73-849c-e3964b9597ba.png",
      description: "Quality single-story residential construction with covered porch and modern siding finish"
    },
    {
      id: 5,
      title: "Home Renovation and Extension",
      category: "renovation",
      image: "/lovable-uploads/6175a676-c9ad-4a0d-8529-b7489642ff45.png",
      description: "Complete home renovation including structural improvements, new stairs, and modern upgrades"
    },
    {
      id: 6,
      title: "Residential Workshop Construction",
      category: "residential",
      image: "/lovable-uploads/4c178e1f-9d57-48ba-bd3f-93b9d8a40f81.png",
      description: "Multi-purpose residential building with workshop space, modern design, and quality craftsmanship"
    }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('projects');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              Explore our portfolio of successful projects that showcase our commitment to quality and design excellence
            </p>
          </div>

          {/* Category Filter */}
          <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '400ms' }}>
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-primary hover:text-white shadow-md hover:shadow-lg'
                }`}
                style={{ animationDelay: `${600 + index * 100}ms` }}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div key={selectedCategory} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-stagger-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* View More Projects */}
          <div className={`text-center mt-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '800ms' }}>
            <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg">
              View More Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
