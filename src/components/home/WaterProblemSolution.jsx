import React from 'react';
import { Droplet, Shield, Zap, Beaker, CheckCircle, Wrench, Calendar, RefreshCw, Filter, Phone, Mail, MapPin, Clock } from 'lucide-react';

// 7️⃣ WATER PROBLEM + SOLUTION SECTION
const WaterProblemSolution = () => {
  const problems = [
    {
      icon: '🧂',
      title: 'High TDS & Hard Water',
      description: 'Unpleasant taste and harmful impurities'
    },
    {
      icon: '🦠',
      title: 'Bacteria & Viruses',
      description: 'Invisible contaminants causing health issues'
    },
    {
      icon: '🚰',
      title: 'Borewell & Tank Water',
      description: 'Excess salts, iron, and heavy metals'
    },
    {
      icon: '😷',
      title: 'Unclean Municipal Supply',
      description: 'Water contamination due to old pipelines'
    }
  ];

  const solutions = [
    {
      icon: Shield,
      title: 'RO + UV + UF Purification',
      description: 'Removes dissolved salts, bacteria, and viruses',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Droplet,
      title: 'TDS Control Technology',
      description: 'Maintains essential minerals in drinking water',
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Filter,
      title: 'Multi-Stage Filtration',
      description: 'Ensures clean, odor-free, and safe water',
      gradient: 'from-cyan-600 to-teal-600'
    },
    {
      icon: CheckCircle,
      title: 'Designed for Indian Water',
      description: 'Effective for borewell, tanker & municipal sources',
      gradient: 'from-teal-500 to-cyan-600'
    }
  ];

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-100 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Beaker className="w-4 h-4" />
            <span>Water Quality Matters</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Is Your Drinking Water Really Safe?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Common water problems in Indian homes and how RO purification solves them
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* LEFT SIDE - WATER PROBLEMS */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-1 bg-red-500 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Common Water Problems</h3>
            </div>
            
            {problems.map((problem, idx) => (
              <div
                key={idx}
                className="group bg-white border-2 border-red-100 hover:border-red-300 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">{problem.icon}</div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                      {problem.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE - RO SOLUTIONS */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">RO Purification Solution</h3>
            </div>
            
            {solutions.map((solution, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-white to-cyan-50 border-2 border-cyan-100 hover:border-cyan-400 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className={`bg-gradient-to-br ${solution.gradient} p-3 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <solution.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      {solution.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Advanced RO purification transforms unsafe water into pure and healthy drinking water.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Find the Right RO for Your Water
            </button>
            <button className="border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-50 font-bold px-8 py-4 rounded-xl transition-all duration-300">
              Shop RO Purifiers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default WaterProblemSolution;