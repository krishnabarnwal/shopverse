// src/pages/Home.jsx — White theme matching Login.jsx / ProductDetails.jsx
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Truck, RotateCcw, Headphones } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { trending } from "../data/products";
import ProductCard from "../components/ProductCard";
import HeroBanner from '../components/HeroBanner'

const STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "12K+", label: "Products" },
  { value: "4.9★", label: "Avg Rating" },
  { value: "Free", label: "Returns" },
];

const CATEGORIES_NAV = [
  { name: "Men's Clothing", emoji: "👔", slug: "Men's Clothing", bg: "bg-blue-50", border: "border-blue-100", hover: "hover:border-blue-300" },
  { name: "Women's Clothing", emoji: "👗", slug: "Women's Clothing", bg: "bg-pink-50", border: "border-pink-100", hover: "hover:border-pink-300" },
  { name: "Jewelery", emoji: "💎", slug: "Jewelery", bg: "bg-amber-50", border: "border-amber-100", hover: "hover:border-amber-300" },
  { name: "Electronics", emoji: "🖥️", slug: "Electronics", bg: "bg-slate-50", border: "border-slate-200", hover: "hover:border-slate-400" },
];

const TRUST_BADGES = [
  { icon: Truck, title: "Free Delivery", desc: "On orders above ₹999", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: RotateCcw, title: "30-Day Returns", desc: "No questions asked", color: "text-green-600", bg: "bg-green-50" },
  { icon: ShieldCheck, title: "Secure Payments", desc: "100% protected", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: Headphones, title: "24/7 Support", desc: "Always here to help", color: "text-orange-600", bg: "bg-orange-50" },
];

export default function Home() {
  const navigate = useNavigate();
  const carouselRef = useRef(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scroll = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* ── HERO ── */}
      <HeroBanner />

      {/* ── TRUST BADGES ── */}
      <section className="bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUST_BADGES.map((badge, i) => (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className={`w-11 h-11 ${badge.bg} ${badge.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <badge.icon size={20} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{badge.title}</p>
                  <p className="text-xs text-slate-500">{badge.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORY QUICK-NAV ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="mb-8">
          <p className="text-blue-600 text-xs font-semibold tracking-widest uppercase mb-2">Shop by Category</p>
          <h2 className="text-3xl font-extrabold text-slate-900">What are you looking for?</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES_NAV.map((cat, i) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => navigate(`/products?category=${encodeURIComponent(cat.slug)}`)}
              className={`group ${cat.bg} border-2 ${cat.border} ${cat.hover}
                         rounded-2xl p-6 flex flex-col items-start gap-3
                         transition-all duration-300 text-left hover:shadow-md hover:-translate-y-0.5`}
            >
              <span className="text-4xl">{cat.emoji}</span>
              <div>
                <p className="font-bold text-slate-800 text-sm group-hover:text-slate-900">{cat.name}</p>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  Shop now <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* ── TRENDING CAROUSEL ── */}
      <section className="py-4 pb-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-blue-600 text-xs font-semibold tracking-widest uppercase mb-2">Curated for you</p>
              <h2 className="text-3xl font-extrabold text-slate-900">Trending Now</h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => scroll(-1)}
                className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center
                           text-slate-500 hover:border-slate-400 hover:text-slate-700 transition-all">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => scroll(1)}
                className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center
                           text-slate-500 hover:border-slate-400 hover:text-slate-700 transition-all">
                <ChevronRight size={18} />
              </button>
              <button onClick={() => navigate("/products")}
                className="hidden md:flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-800
                           font-semibold transition-colors ml-2">
                View All <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div ref={carouselRef} className="flex gap-5 overflow-x-auto pb-6 px-6 lg:px-12 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {trending.map((product, i) => (
            <div key={product.id} className="min-w-[270px] max-w-[270px]">
              <ProductCard product={product} index={i} />
            </div>
          ))}
          <div className="min-w-[270px] max-w-[270px] flex items-center justify-center">
            <button onClick={() => navigate("/products")}
              className="group w-full h-full min-h-[360px] border-2 border-dashed border-slate-300
                         hover:border-slate-500 rounded-2xl flex flex-col items-center justify-center
                         gap-3 transition-all duration-300 text-slate-400 hover:text-slate-700 bg-white">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">→</span>
              <span className="text-sm font-semibold">See All Products</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── SALE BANNER ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background image */}
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1600&q=80"
            alt="Electronics sale"
            className="w-full h-72 md:h-80 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent" />

          <div className="absolute inset-0 flex items-center px-10 md:px-16">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full gap-6">
              <div>
                <span className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3 block">
                  Limited Time Offer
                </span>
                <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                  Up to 40% Off<br />Electronics.
                </h3>
                <p className="text-slate-300 mt-2 text-sm">Free delivery on orders above ₹999</p>
              </div>
              <button
                onClick={() => navigate("/products?category=Electronics")}
                className="flex-shrink-0 bg-white text-slate-900 hover:bg-slate-100 px-8 py-4
                           rounded-full font-bold text-sm flex items-center gap-2
                           transition-all duration-300 hover:shadow-xl"
              >
                Shop Now <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
