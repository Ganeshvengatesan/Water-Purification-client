import React, { useState, useEffect } from 'react';
import { 
  Filter, 
  Star, 
  ShoppingCart, 
  Heart, 
  ChevronLeft, 
  ChevronRight,
  Search,
  ArrowUpDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../pages/Footer';
import { ProductGridSkeleton, ImageWithLoader } from '../../../components/common/SkeletonLoader';

const ProductPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [priceRange, setPriceRange] = useState(35000);
  const [selectedStorage, setSelectedStorage] = useState(['9LCapacity']);
  const [selectedSource, setSelectedSource] = useState([]);

  const products = [
    {
      id: 1,
      name: "AquaPure Ultra RO+UV+MTDS",
      category: "RO Purifiers",
      storage: "7L Storage • Active Copper Tech",
      price: 14499,
      oldPrice: 18990,
      rating: 4.8,
      reviews: 2450,
      image: "https://images.unsplash.com/photo-1585704032915-c3400ca1f963?w=500&h=500&fit=crop",
      badge: "BEST SELLER",
      badgeColor: "bg-water-500",
      tags: ["RO", "UV", "MTDS"]
    },
    {
      id: 2,
      name: "Elite Crystal 10L Pure+",
      category: "Advanced Purifiers",
      storage: "10L Storage • Alkaline Booster",
      price: 22999,
      oldPrice: 26500,
      rating: 4.9,
      reviews: 854,
      image: "https://images.unsplash.com/photo-1626242300249-17d021c1f534?w=500&h=500&fit=crop",
      badge: "PREMIUM",
      badgeColor: "bg-ocean-600",
      tags: ["RO", "UF", "ALKALINE"]
    },
    {
      id: 3,
      name: "SmartSaver Mini 7L",
      category: "Compact Series",
      storage: "7L Storage • Eco-Water Save",
      price: 8999,
      oldPrice: 12000,
      rating: 4.6,
      reviews: 1212,
      image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&h=500&fit=crop",
      tags: ["RO", "UV"]
    },
    {
      id: 4,
      name: "AquaMax High Capacity 12L",
      category: "Heavy Duty",
      storage: "12L Storage • Heavy Duty Pump",
      price: 17299,
      oldPrice: 21000,
      rating: 4.7,
      reviews: 420,
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=500&fit=crop",
      badge: "SALE",
      badgeColor: "bg-red-500",
      tags: ["RO", "UV", "COPPER"]
    }
  ];

  const storageOptions = [
    { label: '7L Capacity', id: '7LCapacity' },
    { label: '9L Capacity', id: '9LCapacity' },
    { label: '12L+ Capacity', id: '12LCapacity' }
  ];

  const sourceOptions = [
    { label: 'Borewell (High TDS)', id: 'borewell' },
    { label: 'Tanker Water', id: 'tanker' },
    { label: 'Municipal Supply', id: 'municipal' }
  ];

  const toggleFilter = (id, state, setState) => {
    if (state.includes(id)) {
      setState(state.filter(item => item !== id));
    } else {
      setState([...state, id]);
    }
  };

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleImageLoad = () => {
    setImagesLoaded(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-[1.5rem] p-6 shadow-lg shadow-slate-200/50 border border-slate-100 sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="bg-water-50 p-1.5 rounded-lg">
                    <Filter className="text-water-600" size={16} />
                  </div>
                  <h2 className="text-lg font-black text-slate-800 tracking-tight">Filters</h2>
                </div>
              </div>

              {/* Storage Capacity */}
              <div className="mb-6">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Storage Capacity</h3>
                <div className="space-y-3">
                  {storageOptions.map(opt => (
                    <label key={opt.id} className="flex items-center group cursor-pointer">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox" 
                          className="peer hidden"
                          checked={selectedStorage.includes(opt.id)}
                          onChange={() => toggleFilter(opt.id, selectedStorage, setSelectedStorage)}
                        />
                        <div className={`w-5 h-5 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${
                          selectedStorage.includes(opt.id) 
                            ? 'bg-water-500 border-water-500 shadow-md shadow-water-200' 
                            : 'border-slate-200 group-hover:border-water-300 bg-white'
                        }`}>
                          {selectedStorage.includes(opt.id) && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                        </div>
                        <span className={`ml-3 text-sm font-bold transition-colors ${
                          selectedStorage.includes(opt.id) ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-700'
                        }`}>{opt.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Water Source */}
              <div className="mb-6 pt-6 border-t border-slate-50">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Water Source</h3>
                <div className="space-y-3">
                  {sourceOptions.map(opt => (
                    <label key={opt.id} className="flex items-center group cursor-pointer">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox" 
                          className="peer hidden"
                          checked={selectedSource.includes(opt.id)}
                          onChange={() => toggleFilter(opt.id, selectedSource, setSelectedSource)}
                        />
                        <div className={`w-5 h-5 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${
                          selectedSource.includes(opt.id) 
                            ? 'bg-water-500 border-water-500 shadow-md shadow-water-200' 
                            : 'border-slate-200 group-hover:border-water-300 bg-white'
                        }`}>
                          {selectedSource.includes(opt.id) && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                        </div>
                        <span className={`ml-3 text-sm font-bold transition-colors ${
                          selectedSource.includes(opt.id) ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-700'
                        }`}>{opt.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6 pt-6 border-t border-slate-50">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Price Range</h3>
                </div>
                <div className="relative w-full h-1 bg-slate-100 rounded-full mb-4">
                  <div 
                    className="absolute top-0 left-0 h-full bg-water-500 rounded-full"
                    style={{ width: `${(priceRange / 50000) * 100}%` }}
                  ></div>
                  <input 
                    type="range" 
                    min="5000" 
                    max="50000" 
                    value={priceRange}
                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                    className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-4 bg-transparent appearance-none cursor-pointer z-10 
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
                      [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-4 
                      [&::-webkit-slider-thumb]:border-water-500 [&::-webkit-slider-thumb]:shadow-lg"
                  />
                </div>
                <div className="flex justify-between text-[11px] font-black text-slate-400">
                  <span>₹5k</span>
                  <span className="text-water-600">₹{(priceRange/1000).toFixed(0)}k+</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button className="w-full bg-water-500 hover:bg-water-600 text-white font-black py-3 rounded-xl transition-all shadow-md shadow-water-200 active:scale-[0.98] text-sm">
                  Apply Filters
                </button>
                <button className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-black py-3 rounded-xl transition-all active:scale-[0.98] text-sm">
                  Reset All
                </button>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Header Info */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 px-2">
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-1">Explore Products</h1>
                <p className="text-slate-400 font-bold text-sm">Showing <span className="text-water-600 font-extrabold">124</span> results for you</p>
              </div>
              <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] pl-3">Sort by:</span>
                <button className="flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-xl font-bold text-slate-700 text-sm hover:bg-slate-100 transition-all">
                  Most Popular <ArrowUpDown size={14} />
                </button>
              </div>
            </div>

            {/* Product Grid with Loading State */}
            {isLoading ? (
              <ProductGridSkeleton count={8} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {products.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="group bg-white rounded-[1.5rem] p-3 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 border border-slate-100 relative overflow-hidden flex flex-col h-full"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 mb-4 flex-shrink-0">
                      <ImageWithLoader
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onLoad={handleImageLoad}
                      />
                      
                      {/* Badge */}
                      {product.badge && (
                        <div className={`absolute top-3 left-3 ${product.badgeColor} text-white text-[9px] font-black px-2.5 py-1 rounded-full shadow-lg`}>
                          {product.badge}
                        </div>
                      )}
                      
                      {/* Wishlist Button */}
                      <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-all shadow-sm hover:shadow-lg active:scale-90">
                        <Heart size={16} />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="px-1 flex flex-col flex-1">
                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-2">
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} className={i < 4 ? "fill-orange-400 text-orange-400" : "fill-slate-200 text-slate-200"} />
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-slate-400">({product.reviews})</span>
                      </div>

                      <h3 className="text-[15px] font-black text-slate-800 tracking-tight group-hover:text-water-600 transition-colors line-clamp-2 h-[1.5rem] leading-tight overflow-hidden">
                        {product.name}
                      </h3>
                      
                      <div className="mb-2.5">
                        <span className="text-[10px] font-semibold text-water-600 bg-water-50 px-2.5 py-1 rounded-full uppercase tracking-tight">
                          {product.storage.split(' • ')[0]}
                        </span>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3.5 h-4 overflow-hidden">
                        {product.tags.map(tag => (
                          <span key={tag} className="text-[8px] font-black text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between  border-t border-slate-50 mt-auto">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-xl font-black text-slate-900">₹{product.price.toLocaleString()}</span>
                          </div>
                          <p className="text-[10px] font-bold text-slate-400 line-through decoration-red-400/50 decoration-2">₹{product.oldPrice.toLocaleString()}</p>
                        </div>
                        
                        <button className="w-10 h-10 bg-water-500 hover:bg-water-600 text-white rounded-xl flex items-center justify-center transition-all shadow-md shadow-water-200 active:scale-90 group/btn">
                          <ShoppingCart size={18} className="group-hover/btn:scale-110 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="mt-16 flex justify-center items-center gap-3">
              <button className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all active:scale-90">
                <ChevronLeft size={20} />
              </button>
              
              <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
                <button className="w-10 h-10 rounded-xl bg-water-500 text-white font-black text-sm shadow-lg shadow-water-200">1</button>
                <button className="w-10 h-10 rounded-xl hover:bg-slate-50 text-slate-600 font-black text-sm transition-all">2</button>
                <button className="w-10 h-10 rounded-xl hover:bg-slate-50 text-slate-600 font-black text-sm transition-all">3</button>
                <span className="px-2 text-slate-300 font-black">...</span>
                <button className="w-10 h-10 rounded-xl hover:bg-slate-50 text-slate-600 font-black text-sm transition-all">12</button>
              </div>

              <button className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all active:scale-90">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;