import React from 'react';
import { 
  Award, 
  Target, 
  Eye, 
  Heart, 
  Users, 
  TrendingUp, 
  Shield,
  Droplet,
  CheckCircle,
  Star,
  Zap,
  Leaf,
  ArrowRight,
  Factory,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar/Navbar';
import Footer from './Footer';

const AboutUs = () => {
  const stats = [
    { value: '50,000+', label: 'Happy Customers', icon: Users },
    { value: '500+', label: 'Cities Covered', icon: TrendingUp },
    { value: '15+ Years', label: 'Experience', icon: Clock },
    { value: '98%', label: 'Satisfaction', icon: Star }
  ];

  const milestones = [
    { year: '2008', text: 'Company founded with a vision to provide pure water' },
    { year: '2012', text: 'Expanded to 100+ cities across India' },
    { year: '2018', text: 'Launched advanced RO+UV+UF technology' },
    { year: '2024', text: 'Serving 50,000+ happy customers nationwide' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide world-class water purification solutions that ensure safe, healthy drinking water for every Indian household and business.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become India\'s most trusted and innovative water purification brand, leading the industry in technology and service excellence.',
      color: 'from-cyan-500 to-teal-600'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Quality without compromise, customer-first approach, continuous innovation, and environmental responsibility guide everything we do.',
      color: 'from-teal-500 to-cyan-600'
    }
  ];

  const features = [
    {
      icon: Award,
      title: 'ISO 9001:2015 Certified',
      description: 'International quality standards',
      stat: '100% Certified'
    },
    {
      icon: Shield,
      title: 'Advanced Technology',
      description: '7-stage RO+UV+UF purification',
      stat: '99.9% Pure'
    },
    {
      icon: Users,
      title: 'Expert Technicians',
      description: 'Trained & certified professionals',
      stat: '500+ Team'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock assistance',
      stat: 'Always Available'
    },
    {
      icon: Factory,
      title: 'Pan-India Service',
      description: 'Presence in 500+ cities',
      stat: '500+ Cities'
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'Sustainable water solutions',
      stat: 'Green Tech'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-water-600 to-blue-600 text-white py-24 overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl"></div>
          
          {/* Animated Water Drops */}
          <div className="absolute inset-0 overflow-hidden opacity-10">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`
                }}
              >
                <Droplet className="w-8 h-8" />
              </div>
            ))}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/30 px-6 py-3 rounded-full mb-8">
                <Droplet className="w-5 h-5 text-cyan-300" />
                <span className="text-sm font-bold text-cyan-200 uppercase tracking-wider">
                  Est. 2008 | 15+ Years of Excellence
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                Transforming Lives Through
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                  Pure Water Solutions
                </span>
              </h1>

              <p className="text-xl text-water-100 max-w-3xl mx-auto mb-12">
                India's most trusted water purification brand, dedicated to providing cutting-edge RO systems for millions of families.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all"
                  >
                    <stat.icon className="w-8 h-8 mx-auto mb-2 text-cyan-300" />
                    <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-cyan-100">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 bg-water-100 text-water-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Heart className="w-4 h-4" />
                  <span>Our Journey</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                  A Legacy of Pure Water Innovation
                </h2>

                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Founded in 2008, SUN ENTERPRISES began with a simple mission: to make safe drinking water accessible to every Indian household. What started as a small workshop in Mumbai has grown into one of India's most trusted water purification brands.
                </p>

                <p className="text-slate-600 mb-8 leading-relaxed">
                  Over 15 years, we've served more than 50,000 satisfied customers across 500+ cities. Our commitment to quality, innovation, and customer service has made us the preferred choice for families and businesses alike.
                </p>

                {/* Milestones */}
                <div className="space-y-4">
                  {milestones.map((milestone, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4 group"
                    >
                      <div className="bg-gradient-to-br from-water-500 to-blue-600 text-white font-bold px-4 py-2 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                        {milestone.year}
                      </div>
                      <p className="text-slate-700 pt-2">{milestone.text}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Images Grid */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-xl h-64">
                    <img
                      src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop"
                      alt="Factory"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-xl h-48">
                    <img
                      src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop"
                      alt="RO System"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden shadow-xl h-48">
                    <img
                      src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop"
                      alt="Water Testing"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-xl h-64">
                    <img
                      src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop"
                      alt="Team"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                What Drives Us Forward
              </h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                Our mission, vision, and core values shape every decision we make
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-slate-50 rounded-2xl p-8 border-2 border-slate-100 hover:border-water-400 hover:shadow-xl transition-all group"
                >
                  <div className={`bg-gradient-to-br ${value.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why We're Different */}
        <section className="py-20 bg-gradient-to-br from-water-600 to-blue-600 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Star className="w-4 h-4" />
                <span>Excellence in Every Drop</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                Why SUN ENTERPRISES Stands Out
              </h2>
              <p className="text-lg text-water-100 max-w-3xl mx-auto">
                Combining cutting-edge technology with unwavering commitment to quality
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all group"
                >
                  <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-water-100 mb-4 text-sm">{feature.description}</p>
                  <div className="inline-block bg-white/20 px-4 py-2 rounded-full text-xs font-bold">
                    {feature.stat}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-water-600 to-blue-600 rounded-3xl p-12 text-white text-center">
              <h3 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Experience Pure Water?</h3>
              <p className="text-water-100 mb-8 max-w-2xl mx-auto text-lg">
                Join thousands of satisfied customers who trust SUN ENTERPRISES for their water purification needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-water-600 font-bold px-8 py-4 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2">
                  Explore Products
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="border-2 border-white text-white hover:bg-white/10 font-bold px-8 py-4 rounded-xl transition-all duration-300">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUs;