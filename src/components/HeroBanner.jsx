import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

import techFinds from '../assets/Hero Banners/Cool Tech Finds & Gadgets.jpg'
import download from '../assets/Hero Banners/download.jpg'
import shoes from '../assets/Hero Banners/Shoes Web Banner _ Trendy Banner _ Social Media Banner - Md Mahedi Hassan.jpg'
import smartGadgets from '../assets/Hero Banners/Upgrade your lifestyle with the latest smart gadgets 📱✨ From must-have tech accessories to everyday.jpg'
import clothing from "../assets/Hero Banners/Women's & Men's Clothing, Shop Online Fashion.jpg"

const SLIDES = [
  {
    id: 1,
    image: clothing,
    tag: '✦ New Season — Monsoon 2026',
    tagStyle: 'bg-blue-500/20 text-blue-200',
    title: 'Shop the Universe\nof Style.',
    subtitle: "Premium fashion for men & women — curated for the modern Indian shopper.",
    overlay: 'from-slate-900/85 via-slate-900/40 to-transparent',
    primaryBtn: { label: 'Browse Fashion', path: '/products?category=Women\'s Clothing' },
    secondaryBtn: { label: 'View All', path: '/products' },
  },
  {
    id: 2,
    image: techFinds,
    tag: '⚡ Cool Tech Finds',
    tagStyle: 'bg-cyan-500/20 text-cyan-200',
    title: 'Gadgets You\nWill Love.',
    subtitle: 'Discover the coolest tech accessories and must-have gadgets of 2026.',
    overlay: 'from-slate-950/88 via-slate-950/40 to-transparent',
    primaryBtn: { label: 'Shop Gadgets', path: '/products?category=Electronics' },
    secondaryBtn: { label: 'See Deals', path: '/products' },
  },
  {
    id: 3,
    image: smartGadgets,
    tag: '📱 Upgrade Your Lifestyle',
    tagStyle: 'bg-violet-500/20 text-violet-200',
    title: 'Smart Tech for\nEveryday Life.',
    subtitle: 'From smart accessories to daily essentials — tech that fits your life.',
    overlay: 'from-violet-950/88 via-violet-950/40 to-transparent',
    primaryBtn: { label: 'Explore Now', path: '/products?category=Electronics' },
    secondaryBtn: { label: 'View All', path: '/products' },
  },
  {
    id: 4,
    image: shoes,
    tag: '👟 Trending Footwear',
    tagStyle: 'bg-orange-500/20 text-orange-200',
    title: 'Step Into\nYour Style.',
    subtitle: 'Trendy shoes and footwear for every occasion. New arrivals every week.',
    overlay: 'from-orange-950/85 via-orange-950/35 to-transparent',
    primaryBtn: { label: 'Shop Footwear', path: '/products?category=Footwear' },
    secondaryBtn: { label: 'View All', path: '/products' },
  },
  {
    id: 5,
    image: download,
    tag: '🔥 Hot Deals',
    tagStyle: 'bg-red-500/20 text-red-200',
    title: 'Up to 40% Off\nTop Brands.',
    subtitle: 'Limited time offers on electronics, fashion & more. Free delivery above ₹999.',
    overlay: 'from-slate-900/88 via-slate-900/40 to-transparent',
    primaryBtn: { label: 'Grab Deals', path: '/products' },
    secondaryBtn: { label: 'View All', path: '/products' },
  },
]

const DURATION = 4500

export default function HeroBanner() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const rafRef = useRef(null)
  const startRef = useRef(Date.now())
  const elapsedRef = useRef(0)

  const goTo = useCallback((index) => {
    cancelAnimationFrame(rafRef.current)
    setCurrent((index + SLIDES.length) % SLIDES.length)
    elapsedRef.current = 0
    startRef.current = Date.now()
    setProgress(0)
  }, [])

  useEffect(() => {
    if (paused) return
    const tick = () => {
      const elapsed = elapsedRef.current + (Date.now() - startRef.current)
      const pct = Math.min((elapsed / DURATION) * 100, 100)
      setProgress(pct)
      if (elapsed >= DURATION) {
        setCurrent(c => (c + 1) % SLIDES.length)
        elapsedRef.current = 0
        startRef.current = Date.now()
        setProgress(0)
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [paused, current])

  const togglePause = () => {
    if (paused) {
      startRef.current = Date.now()
    } else {
      elapsedRef.current += Date.now() - startRef.current
      cancelAnimationFrame(rafRef.current)
    }
    setPaused(p => !p)
  }

  const slide = SLIDES[current]

  return (
    <section className="relative w-full min-h-[90vh] overflow-hidden bg-slate-900">

      {/* Background image crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.overlay}`} />
        </motion.div>
      </AnimatePresence>

      {/* Slide content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 flex items-center min-h-[90vh] py-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55 }}
            className="max-w-xl"
          >
            <span className={`inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5 ${slide.tagStyle}`}>
              {slide.tag}
            </span>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight text-white mb-5 whitespace-pre-line">
              {slide.title}
            </h1>

            <p className="text-white/75 text-lg leading-relaxed mb-8">
              {slide.subtitle}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate(slide.primaryBtn.path)}
                className="group bg-white text-slate-900 hover:bg-slate-100 font-bold px-7 py-3.5
                           rounded-full flex items-center gap-2 text-sm transition-all duration-200"
              >
                {slide.primaryBtn.label}
                <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={() => navigate(slide.secondaryBtn.path)}
                className="border-2 border-white/30 hover:border-white/60 text-white/90
                           hover:text-white px-7 py-3.5 rounded-full text-sm font-semibold
                           transition-all duration-200 backdrop-blur-sm"
              >
                {slide.secondaryBtn.label}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Prev arrow */}
      <button
        onClick={() => goTo(current - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full
                   bg-white/10 border border-white/25 text-white hover:bg-white/25
                   flex items-center justify-center transition-all backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Next arrow */}
      <button
        onClick={() => goTo(current + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full
                   bg-white/10 border border-white/25 text-white hover:bg-white/25
                   flex items-center justify-center transition-all backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? 'w-7 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Pause/play */}
      <button
        onClick={togglePause}
        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/30
                   border border-white/20 text-white flex items-center justify-center
                   hover:bg-black/50 transition-all"
        aria-label={paused ? 'Play' : 'Pause'}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/15 z-20">
        <div
          className="h-full bg-white/60 transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

    </section>
  )
}