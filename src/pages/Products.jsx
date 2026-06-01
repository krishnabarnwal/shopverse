// src/pages/Products.jsx — White theme matching existing site
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, Search, LayoutGrid, List } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { products, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
  { value: "name", label: "Name A–Z" },
];

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹1,000", min: 0, max: 1000 },
  { label: "₹1,000 – ₹5,000", min: 1000, max: 5000 },
  { label: "₹5,000 – ₹20,000", min: 5000, max: 20000 },
  { label: "Above ₹20,000", min: 20000, max: Infinity },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState(0);
  const [layout, setLayout] = useState("grid");

  const urlCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);

  useEffect(() => { setSelectedCategory(urlCategory); }, [urlCategory]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === "All") setSearchParams({});
    else setSearchParams({ category: cat });
    setSidebarOpen(false);
  };

  const filteredAndSorted = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== "All") list = list.filter((p) => p.category === selectedCategory);
    const range = PRICE_RANGES[priceRange];
    list = list.filter((p) => p.price >= range.min && p.price <= range.max);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    switch (sortBy) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating.rate - a.rating.rate); break;
      case "name": list.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }
    return list;
  }, [selectedCategory, priceRange, search, sortBy]);

  const SidebarContent = () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-4">Category</p>
        <div className="flex flex-col gap-1">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => handleCategoryChange(cat)}
              className={`text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${selectedCategory === cat
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent"}`}
            >
              {cat}
              <span className="ml-2 text-xs text-slate-400">
                ({products.filter((p) => cat === "All" || p.category === cat).length})
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-4">Price Range</p>
        <div className="flex flex-col gap-1">
          {PRICE_RANGES.map((range, i) => (
            <button key={range.label} onClick={() => setPriceRange(i)}
              className={`text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${priceRange === i
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent"}`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => { handleCategoryChange("All"); setPriceRange(0); setSearch(""); setSortBy("default"); }}
        className="text-sm text-slate-400 hover:text-slate-700 underline underline-offset-2 text-left transition-colors"
      >
        Reset all filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Hero banner */}
      <div className="relative bg-white border-b border-slate-100 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=80"
          alt="Products banner"
          className="w-full h-48 object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
            <p className="text-blue-600 text-xs font-bold tracking-widest uppercase mb-2">ShopVerse Collection</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
              {selectedCategory === "All" ? "All Products" : selectedCategory}
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              {filteredAndSorted.length} product{filteredAndSorted.length !== 1 && "s"} found
            </p>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden" />
            <motion.aside
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-full w-72 bg-white border-r border-slate-200 z-50 p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-slate-900">Filters</span>
                <button onClick={() => setSidebarOpen(false)}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-700">
                  <X size={18} />
                </button>
              </div>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10">
        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <SidebarContent />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button onClick={() => setSidebarOpen(true)}
                className="lg:hidden flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-600 shadow-sm transition-all">
                <SlidersHorizontal size={15} /> Filters
              </button>

              <div className="relative flex-1 min-w-[180px]">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Search products…" value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm
                             text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400
                             focus:ring-2 focus:ring-blue-100 transition-all shadow-sm" />
              </div>

              <div className="relative">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-slate-200 rounded-xl pl-4 pr-9 py-2.5
                             text-sm text-slate-700 focus:outline-none focus:border-blue-400 transition-all
                             cursor-pointer shadow-sm">
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>

              <div className="flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                <button onClick={() => setLayout("grid")}
                  className={`p-2 rounded-lg transition-all ${layout === "grid" ? "bg-slate-900 text-white" : "text-slate-400 hover:text-slate-700"}`}>
                  <LayoutGrid size={15} />
                </button>
                <button onClick={() => setLayout("list")}
                  className={`p-2 rounded-lg transition-all ${layout === "list" ? "bg-slate-900 text-white" : "text-slate-400 hover:text-slate-700"}`}>
                  <List size={15} />
                </button>
              </div>
            </div>

            {/* Active filter chips */}
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCategory !== "All" && (
                <span className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  {selectedCategory}
                  <button onClick={() => handleCategoryChange("All")}><X size={11} /></button>
                </span>
              )}
              {priceRange !== 0 && (
                <span className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  {PRICE_RANGES[priceRange].label}
                  <button onClick={() => setPriceRange(0)}><X size={11} /></button>
                </span>
              )}
              {search && (
                <span className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  "{search}"
                  <button onClick={() => setSearch("")}><X size={11} /></button>
                </span>
              )}
            </div>

            {/* Grid / List */}
            <AnimatePresence mode="wait">
              {filteredAndSorted.length === 0 ? (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-32 gap-4 text-center bg-white rounded-2xl border border-slate-200">
                  <span className="text-6xl">🔍</span>
                  <p className="text-slate-500 text-lg font-medium">No products match your filters.</p>
                  <button onClick={() => { handleCategoryChange("All"); setPriceRange(0); setSearch(""); }}
                    className="text-blue-600 text-sm font-semibold underline underline-offset-2 hover:text-blue-800">
                    Clear all filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`${layout}-${selectedCategory}-${sortBy}`}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                  className={layout === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                    : "flex flex-col gap-4"}
                >
                  {filteredAndSorted.map((product, i) =>
                    layout === "grid" ? (
                      <ProductCard key={product.id} product={product} index={i} />
                    ) : (
                      <motion.div key={product.id}
                        initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="group flex gap-4 bg-white border border-slate-200 hover:border-slate-300
                                   hover:shadow-md rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer"
                        onClick={() => (window.location.href = `/products/${product.id}`)}
                      >
                        <div className="w-32 flex-shrink-0 bg-slate-50 flex items-center justify-center p-3">
                          <img src={product.image} alt={product.title}
                            className="h-24 w-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300" />
                        </div>
                        <div className="flex flex-col justify-center py-4 pr-5 flex-1 gap-1.5">
                          <span className="text-[11px] font-bold tracking-widest uppercase text-blue-600">{product.category}</span>
                          <p className="text-sm font-semibold text-slate-800 line-clamp-1">{product.title}</p>
                          <p className="text-xs text-slate-400 line-clamp-1">{product.description}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-base font-extrabold text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
                            <span className="text-xs text-yellow-500 font-semibold">★ {product.rating.rate}</span>
                          </div>
                        </div>
                      </motion.div>
                    )
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
