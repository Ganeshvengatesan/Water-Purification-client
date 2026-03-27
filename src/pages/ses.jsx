 {/* Features Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-white to-water-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-slate-800 mb-4">
              Why Choose AquaPure?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Industry-leading water purification solutions trusted by thousands
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: '💧', title: 'Pure Water', desc: '99.9% contaminant removal' },
              { icon: '🛡️', title: 'Safe & Certified', desc: 'ISO certified quality' },
              { icon: '⚡', title: 'Energy Efficient', desc: 'Low power consumption' },
              { icon: '🌿', title: 'Eco-Friendly', desc: 'Sustainable solutions' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-water-50 to-aqua-50 p-8 rounded-xl border-2 border-water-200 hover:border-water-500 hover:shadow-lg transition group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-slate-800 mb-4">
              Our Categories
            </h2>
            <p className="text-lg text-slate-600">Complete water purification solutions for every need</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🏭',
                title: 'Industrial RO',
                desc: 'Large-scale purification',
                image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop',
              },
              {
                icon: '🏠',
                title: 'Domestic RO',
                desc: 'Home water systems',
                image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop',
              },
              {
                icon: '🔧',
                title: 'Spare Parts',
                desc: 'Replacement components',
                image: 'https://images.unsplash.com/photo-1581092162562-40038f60403f?w=400&h=300&fit=crop',
              },
              {
                icon: '🔨',
                title: 'Our Services',
                desc: 'Installation & support',
                image: 'https://images.unsplash.com/photo-1578500494198-246f612d782b?w=400&h=300&fit=crop',
              },
            ].map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, shadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                className="relative rounded-xl overflow-hidden cursor-pointer group h-64"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 transition"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-4">
                  <div className="text-5xl mb-3 group-hover:scale-110 transition">{cat.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{cat.title}</h3>
                  <p className="text-white/80 group-hover:text-white transition">{cat.desc}</p>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-4 px-6 py-2 bg-water-600 rounded-lg font-semibold group-hover:bg-water-700 transition"
                  >
                    Explore
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-r from-water-700 via-water-600 to-aqua-600">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
            Get Pure Water Today
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of satisfied customers enjoying clean, pure drinking water
          </p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            <button className="bg-white text-water-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-water-50 transition hover:scale-105 transform">
              Shop Now
            </button>
            <button className="border-2 border-white text-white hover:bg-white/20 px-8 py-4 rounded-lg font-bold text-lg transition">
              Get Free Consultation
            </button>
          </motion.div>
        </motion.div>
      </section>


{/* Trust Indicators */}
      <section className="bg-white py-6 sm:py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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