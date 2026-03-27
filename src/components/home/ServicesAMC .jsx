import React from 'react'
import { Wrench, Calendar, RefreshCw, Shield } from 'lucide-react';

const ServicesAMC = () => {
  const services = [
    {
      icon: Wrench,
      title: 'Free Installation',
      description: 'Expert installation by certified technicians',
      color: 'from-blue-500 to-cyan-600',
      badge: 'Professional'
    },
    {
      icon: Wrench,
      title: 'RO Repair & Maintenance',
      description: 'Quick and reliable service for all RO issues',
      color: 'from-cyan-500 to-teal-600',
      badge: 'Fast Service'
    },
    {
      icon: Calendar,
      title: 'AMC Plans',
      description: 'Hassle-free annual maintenance for worry-free usage',
      color: 'from-teal-500 to-cyan-600',
      badge: 'Most Popular'
    },
    {
      icon: RefreshCw,
      title: 'Filter Replacement',
      description: 'Genuine filters for optimal purification performance',
      color: 'from-cyan-600 to-blue-600',
      badge: 'Genuine Parts'
    }
  ];

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-cyan-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Wrench className="w-4 h-4" />
            <span>Professional Support</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Complete RO Care & Support Services
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Professional installation, maintenance, and after-sales service you can trust
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-cyan-400 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Badge */}
              <div className="inline-block bg-cyan-100 text-cyan-700 text-xs font-bold px-3 py-1 rounded-full mb-4">
                {service.badge}
              </div>

              {/* Icon */}
              <div className={`bg-gradient-to-br ${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl p-8 lg:p-12 text-white text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">Trusted Service</span>
          </div>
          <p className="text-lg lg:text-xl font-medium mb-8 max-w-3xl mx-auto">
            On-time service, genuine spare parts, and trained technicians across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-cyan-600 font-bold px-8 py-4 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Book a Service
            </button>
            <button className="border-2 border-white text-white hover:bg-white/10 font-bold px-8 py-4 rounded-xl transition-all duration-300">
              View AMC Plans
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesAMC 