import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Award, Users, Target, Heart, CheckCircle } from "lucide-react";

export function About() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering superior quality and craftsmanship.",
    },
    {
      icon: Users,
      title: "Teamwork",
      description: "Our collaborative approach ensures seamless coordination and outstanding results.",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Attention to detail and accuracy in every aspect of our construction work.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "We build trust through honest communication and ethical business practices.",
    },
  ];

  const milestones = [
    { year: "2022", event: "Dream Big Builders Founded" },
    { year: "2023", event: "Completed 4th Project" },
    { year: "2024", event: "Expanded to Commercial Construction" },
    { year: "2025", event: "Reached 10+ Completed Projects" },
    { year: "2026", event: "Awarded Best Entrepreneur of the Year" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-slate-900">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1765378025255-5c2ff04563f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXIlMjBibHVlcHJpbnR8ZW58MXx8fHwxNzcyMjAzOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Construction team"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">About Us</h1>
          <p className="text-xl md:text-2xl text-slate-200">
            Building trust, quality, and excellence since 2001
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6 text-slate-900">Our Story</h2>
              <p className="text-lg text-slate-600 mb-4">
                Dream Big Builders was founded in 2022 with a simple mission: to bring dreams to life through exceptional construction services. What started as a small residential construction company has grown into a full-service construction firm serving both residential and commercial clients.
              </p>
              <p className="text-lg text-slate-600 mb-4">
                Over the past 4 years, we've completed more than 12+ projects, each one testament to our commitment to quality, innovation, and customer satisfaction. Our team of expert builders, architects, and project managers work tirelessly to ensure every project exceeds expectations.
              </p>
              <p className="text-lg text-slate-600">
                Today, we're proud to be one of the region's most trusted construction companies, known for our integrity, craftsmanship, and dedication to building lasting relationships with our clients.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1603482360836-ffc37c5a86b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmclMjBjcmFuZXxlbnwxfHx8fDE3NzIyMDM5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Construction site"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-slate-900">Our Core Values</h2>
            <p className="text-xl text-slate-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl mb-3 text-slate-900">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-slate-900">Our Journey</h2>
            <p className="text-xl text-slate-600">25 years of growth and achievement</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-amber-500"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="bg-white p-6 rounded-xl shadow-md inline-block">
                      <div className="text-2xl text-amber-600 mb-2">{milestone.year}</div>
                      <div className="text-lg text-slate-900">{milestone.event}</div>
                    </div>
                  </div>
                  <div className="hidden md:flex w-8 h-8 bg-amber-500 rounded-full border-4 border-white shadow-lg items-center justify-center z-10">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Our Expert Team</h2>
            <p className="text-xl text-slate-300">
              100+ skilled professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            {/* <div>
              <div className="text-5xl text-amber-400 mb-3">50+</div>
              <div className="text-xl mb-2">Licensed Contractors</div>
              <p className="text-slate-400">Experienced professionals managing every project detail</p>
            </div> */}
            <div>
              <div className="text-5xl text-amber-400 mb-3">30+</div>
              <div className="text-xl mb-2">Skilled Craftsmen</div>
              <p className="text-slate-400">Expert builders bringing your vision to life</p>
            </div>
            <div>
              <div className="text-5xl text-amber-400 mb-3">20+</div>
              <div className="text-xl mb-2">Support Staff</div>
              <p className="text-slate-400">Dedicated team ensuring smooth operations</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
