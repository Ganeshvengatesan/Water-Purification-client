import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Shield, Droplets, Award, Phone } from 'lucide-react';
import Navbar from '../components/navbar/Navbar';
import Category from '../components/home/Category';
import ServicesAMC from '../components/home/ServicesAMC ';
import WaterProblemSolution from '../components/home/WaterProblemSolution';
import Footer from './Footer';

// Move slides data outside component to prevent recreation on every render
const SLIDES_DATA = [
  {
    id: 1,
    title: 'Pure Water for a Healthier Life',
    description: 'Experience crystal-clear water with our cutting-edge reverse osmosis systems designed for maximum purity',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=1200&h=600&fit=crop&q=80',
    cta: 'Shop Industrial RO',
    accent: 'from-blue-600 to-cyan-600',
    badge: 'Industrial Solution'
  },
  {
    id: 2,
    title: 'Domestic RO Solutions',
    description: 'Perfect for families seeking pure, safe drinking water with our latest home filtration technology',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=600&fit=crop&q=80',
    cta: 'Explore Domestic RO',
    accent: 'from-teal-600 to-cyan-600',
    badge: 'Home Essential'
  },
  {
    id: 3,
    title: 'Genuine Spare Parts',
    description: 'Keep your system running at peak performance with authentic parts and certified replacements',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1920&h=960&fit=crop',
    cta: 'View Spare Parts',
    accent: 'from-cyan-600 to-blue-600',
    badge: 'Maintenance'
  },
  {
    id: 4,
    title: 'Professional Installation Service',
    description: 'Certified technicians ensure optimal setup and ongoing support for your water purification system',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1920&h=960&fit=crop',
    cta: 'Book Service',
    accent: 'from-cyan-700 to-teal-600',
    badge: 'Professional Service'
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState('next');

  const slides = useMemo(() => SLIDES_DATA, []);

  useEffect(() => {
    if (!autoPlay || isHovered) return;
    const timer = setInterval(() => {
      setDirection('next');
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [autoPlay, isHovered, slides.length]);

  const nextSlide = () => {
    setDirection('next');
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection('prev');
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setDirection(index > currentSlide ? 'next' : 'prev');
    setCurrentSlide(index);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-20 lg:pb-0">
      <Navbar />
      
      {/* Professional Hero Slider - Optimized Mobile Heights */}
      <section
        className="relative w-full h-[400px] sm:h-[450px] md:h-[550px] lg:h-[737px] overflow-hidden bg-black"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated Background Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.accent} opacity-40`}></div>
          </div>
        ))}

        {/* Advanced Layered Overlays for Better Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

        {/* Main Content Container */}
        <div className="relative h-full w-full flex items-center">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-16 py-8 md:py-12 lg:py-14">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              
              {/* Left Content - Text Section */}
              <div className="flex flex-col justify-center space-y-5 text-white">
                {slides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className={`transition-all duration-700 ${
                      index === currentSlide
                        ? 'opacity-100 translate-x-0 translate-y-0 block'
                        : 'opacity-0 translate-x-10 translate-y-4 absolute pointer-events-none'
                    }`}
                  >
                    {/* Badge with Animation */}
                    <div className="inline-flex items-center gap-3 bg-white/15 backdrop-blur-xl border border-white/30 px-5 py-3 rounded-full mb-8 hover:bg-white/20 transition-all duration-300 group">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                      <span className="text-xs sm:text-sm font-semibold text-cyan-200 uppercase tracking-wider">{slide.badge}</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-4 sm:mb-5 tracking-tight text-white drop-shadow-lg">
                      {slide.title}
                    </h1>

                    {/* Description */}
                    <p className="text-xs sm:text-sm md:text-base text-white/80 leading-relaxed mb-6 sm:mb-8 max-w-2xl font-medium">
                      {slide.description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button className={`bg-gradient-to-r ${slide.accent} text-white font-bold px-7 sm:px-9 py-3 sm:py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95 text-sm sm:text-base shadow-lg`}>
                        {slide.cta}
                        <span className="inline-block ml-2">→</span>
                      </button>
                      <button className="border-2 border-white/50 text-white hover:border-white hover:bg-white/15 backdrop-blur-sm px-7 sm:px-9 py-3 sm:py-4 rounded-lg font-bold transition-all duration-300 text-sm sm:text-base">
                        Learn More
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Visual - Enhanced Display */}
              <div className="hidden lg:flex justify-center items-center relative h-96">
                {slides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className={`absolute transition-all duration-700 ${
                      index === currentSlide
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-90 z-0'
                    }`}
                  >
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-black/30 backdrop-blur-xl p-2">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-96 h-80 object-cover rounded-2xl"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${slide.accent} opacity-20 rounded-2xl`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Control Bar - Professional */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-16 pb-10 px-4 sm:px-6 lg:px-16">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            
            {/* Left Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                className="p-2.5 sm:p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition-all duration-300 backdrop-blur-md border border-white/30 hover:border-white/50 group shadow-lg"
              >
                <ChevronLeft size={20} className="group-hover:scale-125 transition-transform" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2.5 sm:p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition-all duration-300 backdrop-blur-md border border-white/30 hover:border-white/50 group shadow-lg"
              >
                <ChevronRight size={20} className="group-hover:scale-125 transition-transform" />
              </button>
            </div>

            {/* Center Progress Indicators */}
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 shadow-lg">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentSlide
                      ? 'bg-white w-7 h-2'
                      : 'bg-white/40 hover:bg-white/70 w-2 h-2'
                  }`}
                  title={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Right Control Section - Reduced Size */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 bg-white/15 backdrop-blur-md px-3 py-2 rounded-full border border-white/30 shadow-lg">
                <span className="text-white/90 text-xs font-bold">{currentSlide + 1} / {slides.length}</span>
              </div>
              <button
                onClick={() => setAutoPlay(!autoPlay)}
                className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-all duration-300 backdrop-blur-md border border-white/30 hover:border-white/50 group shadow-lg"
                title={autoPlay ? 'Pause slideshow' : 'Play slideshow'}
              >
                {autoPlay ? <Pause size={18} /> : <Play size={18} />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
<section className="bg-white  py-6 sm:py-8 shadow-sm">
        <div className="max-w-7xl mt-4 sm:mt-8 lg:mt-12 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { icon: Shield, text: 'Certified Products', subtext: '100% Genuine' },
              { icon: Droplets, text: 'Pure Water', subtext: '99.9% Filtration' },
              { icon: Award, text: 'ISO Certified', subtext: 'Quality Assured' },
              { icon: Phone, text: '24/7 Support', subtext: 'Always Available' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
                <div className="bg-cyan-100 p-3 rounded-full">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm sm:text-base">{item.text}</div>
                  <div className="text-xs sm:text-sm text-gray-500">{item.subtext}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Category />
      <ServicesAMC />
      <WaterProblemSolution />
      <Footer />
    </div>
  );
};

export default Home;