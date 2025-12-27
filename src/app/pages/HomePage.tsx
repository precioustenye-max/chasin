import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Award, Clock, Star, Quote, Sofa, Bed, Armchair, Lamp, Users, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function HomePage() {
  const featuredProducts = [
    {
      id: 1,
      name: 'Modern Sofa',
      category: 'Living Room',
      price: '$1,299',
      image: 'https://images.unsplash.com/photo-1763565909003-46e9dfb68a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NTk4NzkwMnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      name: 'Luxury Bedroom Set',
      category: 'Bedroom',
      price: '$2,499',
      image: 'https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      name: 'Executive Office Desk',
      category: 'Office',
      price: '$899',
      image: 'https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const features = [
    {
      icon: Truck,
      title: 'Free Delivery',
      description: 'Free shipping on orders over $500',
    },
    {
      icon: Shield,
      title: '5-Year Warranty',
      description: 'Quality guaranteed for years',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Only the finest materials',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Always here to help you',
    },
  ];

  const categories = [
    {
      name: 'Living Room',
      icon: Sofa,
      count: '250+ Items',
      image: 'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2MDgxMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Bedroom',
      icon: Bed,
      count: '180+ Items',
      image: 'https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Office',
      icon: Armchair,
      count: '120+ Items',
      image: 'https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Lighting',
      icon: Lamp,
      count: '90+ Items',
      image: 'https://images.unsplash.com/photo-1698133469198-2459cff8665d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjByb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const testimonials = [
    {
      name: 'binda joel',
      role: 'Homeowner',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      rating: 5,
      text: 'The quality of furniture is exceptional! Our living room has been completely transformed. Highly recommend chasinDecor.',
    },
    {
      name: 'onachi Desmond',
      role: 'Interior Designer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      rating: 5,
      text: 'I always recommend chasinDecor to my clients. Their selection and quality are unmatched in the industry.',
    },
    {
      name: 'sunjo princely',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      rating: 5,
      text: 'Furnished our entire office with their products. Professional service and stunning furniture that impresses clients.',
    },
  ];

  const stats = [
    { icon: Users, value: '50,000+', label: 'Happy Customers' },
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: Sofa, value: '5,000+', label: 'Products' },
    { icon: TrendingUp, value: '98%', label: 'Satisfaction Rate' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZpbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2MDgxMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Luxury Living Room"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-amber-700/10 rounded-full blur-3xl"></div>
        
        {/* Animated Shapes */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-amber-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white/50 rounded-full animate-pulse delay-100"></div>
        <div className="absolute bottom-1/4 right-1/2 w-2 h-2 bg-amber-300 rounded-full animate-pulse delay-200"></div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <div className="inline-block mb-4 px-4 py-2 bg-amber-700/90 text-white rounded-full text-sm backdrop-blur-sm">
              ✨ Premium Furniture Collection 2025
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6 text-white leading-tight">
              Transform Your Space with Premium Furniture
            </h1>
            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
              Discover elegant designs for every room in your home. From living rooms to offices, we have everything you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="bg-amber-700 text-white px-8 py-4 rounded-lg hover:bg-amber-800 transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2 shadow-lg"
              >
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/interior-design"
                className="bg-white/90 backdrop-blur-sm text-amber-700 px-8 py-4 rounded-lg border-2 border-white hover:bg-white transition-all transform hover:scale-105 inline-flex items-center justify-center shadow-lg"
              >
                Design Services
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">Explore our handpicked selection of premium furniture</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="aspect-w-4 aspect-h-3">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm text-amber-700 mb-2">{product.category}</p>
                  <h3 className="text-xl mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl text-amber-700">{product.price}</span>
                    <button className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 transition-colors"
            >
              View All Products
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-700 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Need Help with Interior Design?</h2>
          <p className="text-xl mb-8 text-amber-100">
            Our expert designers are ready to transform your space into something extraordinary
          </p>
          <Link
            to="/interior-design"
            className="bg-white text-amber-700 px-8 py-3 rounded-lg hover:bg-amber-50 transition-colors inline-block"
          >
            Explore Design Services
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Explore Categories</h2>
            <p className="text-xl text-gray-600">Discover a wide range of furniture for every room</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <div key={category.name} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="aspect-w-4 aspect-h-3">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                    <category.icon className="h-8 w-8 text-amber-700" />
                  </div>
                  <h3 className="text-xl mb-2">{category.name}</h3>
                  <p className="text-gray-600">{category.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Customer Testimonials</h2>
            <p className="text-xl text-gray-600">Hear what our satisfied customers have to say</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                    <Star className="h-8 w-8 text-amber-700" />
                  </div>
                  <p className="text-gray-600 mb-2">{testimonial.text}</p>
                  <div className="flex items-center">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 object-cover rounded-full mr-2"
                    />
                    <div>
                      <h3 className="text-xl mb-1">{testimonial.name}</h3>
                      <p className="text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Why Choose Us?</h2>
            <p className="text-xl text-gray-600">Experience the difference with LuxeFurniture</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-amber-600 to-amber-800 rounded-2xl p-8 md:p-12 lg:p-16 text-white text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl mb-4">Subscribe to Our Newsletter</h2>
              <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
                Get exclusive deals, design tips, and early access to new collections
              </p>
              <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button
                  type="submit"
                  className="bg-white text-amber-700 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap"
                >
                  Subscribe Now
                </button>
              </form>
              <p className="text-sm text-amber-200 mt-4">
                Join 10,000+ subscribers. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-16 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-700 rounded-full blur-3xl"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-amber-700 rounded-full text-sm mb-4">
                Limited Time Offer
              </div>
              <h2 className="text-5xl mb-6">New Year Sale - Up to 40% Off</h2>
              <p className="text-xl text-gray-300 mb-8">
                Refresh your home for less. Shop our biggest sale of the year with massive discounts on selected furniture.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  className="bg-amber-700 text-white px-8 py-4 rounded-lg hover:bg-amber-800 transition-colors inline-flex items-center justify-center gap-2"
                >
                  Shop Sale Items
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <div className="flex items-center gap-4 text-amber-300">
                  <div>
                    <div className="text-3xl">48</div>
                    <div className="text-sm">Hours</div>
                  </div>
                  <div className="text-2xl">:</div>
                  <div>
                    <div className="text-3xl">32</div>
                    <div className="text-sm">Minutes</div>
                  </div>
                  <div className="text-2xl">:</div>
                  <div>
                    <div className="text-3xl">15</div>
                    <div className="text-sm">Seconds</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-xl p-6 text-gray-900">
                  <h3 className="text-2xl mb-4">Featured Deal</h3>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1763565909003-46e9dfb68a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NTk4NzkwMnww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Featured Deal"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 line-through">$1,299</p>
                      <p className="text-3xl text-amber-700">$779</p>
                    </div>
                    <div className="bg-red-500 text-white px-4 py-2 rounded-full">
                      -40%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-amber-700 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Need Help with Interior Design?</h2>
          <p className="text-xl mb-8 text-amber-100">
            Our expert designers are ready to transform your space into something extraordinary
          </p>
          <Link
            to="/interior-design"
            className="bg-white text-amber-700 px-8 py-3 rounded-lg hover:bg-amber-50 transition-colors inline-block"
          >
            Explore Design Services
          </Link>
        </div>
      </section>
    </div>
  );
}