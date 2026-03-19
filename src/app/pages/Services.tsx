import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { 
  Home, 
  Building, 
  Hammer, 
  Lightbulb, 
  Ruler, 
  Wrench,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router";
import project4 from '../../assets/images/project4.jpeg';
import project8 from '../../assets/images/project8.jpeg';
import project15 from '../../assets/images/project15.jpeg';
import project1 from '../../assets/images/project1.jpeg';

export function Services() {
  const services = [
    {
      icon: Home,
      title: "Residential Construction",
      description: "Building custom homes that reflect your unique vision and lifestyle.",
      features: [
        "Custom home design and construction",
        "Single and multi-family residences",
        "Luxury home building",
        "Green and sustainable building",
        "Smart home integration",
      ],
      image: project4
    },
    {
      icon: Building,
      title: "Commercial Construction",
      description: "Professional commercial building services for businesses of all sizes.",
      features: [
        "Office buildings and complexes",
        "Retail and shopping centers",
        "Industrial facilities",
        "Hospitality and restaurants",
        "Healthcare facilities",
      ],
      image: project8,
    },
    {
      icon: Hammer,
      title: "Renovation & Remodeling",
      description: "Transform your existing space with our expert renovation services.",
      features: [
        "Kitchen and bathroom remodeling",
        "Basement finishing",
        "Room additions",
        "Historic restoration",
        "Structural modifications",
      ],
      image: project15,
    },
    {
      icon: Lightbulb,
      title: "Design & Consultation",
      description: "Professional design services to plan and visualize your project.",
      features: [
        "Architectural design",
        "3D modeling and visualization",
        "Space planning",
        "Material selection",
        "Budget planning",
      ],
      image: project1,
    },
    {
      icon: Ruler,
      title: "Project Management",
      description: "Comprehensive project oversight from concept to completion.",
      features: [
        "Timeline and budget management",
        "Contractor coordination",
        "Quality control and inspections",
        "Permits and compliance",
        "Regular progress reports",
      ],
      image: "https://images.unsplash.com/photo-1603482360836-ffc37c5a86b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmclMjBjcmFuZXxlbnwxfHx8fDE3NzIyMDM5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Wrench,
      title: "Maintenance & Support",
      description: "Ongoing maintenance and support services for completed projects.",
      features: [
        "Regular maintenance programs",
        "Emergency repairs",
        "Warranty service",
        "Seasonal inspections",
        "Long-term care plans",
      ],
      image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzcyMTg5NDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const process = [
    {
      step: "1",
      title: "Initial Consultation",
      description: "We meet with you to discuss your vision, requirements, and budget.",
    },
    {
      step: "2",
      title: "Design & Planning",
      description: "Our team creates detailed plans and designs for your approval.",
    },
    {
      step: "3",
      title: "Proposal & Contract",
      description: "We provide a comprehensive proposal with timeline and pricing.",
    },
    {
      step: "4",
      title: "Construction",
      description: "Our expert team brings your project to life with quality craftsmanship.",
    },
    {
      step: "5",
      title: "Final Walkthrough",
      description: "We ensure every detail meets your expectations before completion.",
    },
    {
      step: "6",
      title: "Ongoing Support",
      description: "We provide continued support and maintenance after project completion.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-slate-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">Our Services</h1>
          <p className="text-xl md:text-2xl text-slate-200">
            Comprehensive construction solutions tailored to your needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="bg-amber-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <h2 className="text-3xl mb-4 text-slate-900">{service.title}</h2>
                  <p className="text-lg text-slate-600 mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-1" />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`rounded-xl overflow-hidden shadow-2xl ${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-96 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-slate-900">Our Process</h2>
            <p className="text-xl text-slate-600">A proven approach to successful project delivery</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md">
                <div className="bg-amber-500 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white text-xl">
                  {item.step}
                </div>
                <h3 className="text-xl mb-3 text-slate-900">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-slate-300">
            Contact us today to discuss your construction project
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Request a Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
