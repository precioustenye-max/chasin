import { Users, Award, Heart, TrendingUp } from 'lucide-react';

export function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We use only premium materials and craftsmanship in every piece we create.',
    },
    {
      icon: Users,
      title: 'Customer Focused',
      description: 'Your satisfaction is our top priority. We listen and deliver excellence.',
    },
    {
      icon: Heart,
      title: 'Passion for Design',
      description: 'Every piece reflects our love for beautiful, functional furniture.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We continuously evolve with the latest trends and technologies.',
    },
  ];

  const team = [
    {
      name: 'Mbaku Nelvis',
      role: 'Founder & CEO',
      description: '15+ years in furniture design and manufacturing',
    },
    {
      name: 'Fonsah Precious',
      role: 'online Marketing Manager',
      description: 'Specialist in digital marketing and brand growth',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Operations Manager',
      description: 'Expert in quality control and customer satisfaction',
    },
    {
      name: 'David Kim',
      role: 'Sales Director',
      description: 'Dedicated to helping customers find their perfect pieces',
    },
  ];

  const stats = [
    { value: '15+', label: 'Years in Business' },
    { value: '1000+', label: 'Happy Customers' },
    { value: '5,000+', label: 'Furniture Pieces' },
    { value: '10+', label: 'Design Awards' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-50 to-amber-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl mb-6">About chasinDecor</h1>
            <p className="text-xl text-gray-600">
              For over 15 years, we've been crafting exceptional furniture that transforms houses into homes. Our commitment to quality, design, and customer satisfaction has made us a trusted name in premium furniture.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl text-amber-700 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  chasinDecor was founded in 2010 with a simple mission: to create beautiful, high-quality furniture that stands the test of time. What started as a small workshop has grown into a comprehensive furniture brand serving customers nationwide.
                </p>
                <p>
                  We believe that furniture is more than just functional objects—they're the backdrop to life's most important moments. That's why we pour our passion into every piece we create, ensuring it meets our exacting standards for quality, comfort, and style.
                </p>
                <p>
                  Today, we're proud to offer a wide range of furniture for every room in your home, from elegant living room sets to sophisticated office furniture. Our dedicated team of designers, craftspeople, and customer service professionals work together to ensure your complete satisfaction.
                </p>
              </div>
            </div>
            <div className="bg-amber-700 rounded-lg p-8 text-white">
              <h3 className="text-2xl mb-6">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Premium materials sourced from sustainable suppliers</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Expert craftsmanship with attention to every detail</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Comprehensive 5-year warranty on all products</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Free design consultation and space planning</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>White-glove delivery and installation service</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                  <value.icon className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              The passionate people behind LuxeFurniture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md">
                <div className="w-24 h-24 bg-amber-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-amber-700" />
                </div>
                <h3 className="text-xl mb-1">{member.name}</h3>
                <p className="text-amber-700 mb-3">{member.role}</p>
                <p className="text-sm text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-700 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Ready to Experience the Difference?</h2>
          <p className="text-xl mb-8 text-amber-100">
            Visit our showroom or browse our collection online
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/shop"
              className="bg-white text-amber-700 px-8 py-3 rounded-lg hover:bg-amber-50 transition-colors inline-block"
            >
              Shop Now
            </a>
            <a
              href="/contact"
              className="bg-amber-800 text-white px-8 py-3 rounded-lg hover:bg-amber-900 transition-colors inline-block"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
