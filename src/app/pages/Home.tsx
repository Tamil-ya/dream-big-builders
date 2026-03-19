import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { 
  Building2, 
  Users, 
  Award, 
  CheckCircle, 
  ArrowRight,
  Home as HomeIcon,
  Building,
  Hammer,
  Lightbulb
} from "lucide-react";
import project4 from '../../assets/images/project4.jpeg';
import project8 from '../../assets/images/project8.jpeg';
import project15 from '../../assets/images/project15.jpeg';
import project1 from '../../assets/images/project1.jpeg';
export function Home() {
  const services = [
    {
      icon: HomeIcon,
      title: "Residential Construction",
      description: "Custom homes built to your exact specifications with quality craftsmanship.",
    },
    {
      icon: Building,
      title: "Commercial Building",
      description: "Professional commercial construction for offices, retail, and industrial spaces.",
    },
    {
      icon: Hammer,
      title: "Renovation & Remodeling",
      description: "Transform your existing space with our expert renovation services.",
    },
    {
      icon: Lightbulb,
      title: "Design & Consultation",
      description: "Professional design services to bring your vision to life.",
    },
  ];

  const stats = [
    { number: "12+", label: "Projects Completed" },
    { number: "4+", label: "Years Experience" },
    { number: "30+", label: "Expert Team Members" },
    { number: "99%", label: "Client Satisfaction" },
  ];

  const featuredProjects = [
    {
      title: "Modern Residential Complex",
      category: "Residential",
      image: project4,
    },
    {
      title: "Luxury Home Construction",
      category: "Residential",
      image: project15,
    },
    {
      title: "Commercial Renovation",
      category: "Commercial",
      image: project8,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1603482360836-ffc37c5a86b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmclMjBjcmFuZXxlbnwxfHx8fDE3NzIyMDM5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Construction site"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/70"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">
            Building Dreams Into Reality
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-slate-200">
            Expert construction services for residential and commercial projects
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-lg text-lg transition-colors inline-flex items-center justify-center gap-2"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/projects"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg transition-colors backdrop-blur-sm border border-white/20"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl text-amber-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-slate-900">Why Choose Dream Big Builders?</h2>
            <p className="text-xl text-slate-600">Your trusted construction partner for over 25 years</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl mb-3 text-slate-900">Quality Craftsmanship</h3>
              <p className="text-slate-600">
                We deliver exceptional quality in every project, using premium materials and skilled craftsmen.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl mb-3 text-slate-900">Expert Team</h3>
              <p className="text-slate-600">
                Our experienced professionals bring decades of combined expertise to your project.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl mb-3 text-slate-900">On-Time Delivery</h3>
              <p className="text-slate-600">
                We respect your time and ensure projects are completed on schedule and within budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-slate-900">Our Services</h2>
            <p className="text-xl text-slate-600">Comprehensive construction solutions for every need</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="bg-amber-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-slate-900" />
                </div>
                <h3 className="text-xl mb-3 text-slate-900">{service.title}</h3>
                <p className="text-slate-600 mb-4">{service.description}</p>
                <Link
                  to="/services"
                  className="text-amber-600 hover:text-amber-700 inline-flex items-center gap-1"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-3 rounded-lg transition-colors"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-slate-900">Featured Projects</h2>
            <p className="text-xl text-slate-600">See our latest completed projects</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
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
                <div className="p-6 bg-white">
                  <h3 className="text-xl mb-2 text-slate-900">{project.title}</h3>
                  <Link
                    to="/projects"
                    className="text-amber-600 hover:text-amber-700 inline-flex items-center gap-1"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-lg transition-colors"
            >
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-slate-300">
            Let's discuss how we can bring your construction vision to life
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Get a Free Quote
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
