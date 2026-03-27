import React, { useState, useEffect, useCallback, memo } from 'react';
import { useLocation } from 'react-router-dom';
import DesktopNavbar from './DesktopNavbar';
import MobileNavbar from './MobileNavbar';

const Navbar = memo(() => {
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const handleScroll = useCallback(() => {
    const offset = window.scrollY;
    setScrolled(offset > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // TODO: Replace with actual cart and wishlist counts from your state management
  useEffect(() => {
    // Example: Fetch cart count from localStorage or API
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setCartCount(cart.length);
    setWishlistCount(wishlist.length);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHomePage 
          ? (scrolled ? 'shadow-lg shadow-slate-200/50 bg-white' : 'bg-transparent shadow-none')
          : 'shadow-lg shadow-slate-200/50 bg-white'
      }`}
    >
      <DesktopNavbar cartCount={cartCount} wishlistCount={wishlistCount} scrolled={scrolled} isHomePage={isHomePage} />
      <MobileNavbar cartCount={cartCount} wishlistCount={wishlistCount} scrolled={scrolled} isHomePage={isHomePage} />
    </header>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;
