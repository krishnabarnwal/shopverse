import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80',
    path: '/products',
    colSpan: 'md:col-span-2 md:row-span-2' // Makes this one a large featured block
  },
  {
    id: 2,
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80',
    path: '/products',
    colSpan: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 3,
    name: 'Home Decor',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    path: '/products',
    colSpan: 'md:col-span-1 md:row-span-1'
  }
];

const Categories = () => {
  // Animation variants for the scroll reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 60, damping: 20 }
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">Shop by Category</h2>
            <p className="text-gray-500 text-lg">Curated collections for your everyday needs.</p>
          </div>
          <Link to="/products" className="hidden sm:flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
            View All <ArrowUpRight size={20} />
          </Link>
        </div>

        {/* CSS Grid for Bento-Box Style Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }} // Triggers animation slightly before it enters view
          className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[600px]"
        >
          {categories.map((category) => (
            <motion.div 
              key={category.id} 
              variants={cardVariants}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${category.colSpan}`}
            >
              <Link to={category.path} className="block w-full h-full">
                
                {/* Image Container with Hover Scale */}
                <div className="w-full h-64 md:h-full overflow-hidden">
                  <motion.img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                
                {/* Text Content */}
                <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <h3 className="text-3xl font-bold text-white mb-2">{category.name}</h3>
                    <p className="text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      Explore Collection
                    </p>
                  </div>
                  
                  {/* Floating Action Button inside the card */}
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                    <ArrowUpRight size={24} />
                  </div>
                </div>

              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile View All Button */}
        <div className="mt-8 sm:hidden">
           <Link to="/products" className="flex items-center justify-center w-full gap-2 py-4 bg-gray-100 rounded-xl text-gray-900 font-semibold hover:bg-gray-200 transition-colors">
            View All Categories <ArrowUpRight size={20} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Categories;