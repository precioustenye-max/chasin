import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CheckCircle2, Palette, Ruler, Lightbulb, Users2, Clock, DollarSign, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function InteriorDesignPage() {
  const designProjects = [
    {
      id: 1,
      title: 'Modern Living Room',
      category: 'Living Room',
      description: 'Contemporary living space with clean lines and neutral tones',
      image: 'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2MDgxMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '6 weeks',
      budget: '$15,000',
    },
    {
      id: 2,
      title: 'Executive Office',
      category: 'Office',
      description: 'Professional workspace designed for productivity and style',
      image: 'https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '4 weeks',
      budget: '$12,000',
    },
    {
      id: 3,
      title: 'Luxury Bedroom Suite',
      category: 'Bedroom',
      description: 'Elegant bedroom design with premium finishes',
      image: 'https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '5 weeks',
      budget: '$18,000',
    },
    {
      id: 4,
      title: 'Elegant Dining Room',
      category: 'Dining Room',
      description: 'Sophisticated dining space perfect for entertaining',
      image: 'https://images.unsplash.com/photo-1698133469198-2459cff8665d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjByb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '3 weeks',
      budget: '$10,000',
    },
    {
      id: 5,
      title: 'Upscale Bar Lounge',
      category: 'Bar / Lounge',
      description: 'Stylish lounge area with premium bar furniture',
      image: 'https://images.unsplash.com/photo-1573668200361-62e141908294?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXIlMjBsb3VuZ2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjYwODg5Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '8 weeks',
      budget: '$25,000',
    },
    {
      id: 6,
      title: 'Cozy Living Space',
      category: 'Living Room',
      description: 'Warm and inviting living room design',
      image: 'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2MDgxMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '4 weeks',
      budget: '$13,000',
    },
  ];

  const services = [
    {
      title: 'Space Planning',
      description: 'Optimize your layout for functionality and flow',
    },
    {
      title: 'Color Consultation',
      description: 'Expert guidance on color palettes and finishes',
    },
    {
      title: 'Furniture Selection',
      description: 'Curated furniture pieces that match your style',
    },
    {
      title: '3D Visualization',
      description: 'See your design come to life before installation',
    },
    {
      title: 'Project Management',
      description: 'Full oversight from concept to completion',
    },
    {
      title: 'Custom Solutions',
      description: 'Bespoke furniture and built-in designs',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-50 to-amber-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl mb-6">Interior Design Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your space with our professional interior design services. From residential to commercial projects, we bring your vision to life.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Our Design Services</h2>
            <p className="text-xl text-gray-600">Comprehensive solutions for every design need</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-amber-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl mb-2">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Design Portfolio</h2>
            <p className="text-xl text-gray-600">
              Explore our recent projects across various spaces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designProjects.map((project) => (
              <div key={project.id} className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="aspect-w-4 aspect-h-3">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <p className="text-sm text-amber-300 mb-1">{project.category}</p>
                    <h3 className="text-xl mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-200">{project.description}</p>
                    <div className="flex items-center mt-4">
                      <Clock className="h-4 w-4 text-amber-300 mr-2" />
                      <p className="text-sm text-gray-200">{project.duration}</p>
                    </div>
                    <div className="flex items-center mt-2">
                      <DollarSign className="h-4 w-4 text-amber-300 mr-2" />
                      <p className="text-sm text-gray-200">{project.budget}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Our Design Process</h2>
            <p className="text-xl text-gray-600">From concept to completion in four simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'We discuss your vision, needs, and budget',
                icon: Users2,
              },
              {
                step: '02',
                title: 'Concept Design',
                description: 'Create mood boards and initial concepts',
                icon: Palette,
              },
              {
                step: '03',
                title: 'Development',
                description: 'Refine details and select materials',
                icon: Ruler,
              },
              {
                step: '04',
                title: 'Implementation',
                description: 'Bring the design to life with precision',
                icon: Lightbulb,
              },
            ].map((phase, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-6xl text-amber-700/20 mb-4">{phase.step}</div>
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-700 rounded-full mb-4">
                    <phase.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl mb-2">{phase.title}</h3>
                  <p className="text-gray-600">{phase.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-amber-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Design Packages</h2>
            <p className="text-xl text-gray-600">Choose the perfect package for your project</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Essential',
                price: '$2,500',
                description: 'Perfect for single room makeovers',
                features: [
                  'Initial consultation (2 hours)',
                  'Space planning & layout',
                  'Color & material palette',
                  'Furniture recommendations',
                  'Shopping list',
                  'Email support',
                ],
                popular: false,
              },
              {
                name: 'Professional',
                price: '$7,500',
                description: 'Ideal for complete home transformations',
                features: [
                  'Everything in Essential',
                  'Multiple room design',
                  '3D renderings (2 views)',
                  'Custom furniture design',
                  'Project management',
                  'Priority phone support',
                  'Two revision rounds',
                ],
                popular: true,
              },
              {
                name: 'Luxury',
                price: '$15,000+',
                description: 'Full-service design for discerning clients',
                features: [
                  'Everything in Professional',
                  'Unlimited rooms',
                  'Full 3D walkthrough',
                  'Bespoke furniture & millwork',
                  'White-glove installation',
                  'Dedicated design team',
                  'Unlimited revisions',
                  'Art & accessories curation',
                ],
                popular: false,
              },
            ].map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-8 ${
                  pkg.popular
                    ? 'ring-2 ring-amber-700 shadow-2xl scale-105'
                    : 'shadow-md hover:shadow-xl transition-shadow'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-amber-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="text-2xl mb-2">{pkg.name}</h3>
                <div className="text-4xl text-amber-700 mb-2">{pkg.price}</div>
                <p className="text-gray-600 mb-6">{pkg.description}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-amber-700 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block w-full text-center px-6 py-3 rounded-lg transition-colors ${
                    pkg.popular
                      ? 'bg-amber-700 text-white hover:bg-amber-800'
                      : 'bg-gray-100 text-amber-700 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Showcase */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Transformations</h2>
            <p className="text-xl text-gray-600">See the dramatic before and after results</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                before: 'https://images.unsplash.com/photo-1698133469198-2459cff8665d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjByb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOXww&ixlib=rb-4.1.0&q=80&w=1080',
                after: 'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2MDgxMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
                title: 'Living Room Makeover',
                description: 'From dated to modern contemporary',
              },
              {
                before: 'https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
                after: 'https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
                title: 'Bedroom Transformation',
                description: 'Creating a luxurious retreat',
              },
            ].map((project, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-2xl mb-4">{project.title}</h3>
                <p className="text-gray-600 mb-6">{project.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-2">Before</p>
                    <ImageWithFallback
                      src={project.before}
                      alt="Before"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-2">After</p>
                    <ImageWithFallback
                      src={project.after}
                      alt="After"
                      className="w-full h-48 object-cover rounded-lg ring-2 ring-amber-700"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-700 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-amber-100 max-w-2xl mx-auto">
            Get in touch with our design team to discuss your interior design needs
          </p>
          <Link
            to="/contact"
            className="bg-white text-amber-700 px-8 py-3 rounded-lg hover:bg-amber-50 transition-colors inline-block"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}