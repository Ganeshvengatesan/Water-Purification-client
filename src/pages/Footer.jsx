import React from 'react'
import { Shield, CheckCircle, Droplet, Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

const Footer = () => {
  const quickLinks = ['Home', 'Shop', 'Categories', 'Compare Models', 'About Us'];
  const categories = ['Domestic RO', 'Industrial RO', 'Spare Parts', 'RO Services'];
  const trustBadges = [
    { text: 'ISO Certified', icon: Shield },
    { text: 'BIS Approved', icon: CheckCircle },
    { text: 'Made for Indian Water', icon: Droplet }
  ];
  const socialLinks = [
    { icon: Facebook, label: 'Facebook', color: 'hover:text-blue-500' },
    { icon: Twitter, label: 'Twitter', color: 'hover:text-sky-500' },
    { icon: Instagram, label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Youtube, label: 'YouTube', color: 'hover:text-red-500' },
    { icon: Linkedin, label: 'LinkedIn', color: 'hover:text-blue-600' }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-black text-white pt-14 pb-8">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500"></div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
         {/* Column 1 - Brand & Social */}
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1">
                SUN ENTERPRISES
              </h3>
              <p className="text-cyan-400 font-semibold text-xs">Pure Water. Healthy Life.</p>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed">
              Advanced RO purification solutions for Indian homes and businesses since 2010.
            </p>
            
            {/* Social Links */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-white">Follow Us</p>
              <div className="flex gap-3">
                {socialLinks.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href="#"
                      className={`w-9 h-9 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 ${social.color} transform hover:-translate-y-1`}
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Categories */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Categories</h4>
            <ul className="space-y-3">
              {categories.map((category, idx) => (
                <li key={idx}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all duration-300"></span>
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Customer Support */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Customer Support</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Customer Care</p>
                  <a href="tel:1800-XXX-XXXX" className="text-white hover:text-cyan-400 font-semibold">1800-XXX-XXXX</a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Email Support</p>
                  <a href="mailto:support@sunenterprises.com" className="text-white hover:text-cyan-400 font-semibold break-all">support@sunenterprises.com</a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-xs mb-1">Working Hours</p>
                  <p className="text-white font-semibold">24/7 Support</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
         

          {/* Footer Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-gray-500">© 2026 SUN ENTERPRISES. All Rights Reserved.</p>
            <div className="flex flex-wrap justify-center gap-6 text-gray-500">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <span>|</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms & Conditions</a>
              <span>|</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
    </footer>
  );
};

export default Footer