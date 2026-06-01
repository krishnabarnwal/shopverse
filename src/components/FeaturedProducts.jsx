import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

// Full product database with originalPrice for discounts
const products = [
  {
    id: 1, name: 'Wireless Headphones Pro', price: 14999, originalPrice: 18999, category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2, name: 'Minimalist Smart Watch', price: 19999, originalPrice: 24999, category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3, name: 'Air Glide Sneakers', price: 8999, originalPrice: 11999, category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4, name: 'Premium Travel Backpack', price: 4999, originalPrice: 6999, category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5, name: 'Mechanical Keyboard', price: 10999, originalPrice: 13999, category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6, name: 'Aviator Sunglasses', price: 7999, originalPrice: 9999, category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 7, name: 'Ceramic Coffee Mug', price: 999, originalPrice: 1299, category: 'Home Decor',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 8, name: 'Cotton Crew T-Shirt', price: 1499, originalPrice: 1999, category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Products() {
  const [searchTerm, setSearchTerm] = useState('');

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  // Filter products based on search
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">All Products</h1>
            <p className="mt-2 text-gray-500 font-medium">Discover our complete collection</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
              />
            </div>
            <button className="p-2.5 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm flex-shrink-0">
              <Filter size={20} />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredProducts.map((product) => (
              <motion.div 
                key={product.id}
                variants={cardVariants}
                className="group relative bg-white rounded-2xl p-4 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100"
              >
                {/* Image Container */}
                <div className="relative w-full h-64 rounded-xl overflow-hidden mb-4 bg-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <div className="flex gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <button className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:bg-gray-100 hover:scale-110 transition-all">
                        <ShoppingBag size={20} />
                      </button>
                      <Link to={`/products/${product.id}`} className="bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-gray-800 hover:scale-110 transition-all">
                        <Eye size={20} />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div>
                  <p className="text-sm text-blue-600 font-bold mb-1 tracking-wide uppercase text-xs">{product.category}</p>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">
                    <Link to={`/products/${product.id}`} className="hover:text-blue-600 transition-colors">
                      {product.name}
                    </Link>
                  </h3>
                  
                  {/* Pricing and Discount Badge */}
                  <div className="mt-4 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    
                    {product.originalPrice && (
                      <span className="text-red-600 text-xs font-extrabold">
                        Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')} 
                        ({Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%)
                      </span>
                    )}
                  </div>
                  
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-24">
            <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your search terms or filters.</p>
          </div>
        )}

      </div>
    </div>
  );
}