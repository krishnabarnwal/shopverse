// src/pages/ProductDetails.jsx
// Reads from products.js so ALL 20 products open correctly
import { useCart } from '../CartContext';
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Minus, Plus, ShoppingBag, Heart, Truck, RotateCcw, ShieldCheck, CheckCircle } from 'lucide-react';
import { products } from '../data/products';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Find from our shared products.js data
    const found = products.find((p) => p.id === parseInt(id));
    if (found) {
      // Normalise: ProductDetails uses `name` and `images[]`, products.js uses `title` and `image`
      setProduct({
        ...found,
        name: found.title,
        images: [found.image],
        reviews: found.rating.count,
        rating: found.rating.rate,
        features: found.features || [],
      });
    } else {
      setProduct(null);
    }
    setSelectedImage(0);
    setQuantity(1);
    setAddedToCart(false);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (product === null && id) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">😕</p>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Product Not Found</h2>
          <p className="text-slate-500 mb-6">This product doesn't exist in our collection.</p>
          <button onClick={() => navigate('/products')}
            className="bg-slate-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-slate-700 transition-colors">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin" />
    </div>
  );

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const stockLabel =
    product.stock === 0
      ? { text: "Out of Stock", color: "text-red-500 bg-red-50 border-red-200" }
      : product.stock <= 5
      ? { text: `Only ${product.stock} left in stock`, color: "text-orange-600 bg-orange-50 border-orange-200" }
      : { text: "In Stock", color: "text-green-700 bg-green-50 border-green-200" };

  return (
    <div className="min-h-screen bg-slate-50 pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex text-sm text-slate-500 mb-8 font-medium flex-wrap gap-1">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="mx-1">/</span>
          <Link to="/products" className="hover:text-blue-600 transition-colors">Products</Link>
          <span className="mx-1">/</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-blue-600 transition-colors">{product.category}</Link>
          <span className="mx-1">/</span>
          <span className="text-slate-900 font-semibold line-clamp-1">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* Left: Image Gallery */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <div className="relative w-full aspect-square bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
              {discount && (
                <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
                  {discount}% OFF
                </div>
              )}
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
              </AnimatePresence>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, index) => (
                  <button key={index} onClick={() => setSelectedImage(index)}
                    className={`relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all duration-200
                      ${selectedImage === index ? 'border-blue-600 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'}`}>
                    <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-slate-600 font-medium text-sm">
                {product.rating} · {product.reviews} reviews
              </span>
            </div>

            {/* Stock indicator */}
            <div className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border w-fit mb-5 ${stockLabel.color}`}>
              <span className={`w-2 h-2 rounded-full ${product.stock === 0 ? 'bg-red-500' : product.stock <= 5 ? 'bg-orange-500' : 'bg-green-500'}`} />
              {stockLabel.text}
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-extrabold text-slate-900">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-slate-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="bg-red-100 text-red-600 font-bold px-3 py-1 rounded-full text-sm">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-slate-600 text-base leading-relaxed mb-6">{product.description}</p>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {product.features.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700
                                           text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200">
                    <CheckCircle size={11} className="text-green-600" /> {f}
                  </span>
                ))}
              </div>
            )}

            {/* Qty + Cart */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className="flex items-center justify-between bg-slate-100 rounded-full p-1.5 w-full sm:w-36">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all text-slate-600">
                  <Minus size={18} />
                </button>
                <span className="font-bold text-lg text-slate-900 w-6 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all text-slate-600">
                  <Plus size={18} />
                </button>
              </div>

              <motion.button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                whileHover={{ scale: product.stock > 0 ? 1.02 : 1 }}
                whileTap={{ scale: product.stock > 0 ? 0.98 : 1 }}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-full font-bold text-base
                            shadow-lg transition-all duration-300
                            ${product.stock === 0
                              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                              : addedToCart
                              ? 'bg-green-600 text-white shadow-green-200'
                              : 'bg-slate-900 text-white hover:bg-slate-700 shadow-slate-300'}`}
              >
                {addedToCart ? (
                  <><CheckCircle size={20} /> Added to Cart!</>
                ) : (
                  <><ShoppingBag size={20} />
                    {product.stock === 0 ? 'Out of Stock' : `Add to Cart · ₹${(product.price * quantity).toLocaleString('en-IN')}`}
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all flex-shrink-0
                  ${isWishlisted ? 'border-red-400 text-red-500 bg-red-50' : 'border-slate-200 text-slate-400 hover:border-slate-300 bg-white'}`}
              >
                <Heart size={22} fill={isWishlisted ? "currentColor" : "none"} />
              </motion.button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-6 border-t border-slate-100">
              {[
                { icon: Truck, title: "Free Delivery", desc: "Orders over ₹999", color: "text-blue-600", bg: "bg-blue-50" },
                { icon: RotateCcw, title: "30-Day Returns", desc: "No questions asked", color: "text-green-600", bg: "bg-green-50" },
                { icon: ShieldCheck, title: "Secure Payment", desc: "100% protected", color: "text-purple-600", bg: "bg-purple-50" },
              ].map((b) => (
                <div key={b.title} className="flex items-center gap-2.5">
                  <div className={`w-10 h-10 ${b.bg} ${b.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <b.icon size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-xs">{b.title}</p>
                    <p className="text-xs text-slate-500">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
