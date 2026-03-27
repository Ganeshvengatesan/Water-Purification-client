import React, { useState, useEffect } from 'react';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Shield,
  Truck,
  Heart,
  Gift
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../pages/Footer';
import { ImageWithLoader } from '../../../components/common/SkeletonLoader';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "SUN ENTERPRISES Ultra RO+UV+MTDS",
      category: "RO Purifiers",
      storage: "7L Storage",
      price: 14499,
      originalPrice: 18990,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1585704032915-c3400ca1f963?w=500&h=500&fit=crop",
      inStock: true,
      features: ["RO", "UV", "MTDS"]
    }
  ]);

  const updateQuantity = (id, change) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 15000 ? 0 : 500;
  const total = subtotal + deliveryCharge;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
            Shopping Cart
          </h1>
          <p className="text-slate-500 font-medium">
            You have <span className="text-water-600 font-bold">{cartItems.length}</span> items in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
            <div className="w-32 h-32 bg-water-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-16 h-16 text-water-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Your cart is empty</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              Start shopping for water purifiers now!
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-water-500 to-water-600 text-white font-bold px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300"
            >
              Continue Shopping
              <ArrowRight size={20} />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-all"
                >
                  <div className="flex gap-6">
                    <div className="w-32 h-32 bg-slate-50 rounded-xl overflow-hidden">
                      <ImageWithLoader
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{item.name}</h3>
                      <p className="text-sm text-slate-500 mb-4">{item.storage}</p>
                      <div className="flex items-center gap-2 mb-4">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          disabled={item.quantity <= 1}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-50"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-12 text-center font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black text-slate-900 mb-2">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 sticky top-28">
                <h2 className="text-xl font-black text-slate-900 mb-6">Order Summary</h2>
                <div className="space-y-3 mb-6 pb-6 border-b border-slate-100">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-bold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Delivery</span>
                    <span className="font-bold">{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
                  </div>
                </div>
                <div className="flex justify-between mb-6">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-black text-water-600">₹{total.toLocaleString()}</span>
                </div>
                <Link
                  to="/checkout"
                  className="w-full bg-gradient-to-r from-water-500 to-water-600 text-white font-bold py-4 rounded-xl hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CartPage;