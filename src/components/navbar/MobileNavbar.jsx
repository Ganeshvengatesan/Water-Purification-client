import React, { useState, memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, Search, Heart, Home, Package, Grid, Info, Phone, Droplets } from 'lucide-react';
import { useAuth } from '../../features/auth/hooks/useAuth';
import Logo from '../../assets/Sun Enterprises Logo.jpg.jpeg';

const MobileNavbar = memo(({ cartCount = 0, wishlistCount = 0, scrolled = false, isHomePage = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, initialized } = useAuth();
  const location = useLocation();

  const menuItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Products', path: '/products', icon: Package },
    { name: 'Categories', path: '/categories', icon: Grid },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Phone },
  ];

  const bottomNavItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Products', path: '/products', icon: Package },
    { name: 'Categories', path: '/categories', icon: Grid },
    { name: 'Wishlist', path: '/wishlist', icon: Heart, badge: wishlistCount },
    { name: 'Cart', path: '/cart', icon: ShoppingCart, badge: cartCount },
  ];

  const useLightText = isHomePage && !scrolled;

  return (
    <>
      {/* Top Mobile Navbar */}
      <nav className={`lg:hidden flex items-center justify-between px-5 py-2 sticky top-0 z-50 transition-all duration-300 ${
        isHomePage
          ? (scrolled ? 'bg-white shadow-sm border-b border-slate-100' : 'bg-transparent border-b border-transparent')
          : 'bg-white shadow-sm border-b border-slate-100'
      }`}>
        {/* Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`p-2.5 rounded-xl transition-colors duration-300 ${
            useLightText ? 'hover:bg-white/10' : 'hover:bg-slate-50'
          }`}
        >
          {isMenuOpen ? (
            <X className={`w-6 h-6 ${useLightText ? 'text-white' : 'text-slate-700'}`} />
          ) : (
            <Menu className={`w-6 h-6 ${useLightText ? 'text-white' : 'text-slate-700'}`} />
          )}
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <div className="relative h-14 flex items-center">
            <img 
               src={Logo} 
               alt="Sun Enterprises Logo" 
               className="h-full w-auto object-contain"
            />
          </div>
        </Link>

        {/* Search Icon */}
        <button className={`p-2.5 rounded-full transition-all duration-300 ${
          useLightText ? 'hover:bg-white/10' : 'hover:bg-slate-50'
        }`}>
          <Search className={`w-[22px] h-[22px] ${useLightText ? 'text-white/80' : 'text-slate-600'}`} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}>
          <div
            className="absolute left-0 top-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Menu Header */}
            <div className="p-6 bg-gradient-to-br from-water-500 to-water-600">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  {initialized ? (
                    user ? (
                      <>
                        <h3 className="text-white font-semibold text-lg">{user.name}</h3>
                        <p className="text-water-100 text-sm">Premium Member</p>
                      </>
                    ) : (
                      <>
                        <h3 className="text-white font-semibold text-lg">Welcome!</h3>
                        <Link
                          to="/login"
                          className="text-water-100 text-sm hover:text-white transition-colors underline"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Sign in or Register
                        </Link>
                      </>
                    )
                  ) : (
                    <div className="space-y-2">
                      <div className="w-24 h-4 bg-white/20 animate-pulse rounded"></div>
                      <div className="w-32 h-3 bg-white/10 animate-pulse rounded"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="p-4 border-b border-water-100">
              <div className="flex items-center bg-water-50 rounded-lg px-4 py-3 border border-water-100">
                <Search className="w-5 h-5 text-water-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="bg-transparent border-none outline-none ml-3 w-full text-sm text-slate-700 placeholder-water-300"
                />
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="flex items-center space-x-4 px-6 py-4 hover:bg-water-50 transition-colors duration-300 group"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="w-10 h-10 bg-water-50 rounded-lg flex items-center justify-center group-hover:bg-water-100 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-water-600" />
                    </div>
                    <span className="text-slate-700 font-medium group-hover:text-water-600 transition-colors duration-300">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-water-100 bg-water-50/50">
              <Link
                to={user ? "/profile" : "/login"}
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-water-500 to-water-600 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-water-300/50 transition-all duration-300 transform hover:scale-105"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="w-5 h-5" />
                <span className="font-medium">{user ? "My Account" : "Login"}</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-md border-t border-slate-100 shadow-2xl pb-safe">
        <div className="grid grid-cols-5 gap-1 px-2 py-2">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-300 relative ${
                  isActive
                    ? 'bg-gradient-to-br from-water-50 to-water-100/50'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 transition-colors duration-300 ${
                      isActive ? 'text-water-600' : 'text-slate-600'
                    }`}
                  />
                  {item.badge > 0 && (
                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-water-500 to-water-600 text-white text-[9px] font-bold rounded-full w-[16px] h-[16px] flex items-center justify-center shadow-md">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[10px] font-semibold mt-1 transition-colors duration-300 ${
                    isActive ? 'text-water-600' : 'text-slate-500'
                  }`}
                >
                  {item.name}
                </span>
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-water-400 to-water-600 rounded-full"></div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Navigation Spacer */}
      <div className="lg:hidden h-20"></div>
    </>
  );
});

MobileNavbar.displayName = 'MobileNavbar';

export default MobileNavbar;
