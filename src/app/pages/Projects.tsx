import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Calendar, MapPin, Tag } from "lucide-react";



// Import local project images
import project1 from '../../assets/images/project1.jpeg';
import project2 from '../../assets/images/project2.jpeg';
import project3 from '../../assets/images/project3.jpeg';
import project4 from '../../assets/images/project4.jpeg';
import project5 from '../../assets/images/project5.jpeg';
import project6 from '../../assets/images/project6.jpeg';
import project7 from '../../assets/images/project7.jpeg';
import project8 from '../../assets/images/project8.jpeg';
import project9 from '../../assets/images/project9.jpeg';
import project10 from '../../assets/images/project10.jpeg';
import project11 from '../../assets/images/project11.jpeg';
import project12 from '../../assets/images/project12.jpeg';
import project13 from '../../assets/images/project13.jpeg';
import project14 from '../../assets/images/project14.jpeg';
import project15 from '../../assets/images/project15.jpeg';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Residential", "Commercial", "Renovation"];

  const projects = [
    // Residential (5)
    {
      title: "Modern Construction Work",
      category: "Residential",
      location: "Madurai, TN",
      year: "2026",
      description: "Exterior wall finishing and design work.",
      image: project1,
    },
    {
      title: "Foundation Setup",
      category: "Residential",
      location: "Madurai, TN",
      year: "2026",
      description: "Foundation and layout for new home.",
      image: project2,
    },
    {
      title: "Night View Elevation",
      category: "Residential",
      location: "Madurai, TN",
      year: "2026",
      description: "Completed elevation with lighting effects.",
      image: project3,
    },
    {
      title: "Interior Design",
      category: "Residential",
      location: "Madurai, TN",
      year: "2026",
      description: "Modern interior with marble and lighting.",
      image: project4,
    },
    {
      title: "Entrance Ritual",
      category: "Residential",
      location: "Madurai, TN",
      year: "2026",
      description: "Traditional entrance ceremony for new home.",
      image: project5,
    },
    // Commercial (5)
    {
      title: "Ongoing Construction",
      category: "Commercial",
      location: "Madurai, TN",
      year: "2026",
      description: "Brickwork and scaffolding in progress.",
      image: project6,
    },
    {
      title: "Commercial Complex",
      category: "Commercial",
      location: "Madurai, TN",
      year: "2025",
      description: "Multi-storey commercial building construction.",
      image: project7,
    },
    {
      title: "Office Space Development",
      category: "Commercial",
      location: "Madurai, TN",
      year: "2025",
      description: "Modern office building with open floor plan.",
      image: project8,
    },
    {
      title: "Shopping Center Build",
      category: "Commercial",
      location: "Madurai, TN",
      year: "2026",
      description: "Retail space with contemporary facade design.",
      image: project9,
    },
    {
      title: "Warehouse Facility",
      category: "Commercial",
      location: "Madurai, TN",
      year: "2025",
      description: "Industrial warehouse with loading bay setup.",
      image: project10,
    },
    // Renovation (5)
    {
      title: "Terrace Renovation",
      category: "Renovation",
      location: "Madurai, TN",
      year: "2026",
      description: "Complete terrace remodel with modular fittings.",
      image: project11,
    },
    {
      title: "Bathroom Makeover",
      category: "Renovation",
      location: "Madurai, TN",
      year: "2025",
      description: "Luxury bathroom renovation with premium tiles.",
      image: project12,
    },
    {
      title: "Heritage Restoration",
      category: "Renovation",
      location: "Madurai, TN",
      year: "2025",
      description: "Restoring traditional architecture with modern amenities.",
      image: project13,
    },
    {
      title: "Floor & Wall Upgrade",
      category: "Renovation",
      location: "Madurai, TN",
      year: "2026",
      description: "Complete flooring and wall texture renovation.",
      image: project14,
    },
    {
      title: "Interior Remodeling",
      category: "Renovation",
      location: "Madurai, TN",
      year: "2025",
      description: "Enjoy theater room transformation with acoustic panels and lighting.",
      image: project15,
    },
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-slate-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">Our Projects</h1>
          <p className="text-xl md:text-2xl text-amber-50">
            Explore our portfolio of completed construction projects
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="bg-white border-b border-slate-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-lg transition-colors ${
                  activeFilter === category
                    ? "bg-amber-500 text-slate-900"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-amber-500 text-slate-900 px-3 py-1 rounded-full text-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-3 text-slate-900">{project.title}</h3>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <MapPin className="w-4 h-4 text-amber-500" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Calendar className="w-4 h-4 text-amber-500" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Tag className="w-4 h-4 text-amber-500" />
                      <span>{project.category}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-slate-600">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Our Track Record</h2>
            <p className="text-xl text-slate-300">Numbers that speak for themselves</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl text-amber-400 mb-2">500+</div>
              <div className="text-slate-300">Projects Completed</div>
            </div>
            <div>
              <div className="text-5xl text-amber-400 mb-2">2M+</div>
              <div className="text-slate-300">Sq Ft Built</div>
            </div>
            <div>
              <div className="text-5xl text-amber-400 mb-2">450+</div>
              <div className="text-slate-300">Happy Clients</div>
            </div>
            <div>
              <div className="text-5xl text-amber-400 mb-2">25</div>
              <div className="text-slate-300">Awards Won</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
