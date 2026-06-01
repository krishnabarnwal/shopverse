// src/components/ProductCard.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Star, Eye, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

// Fallback shown when any image URL fails to load
const FALLBACK_IMG = "https://via.placeholder.com/400x300/f1f5f9/94a3b8?text=ShopVerse";

export default function ProductCard({ product, index = 0 }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const stockLabel =
    product.stock === 0
      ? { text: "Out of Stock", color: "text-red-500" }
      : product.stock <= 5
      ? { text: `Only ${product.stock} left`, color: "text-orange-500" }
      : { text: "In Stock", color: "text-green-600" };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden
                 hover:shadow-xl hover:shadow-slate-200/70 hover:-translate-y-1
                 transition-all duration-300 flex flex-col"
    >
      {/* ── Image ── */}
      <div
        className="relative overflow-hidden bg-slate-50 cursor-pointer"
        style={{ aspectRatio: "4/3" }}
        onClick={() => navigate(`/products/${product.id}`)}
      >
        <img
          src={imgError ? FALLBACK_IMG : product.image}
          alt={product.title}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-105
                     transition-transform duration-500 ease-out"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15
                        transition-all duration-300 flex items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
            className="opacity-0 group-hover:opacity-100 transition-all duration-200 delay-75
                       bg-white text-slate-800 rounded-full p-2.5 shadow-lg hover:bg-slate-50"
            onClick={(e) => { e.stopPropagation(); navigate(`/products/${product.id}`); }}
            title="View details"
          >
            <Eye size={16} />
          </motion.button>

          {product.stock > 0 && (
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
              className={`opacity-0 group-hover:opacity-100 transition-all duration-200 delay-100
                         rounded-full p-2.5 shadow-lg
                         ${added
                           ? "bg-green-500 text-white"
                           : "bg-slate-900 text-white hover:bg-slate-700"}`}
              onClick={handleAddToCart}
              title="Add to cart"
            >
              <AnimatePresence mode="wait" initial={false}>
                {added
                  ? <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Check size={16} />
                    </motion.span>
                  : <motion.span key="cart" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <ShoppingCart size={16} />
                    </motion.span>
                }
              </AnimatePresence>
            </motion.button>
          )}
        </div>

        {/* Discount badge */}
        {discount && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-[11px]
                          font-bold px-2.5 py-1 rounded-full shadow-sm">
            {discount}% OFF
          </div>
        )}

        {/* Out of stock */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* ── Card body ── */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <span className="text-[11px] font-bold tracking-widest uppercase text-blue-600">
          {product.category}
        </span>

        <h3
          className="text-sm font-semibold text-slate-800 leading-snug line-clamp-2
                     cursor-pointer hover:text-blue-600 transition-colors duration-200"
          onClick={() => navigate(`/products/${product.id}`)}
        >
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={12}
                className={i < Math.round(product.rating.rate)
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-slate-200 text-slate-200"} />
            ))}
          </div>
          <span className="text-[11px] text-slate-400">({product.rating.count})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-auto pt-1 flex-wrap">
          <span className="text-lg font-extrabold text-slate-900">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
          <span className={`text-[11px] font-semibold ml-auto ${stockLabel.color}`}>
            {stockLabel.text}
          </span>
        </div>

        {/* Add to cart button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={product.stock === 0}
          onClick={handleAddToCart}
          className={`mt-2 w-full py-2.5 rounded-xl text-sm font-semibold
                      flex items-center justify-center gap-2 transition-all duration-300
                      ${product.stock === 0
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                        : added
                        ? "bg-green-500 text-white shadow-md shadow-green-200"
                        : "bg-slate-900 text-white hover:bg-slate-700 shadow-sm hover:shadow-md"
                      }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span key="added" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }} className="flex items-center gap-2">
                <Check size={15} /> Added to Cart!
              </motion.span>
            ) : (
              <motion.span key="add" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }} className="flex items-center gap-2">
                <ShoppingCart size={15} />
                {product.stock === 0 ? "Unavailable" : "Add to Cart"}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}
