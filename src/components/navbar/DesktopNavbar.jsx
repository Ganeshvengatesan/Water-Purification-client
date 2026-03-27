import React, { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, Droplets, Heart, LogIn } from 'lucide-react';
import { useAuth } from '../../features/auth/hooks/useAuth';
import CartSidebar from '../../features/cart/pages/CartSidebar';
import Logo from '../../assets/Sun Enterprises Logo.jpg.jpeg';

const DesktopNavbar = memo(({ cartCount = 0, wishlistCount = 0, scrolled = false, isHomePage = false }) => {
  const { user, initialized } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Static cart items for demo
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'SUN ENTERPRISES Ultra RO+UV+MTDS',
      price: 14499,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1585704032915-c3400ca1f963?w=200&h=200&fit=crop'
    }
  ]);

  const handleUpdateQuantity = (id, change) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Categories', path: '/categories' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  // Helper to determine if we should use light text (only on home page when not scrolled)
  const useLightText = isHomePage && !scrolled;

  return (
    <>
    <nav className={`hidden lg:flex items-center justify-between px-12 xl:px-16 py-5 transition-all duration-300 ${
      scrolled ? 'border-b border-slate-100' : 'border-b border-transparent'
    }`}>
      {/* Logo Section - Left Aligned */}
      <div className="flex-shrink-0 min-w-[240px]">
        <Link to="/" className="flex items-center group">
          <div className="relative h-14 lg:h-16 flex items-center">
            <img 
              src={Logo} 
              alt="Sun Enterprises Logo" 
              className="h-full w-auto object-contain transition-all duration-300 group-hover:scale-105"
            />
          </div>
        </Link>
      </div>

      {/* Navigation Menu - Centered */}
      <div className="flex items-center justify-center space-x-10 flex-1">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`hover:text-water-600 font-medium text-[15px] transition-colors duration-300 relative group py-1 ${
              useLightText ? 'text-[#98c2ff]' : 'text-slate-700'
            }`}
          >
            {item.name}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-water-400 to-water-600 group-hover:w-full transition-all duration-300 rounded-full"></span>
          </Link>
        ))}
      </div>

      {/* Right Section - Search & Actions */}
      <div className="flex items-center space-x-5 min-w-[420px] justify-end">
        {/* Search Bar */}
        <div className={`flex items-center rounded-full px-5 py-2.5 w-64 border transition-all duration-300 shadow-sm ${
          useLightText 
            ? 'bg-white/10 border-white/20 focus-within:bg-white/20 focus-within:border-white/40' 
            : 'bg-slate-50 border-slate-200/60 focus-within:border-water-300 focus-within:bg-white'
        }`}>
          <Search className={`w-[18px] h-[18px] ${useLightText ? 'text-white/60' : 'text-slate-400'}`} />
          <input
            type="text"
            placeholder="Search products..."
            className={`bg-transparent border-none outline-none ml-3 w-full text-sm placeholder:transition-colors ${
              useLightText ? 'text-white placeholder:text-white/40' : 'text-slate-700 placeholder:text-slate-400'
            }`}
          />
        </div>

        {/* Action Icons */}
        <div className="flex items-center space-x-4">
          <Link
            to="/wishlist"
            className={`relative group p-2 rounded-full transition-all duration-300 ${
              useLightText ? 'hover:bg-white/10' : 'hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-[22px] h-[22px] group-hover:text-water-600 transition-colors duration-300 ${
              useLightText ? 'text-[#98c2ff]' : 'text-slate-600'
            }`} />
            {wishlistCount > 0 && (
              <span className="absolute top-0 right-0 bg-gradient-to-r from-water-500 to-water-600 text-white text-[10px] font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center shadow-md">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            className={`relative group p-2 rounded-full transition-all duration-300 ${
              useLightText ? 'hover:bg-white/10' : 'hover:bg-slate-50'
            }`}
          >
            <ShoppingCart className={`w-[22px] h-[22px] group-hover:text-water-600 transition-colors duration-300 ${
              useLightText ? 'text-[#98c2ff]' : 'text-slate-600'
            }`} />
            {cartItems.length > 0 && (
              <span className="absolute top-0 right-0 bg-gradient-to-r from-water-500 to-water-600 text-white text-[10px] font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center shadow-md">
                {cartItems.length}
              </span>
            )}
          </button>

          {initialized ? (
            user ? (
              <Link
                to="/profile"
                className="flex items-center space-x-2.5 bg-gradient-to-r from-water-500 to-water-600 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-water-400/40 transition-all duration-300 transform hover:scale-[1.02] ml-2 active:scale-95 group"
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <User size={14} className="text-white" />
                </div>
                <span className="text-sm font-bold tracking-wide">
                  {user.name.split(' ')[0]}
                </span>
              </Link>
            ) : (
              <Link
                to="/login"
                className={`flex items-center space-x-2.5 px-7 py-2.5 rounded-full transition-all duration-300 transform hover:scale-[1.05] active:scale-95 ml-2 font-bold text-sm shadow-md hover:shadow-lg ${
                  useLightText 
                    ? 'bg-white text-slate-900 hover:bg-slate-100 shadow-white/10' 
                    : 'bg-slate-900 text-white hover:bg-black shadow-slate-200'
                }`}
              >
                <LogIn size={18} className={useLightText ? 'text-water-600' : 'text-water-400'} />
                <span>Sign In</span>
              </Link>
            )
          ) : (
            <div className={`w-32 h-10 animate-pulse rounded-full ml-2 flex items-center justify-center ${
              useLightText ? 'bg-white/10' : 'bg-slate-100'
            }`}>
               <div className={`w-4 h-4 rounded-full animate-bounce ${
                 useLightText ? 'bg-white/20' : 'bg-slate-200'
               }`}></div>
            </div>
          )}
        </div>
      </div>
    </nav>

    {/* Cart Sidebar */}
    <CartSidebar
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      cartItems={cartItems}
      onUpdateQuantity={handleUpdateQuantity}
      onRemoveItem={handleRemoveItem}
    />
  </>
  );
});

DesktopNavbar.displayName = 'DesktopNavbar';

export default DesktopNavbar;
