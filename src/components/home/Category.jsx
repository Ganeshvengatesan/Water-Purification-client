import React from 'react'
import {motion} from 'framer-motion'

const Category = () => {
  return (
    <div>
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
    </div>
  )
}

export default Category