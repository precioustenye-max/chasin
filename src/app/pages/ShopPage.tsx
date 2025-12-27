import { useState } from 'react';
import { Filter, Star, Heart, Eye, ShoppingBag, TrendingUp, Sparkles, Tag } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('all');

  const categories = ['All', 'Sofas', 'Beds', 'Chairs', 'Tables', 'Office', 'Storage'];

  const products = [
    {
      id: 1,
      name: 'Modern Sectional Sofa',
      category: 'Sofas',
      price: 1299,
      oldPrice: 1599,
      image: 'https://images.unsplash.com/photo-1763565909003-46e9dfb68a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NTk4NzkwMnww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Elegant L-shaped sectional sofa perfect for modern living spaces',
      rating: 4.8,
      reviews: 124,
      badge: 'Best Seller',
      colors: ['#8B7355', '#2C2C2C', '#E5E5E5'],
    },
    {
      id: 2,
      name: 'Luxury King Bed',
      category: 'Beds',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Premium upholstered king bed with elegant headboard',
      rating: 4.9,
      reviews: 89,
      badge: 'New',
      colors: ['#F5F5DC', '#696969', '#2C3E50'],
    },
    {
      id: 3,
      name: 'Executive Office Desk',
      category: 'Office',
      price: 899,
      image: 'https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Professional workspace desk with ample storage',
      rating: 4.7,
      reviews: 156,
      colors: ['#8B4513', '#000000', '#FFFFFF'],
    },
    {
      id: 4,
      name: 'Designer Armchair',
      category: 'Chairs',
      price: 599,
      oldPrice: 799,
      image: 'https://images.unsplash.com/photo-1763565909003-46e9dfb68a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NTk4NzkwMnww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Contemporary armchair with premium upholstery',
      rating: 4.6,
      reviews: 78,
      badge: 'Sale',
      colors: ['#D4AF37', '#4A4A4A', '#E8E8E8'],
    },
    {
      id: 5,
      name: 'Dining Table Set',
      category: 'Tables',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1698133469198-2459cff8665d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjByb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Elegant dining table with 6 matching chairs',
      rating: 4.8,
      reviews: 92,
      badge: 'Best Seller',
      colors: ['#8B7355', '#3E2723'],
    },
    {
      id: 6,
      name: 'Velvet Accent Sofa',
      category: 'Sofas',
      price: 1499,
      image: 'https://images.unsplash.com/photo-1763565909003-46e9dfb68a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NTk4NzkwMnww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Luxurious velvet sofa in multiple color options',
      rating: 4.9,
      reviews: 134,
      badge: 'New',
      colors: ['#004D40', '#880E4F', '#1A237E', '#F57C00'],
    },
    {
      id: 7,
      name: 'Ergonomic Office Chair',
      category: 'Office',
      price: 449,
      oldPrice: 599,
      image: 'https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjA4ODkyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Comfortable ergonomic chair for long work hours',
      rating: 4.7,
      reviews: 203,
      badge: 'Sale',
      colors: ['#000000', '#424242', '#E0E0E0'],
    },
    {
      id: 8,
      name: 'Storage Cabinet',
      category: 'Storage',
      price: 699,
      image: 'https://images.unsplash.com/photo-1698133469198-2459cff8665d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjByb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NjA4ODkyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Versatile storage solution with multiple compartments',
      rating: 4.5,
      reviews: 67,
      colors: ['#8B7355', '#FFFFFF'],
    },
  ];

  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    
    let priceMatch = true;
    if (priceRange === 'under500') priceMatch = product.price < 500;
    else if (priceRange === '500-1000') priceMatch = product.price >= 500 && product.price < 1000;
    else if (priceRange === '1000-2000') priceMatch = product.price >= 1000 && product.price < 2000;
    else if (priceRange === 'over2000') priceMatch = product.price >= 2000;

    return categoryMatch && priceMatch;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Banner */}
        <div className="mb-8 bg-gradient-to-r from-amber-600 to-amber-800 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-6 w-6" />
              <span className="text-sm">Special Offer</span>
            </div>
            <h1 className="text-4xl mb-2">Shop Our Collection</h1>
            <p className="text-xl text-amber-100">
              Up to 40% off selected items • Free shipping over $500
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="h-5 w-5 text-amber-700" />
                <h2 className="text-xl">Filters</h2>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="mb-3 text-gray-900">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category
                          ? 'bg-amber-700 text-white'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="mb-3 text-gray-900">Price Range</h3>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="all"
                      checked={priceRange === 'all'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">All Prices</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="under500"
                      checked={priceRange === 'under500'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">Under $500</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="500-1000"
                      checked={priceRange === '500-1000'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">$500 - $1,000</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="1000-2000"
                      checked={priceRange === '1000-2000'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">$1,000 - $2,000</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value="over2000"
                      checked={priceRange === 'over2000'}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">Over $2,000</span>
                  </label>
                </div>
              </div>

              {/* Special Offers Card */}
              <div className="mt-6 bg-amber-50 rounded-lg p-4 border border-amber-200">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="h-5 w-5 text-amber-700" />
                  <h3 className="text-gray-900">Special Deals</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Don't miss out on limited-time offers</p>
                <button className="w-full bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition-colors text-sm">
                  View All Deals
                </button>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="text-gray-600">
                Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white rounded-lg border border-gray-300 hover:border-amber-700 transition-colors text-sm">
                  Sort by: Featured
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    
                    {/* Badge */}
                    {product.badge && (
                      <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
                        product.badge === 'Best Seller' ? 'bg-amber-700 text-white' :
                        product.badge === 'New' ? 'bg-green-500 text-white' :
                        'bg-red-500 text-white'
                      }`}>
                        {product.badge}
                      </div>
                    )}

                    {/* Discount Badge */}
                    {product.oldPrice && (
                      <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                      </div>
                    )}

                    {/* Quick Action Buttons */}
                    <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="bg-white p-2 rounded-full shadow-lg hover:bg-amber-700 hover:text-white transition-colors">
                        <Heart className="h-5 w-5" />
                      </button>
                      <button className="bg-white p-2 rounded-full shadow-lg hover:bg-amber-700 hover:text-white transition-colors">
                        <Eye className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm text-amber-700 mb-2">{product.category}</p>
                    <h3 className="text-lg mb-2 group-hover:text-amber-700 transition-colors">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating)
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    {/* Color Options */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs text-gray-500">Colors:</span>
                      <div className="flex gap-1">
                        {product.colors.map((color, index) => (
                          <button
                            key={index}
                            className="w-6 h-6 rounded-full border-2 border-gray-200 hover:border-amber-700 transition-colors"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        {product.oldPrice && (
                          <p className="text-sm text-gray-400 line-through">${product.oldPrice.toLocaleString()}</p>
                        )}
                        <p className="text-2xl text-amber-700">${product.price.toLocaleString()}</p>
                      </div>
                      <button className="bg-amber-700 text-white p-3 rounded-lg hover:bg-amber-800 transition-colors">
                        <ShoppingBag className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg">
                <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-xl text-gray-600">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}