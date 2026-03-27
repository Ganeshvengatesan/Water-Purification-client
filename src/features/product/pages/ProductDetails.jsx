import React, { useState } from 'react';
import { 
  Star, 
  ShoppingCart, 
  ShieldCheck, 
  Zap, 
  Truck, 
  RefreshCcw, 
  Lock,
  ChevronRight,
  Info,
  CheckCircle2,
  Droplets,
  Wrench,
  Clock,
  ThumbsUp,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../pages/Footer';

const ProductDetails = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('Specifications');

  const product = {
    name: "AquaPure Pro Nexa RO+UV+UF",
    badge: "BEST SELLER",
    description: "7-Stage Advanced Purification with Smart LED Indicators & Copper Infusion",
    rating: 4.8,
    reviewCount: 120,
    price: 499.00,
    originalPrice: 649.00,
    discount: "Save 23%",
    emi: "EMI starts at $42/mo. No cost EMI available.",
    images: [
      "https://images.unsplash.com/photo-1585704032915-c3400ca1f963?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1626242300249-17d021c1f534?w=800&h=800&fit=crop"
    ],
    highlights: [
      { icon: ShieldCheck, text: "7-Stage Deep Purification Technology" },
      { icon: Droplets, text: "12L Large Storage Tank for Big Families" },
      { icon: Zap, text: "High Flow Rate: 15 Liters per hour" },
      { icon: Wrench, text: "Free Installation & 1-Year On-site Warranty" }
    ],
    specs: [
      { label: "Purification Method", value: "RO + UV + UF + TDS Controller" },
      { label: "Storage Capacity", value: "12 Liters" },
      { label: "Filtration Stages", value: "7 Stages" },
      { label: "Duty Cycle", value: "Up to 75 Liters / Day" },
      { label: "Weight", value: "8.5 kg" }
    ],
    benefits: [
      { 
        title: "Smart LED Panel", 
        description: "Real-time alerts for filter change, tank full status, and water quality monitoring.",
        icon: Zap 
      },
      { 
        title: "Zero Water Wastage", 
        description: "Advanced recovery technology that minimizes water waste during purification.",
        icon: Droplets 
      }
    ],
    reviews: [
      {
        id: 1,
        author: "John Doe",
        date: "2 weeks ago",
        rating: 5,
        title: "Excellent purification and service!",
        content: "The water tastes incredibly pure and fresh. The installation was done within 24 hours of delivery. The smart indicators are very helpful in monitoring the filter status.",
        verified: true
      },
      {
        id: 2,
        author: "Anna Smith",
        date: "1 month ago",
        rating: 4,
        title: "Great product, slightly noisy pump",
        content: "Purification is top-notch. My only minor gripe is that the booster pump makes a slight humming sound while filling, but it's not a dealbreaker given the water quality.",
        verified: true
      }
    ]
  };

  const tabs = ['Specifications', 'Installation Details', 'Maintenance Cycle', 'Filter Life'];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm font-medium text-slate-400 mb-8">
          <span className="hover:text-water-600 cursor-pointer transition-colors">Home</span>
          <ChevronRight size={14} />
          <span className="hover:text-water-600 cursor-pointer transition-colors">Water Purifiers</span>
          <ChevronRight size={14} />
          <span className="text-slate-900 font-bold">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Left: Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square rounded-[3rem] overflow-hidden bg-slate-50 border border-slate-100 shadow-2xl shadow-slate-200/50"
            >
              <img 
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    activeImage === idx 
                      ? 'border-water-500 shadow-lg shadow-water-100' 
                      : 'border-transparent hover:border-slate-200 bg-slate-50'
                  }`}
                >
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex-col">
            <div className="mb-4">
              <span className="bg-water-50 text-water-600 text-[10px] font-black px-3 py-1 rounded-full tracking-wider uppercase inline-block mb-3">
                {product.badge}
              </span>
              <h1 className="text-3xl font-black text-slate-900 leading-tight mb-3 tracking-tight">
                {product.name}
              </h1>
              <p className="text-base text-slate-500 font-medium leading-relaxed max-w-lg">
                {product.description}
              </p>
            </div>

            <div className="flex items-center gap-4 mb-6 py-3 border-y border-slate-100">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-orange-400 text-orange-400" : "fill-slate-200 text-slate-200"} />
                  ))}
                </div>
                <span className="text-base font-black text-slate-900 ml-1">{product.rating}</span>
              </div>
              <div className="h-4 w-[1px] bg-slate-200"></div>
              <span className="text-water-600 text-sm font-bold hover:underline cursor-pointer">{product.reviewCount} Reviews</span>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-3xl font-black text-slate-900">${product.price.toFixed(2)}</span>
                <span className="text-xl font-bold text-slate-300 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="bg-green-100 text-green-600 text-[11px] font-black px-2 py-0.5 rounded-lg">
                  {product.discount}
                </span>
              </div>
              <p className="text-slate-400 font-medium italic text-xs">{product.emi}</p>
            </div>

            {/* Quick Highlights */}
            <div className="bg-slate-50/50 rounded-[2.5rem] p-8 border border-slate-100 mb-10">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Quick Highlights</h3>
              <div className="grid grid-cols-1 gap-5">
                {product.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-water-500 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                      <item.icon size={20} />
                    </div>
                    <span className="text-[15px] font-bold text-slate-700 tracking-tight">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-white border-2 border-water-500 text-water-600 hover:bg-water-50 font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                <ShoppingCart size={22} />
                Add to Cart
              </button>
              <button className="flex-1 bg-water-500 hover:bg-water-600 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-water-200 flex items-center justify-center gap-3 active:scale-[0.98]">
                Buy Now
              </button>
            </div>

            <div className="mt-8 flex items-center justify-between px-2">
              <div className="flex flex-col items-center gap-2 group">
                <div className="p-3 rounded-full bg-slate-50 group-hover:bg-water-50 transition-colors">
                  <Truck size={18} className="text-slate-400 group-hover:text-water-600" />
                </div>
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="p-3 rounded-full bg-slate-50 group-hover:bg-water-50 transition-colors">
                  <RefreshCcw size={18} className="text-slate-400 group-hover:text-water-600" />
                </div>
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">10 Day Returns</span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="p-3 rounded-full bg-slate-50 group-hover:bg-water-50 transition-colors">
                  <Lock size={18} className="text-slate-400 group-hover:text-water-600" />
                </div>
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-32">
          <div className="flex flex-wrap items-center gap-8 border-b border-slate-100 mb-12">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-base font-black tracking-tight transition-all relative ${
                  activeTab === tab 
                    ? 'text-water-600' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-water-500 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-20">
            {/* Tab Content: Technical Specs */}
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-8">Technical Specifications</h2>
              <div className="space-y-0 rounded-3xl overflow-hidden border border-slate-100 bg-slate-50/30">
                {product.specs.map((spec, idx) => (
                  <div key={idx} className={`flex items-center justify-between p-6 ${idx !== product.specs.length - 1 ? 'border-b border-white/80' : ''}`}>
                    <span className="text-slate-500 font-bold">{spec.label}</span>
                    <span className="text-slate-900 font-black tracking-tight">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tab Content: Features & Benefits */}
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-8">Features & Benefits</h2>
              <div className="space-y-6">
                {product.benefits.map((benefit, idx) => (
                  <div key={idx} className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex gap-6 items-start group hover:scale-[1.02] transition-all">
                    <div className="w-14 h-14 bg-water-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-water-600 group-hover:rotate-12 transition-transform">
                      <benefit.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-slate-900 mb-2 tracking-tight">{benefit.title}</h4>
                      <p className="text-slate-500 font-medium leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="mt-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Customer Reviews</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-16">
            {/* Review Summary */}
            <div className="bg-slate-50/50 rounded-[3rem] p-10 border border-slate-100 flex flex-col items-center justify-center text-center">
              <div className="text-7xl font-black text-slate-900 mb-4">{product.rating}</div>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className={i < 4 ? "fill-orange-400 text-orange-400" : "fill-slate-200 text-slate-200"} />
                ))}
              </div>
              <p className="text-slate-400 font-bold mb-8">Based on {product.reviewCount} reviews</p>
              
              <div className="w-full space-y-4 mb-10">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-4 text-sm font-black text-slate-400">
                    <span className="w-2">{star}</span>
                    <div className="flex-1 h-2 bg-white rounded-full overflow-hidden">
                      <div className="h-full bg-water-400 rounded-full" style={{ width: star === 5 ? '82%' : star === 4 ? '12%' : '4%' }}></div>
                    </div>
                    <span className="w-8">{star === 5 ? '82%' : star === 4 ? '12%' : star === 3 ? '4%' : '1%'}</span>
                  </div>
                ))}
              </div>

              <button className="w-full bg-water-50 shadow-lg shadow-water-100/50 text-water-600 font-black py-4 rounded-2xl hover:bg-water-100 transition-all active:scale-[0.98]">
                Write a Review
              </button>
            </div>

            {/* Individual Reviews */}
            <div className="lg:col-span-2 space-y-8">
              {product.reviews.map((review) => (
                <div key={review.id} className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col gap-6 relative group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-water-50 flex items-center justify-center text-water-600 font-black text-lg shadow-sm">
                        {review.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-black text-slate-900 tracking-tight">{review.author}</h4>
                          {review.verified && <CheckCircle2 size={14} className="text-green-500" />}
                        </div>
                        <p className="text-[13px] font-bold text-slate-400 uppercase tracking-widest">{review.verified ? 'Verified Buyer' : ''} • {review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className={i < review.rating ? "fill-orange-400 text-orange-400" : "fill-slate-200 text-slate-200"} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-lg font-black text-slate-900 mb-3 tracking-tight group-hover:text-water-600 transition-colors">{review.title}</h5>
                    <p className="text-slate-500 font-medium leading-relaxed">{review.content}</p>
                  </div>

                  <div className="flex items-center gap-8 pt-6 border-t border-slate-50">
                    <button className="flex items-center gap-2 text-sm font-black text-slate-400 hover:text-water-600 transition-colors">
                      <ThumbsUp size={16} />
                      Helpful (12)
                    </button>
                    <button className="flex items-center gap-2 text-sm font-black text-slate-400 hover:text-water-600 transition-colors">
                      <MessageSquare size={16} />
                      Comment
                    </button>
                  </div>
                </div>
              ))}
              
              <button className="w-full py-6 text-slate-400 font-black hover:text-water-600 transition-colors flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-[2rem] hover:border-water-300 hover:bg-water-50/30">
                View All Reviews
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetails;