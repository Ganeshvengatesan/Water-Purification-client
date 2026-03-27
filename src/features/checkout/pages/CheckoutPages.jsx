import React, { useState } from 'react';
import { 
  MapPin, 
  CreditCard, 
  Package, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Home,
  Building2,
  Truck,
  Shield,
  Lock,
  Phone,
  Mail,
  User,
  Edit2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../pages/Footer';

const CheckoutPages = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Shipping Info
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    addressType: 'home',
    
    // Payment Info
    paymentMethod: 'cod',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  // Static order items
  const orderItems = [
    {
      id: 1,
      name: "SUN ENTERPRISES Ultra RO+UV+MTDS",
      storage: "7L Storage",
      price: 14499,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1585704032915-c3400ca1f963?w=200&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Elite Crystal 10L Pure+",
      storage: "10L Storage",
      price: 22999,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1626242300249-17d021c1f534?w=200&h=200&fit=crop"
    }
  ];

  const steps = [
    { number: 1, title: 'Shipping', icon: MapPin },
    { number: 2, title: 'Payment', icon: CreditCard },
    { number: 3, title: 'Review', icon: Package },
    { number: 4, title: 'Complete', icon: CheckCircle }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlaceOrder = () => {
    // Simulate order placement
    setCurrentStep(4);
  };

  // Calculate totals
  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 15000 ? 0 : 500;
  const total = subtotal + deliveryCharge;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
            Checkout
          </h1>
          <p className="text-slate-500 font-medium">
            Complete your order in a few simple steps
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center relative">
                  <div
                    className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                      currentStep >= step.number
                        ? 'bg-gradient-to-r from-water-500 to-water-600 text-white shadow-lg shadow-water-200'
                        : 'bg-white border-2 border-slate-200 text-slate-400'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <CheckCircle size={24} />
                    ) : (
                      <step.icon size={24} />
                    )}
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-bold mt-2 ${
                      currentStep >= step.number ? 'text-water-600' : 'text-slate-400'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 sm:mx-4 relative top-[-20px] sm:top-[-24px]">
                    <div
                      className={`h-full transition-all duration-500 ${
                        currentStep > step.number ? 'bg-water-500' : 'bg-slate-200'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Shipping Information */}
              {currentStep === 1 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100"
                >
                  <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                    <MapPin className="text-water-500" size={28} />
                    Shipping Information
                  </h2>

                  <div className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                          required
                        />
                      </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="your@email.com"
                            className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+91 98765 43210"
                            className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Street Address *
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="House No., Building Name, Street"
                        rows="3"
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                        required
                      />
                    </div>

                    {/* City, State, Pincode */}
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="City"
                          className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">
                          State *
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          placeholder="State"
                          className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">
                          Pincode *
                        </label>
                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          placeholder="000000"
                          className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                          required
                        />
                      </div>
                    </div>

                    {/* Address Type */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">
                        Address Type
                      </label>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, addressType: 'home' }))}
                          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 transition-all ${
                            formData.addressType === 'home'
                              ? 'border-water-500 bg-water-50 text-water-700'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <Home size={18} />
                          <span className="font-bold">Home</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, addressType: 'office' }))}
                          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 transition-all ${
                            formData.addressType === 'office'
                              ? 'border-water-500 bg-water-50 text-water-700'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <Building2 size={18} />
                          <span className="font-bold">Office</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Payment Method */}
              {currentStep === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100"
                >
                  <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                    <CreditCard className="text-water-500" size={28} />
                    Payment Method
                  </h2>

                  <div className="space-y-4">
                    {/* Payment Options */}
                    <div className="space-y-3">
                      {/* Cash on Delivery */}
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'cod' }))}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                          formData.paymentMethod === 'cod'
                            ? 'border-water-500 bg-water-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          formData.paymentMethod === 'cod' ? 'border-water-500' : 'border-slate-300'
                        }`}>
                          {formData.paymentMethod === 'cod' && (
                            <div className="w-3 h-3 rounded-full bg-water-500"></div>
                          )}
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-bold text-slate-900">Cash on Delivery</div>
                          <div className="text-sm text-slate-500">Pay when you receive</div>
                        </div>
                        <Truck className="text-water-500" size={24} />
                      </button>

                      {/* Credit/Debit Card */}
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'card' }))}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                          formData.paymentMethod === 'card'
                            ? 'border-water-500 bg-water-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          formData.paymentMethod === 'card' ? 'border-water-500' : 'border-slate-300'
                        }`}>
                          {formData.paymentMethod === 'card' && (
                            <div className="w-3 h-3 rounded-full bg-water-500"></div>
                          )}
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-bold text-slate-900">Credit / Debit Card</div>
                          <div className="text-sm text-slate-500">Secure payment</div>
                        </div>
                        <CreditCard className="text-water-500" size={24} />
                      </button>

                      {/* UPI */}
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'upi' }))}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                          formData.paymentMethod === 'upi'
                            ? 'border-water-500 bg-water-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          formData.paymentMethod === 'upi' ? 'border-water-500' : 'border-slate-300'
                        }`}>
                          {formData.paymentMethod === 'upi' && (
                            <div className="w-3 h-3 rounded-full bg-water-500"></div>
                          )}
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-bold text-slate-900">UPI Payment</div>
                          <div className="text-sm text-slate-500">Google Pay, PhonePe, Paytm</div>
                        </div>
                        <Shield className="text-water-500" size={24} />
                      </button>
                    </div>

                    {/* Card Details (if card selected) */}
                    {formData.paymentMethod === 'card' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4 pt-4 border-t border-slate-100"
                      >
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">
                            Card Number
                          </label>
                          <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            placeholder="1234 5678 9012 3456"
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handleInputChange}
                            placeholder="Name on card"
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">
                              Expiry Date
                            </label>
                            <input
                              type="text"
                              name="expiryDate"
                              value={formData.expiryDate}
                              onChange={handleInputChange}
                              placeholder="MM/YY"
                              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">
                              CVV
                            </label>
                            <input
                              type="text"
                              name="cvv"
                              value={formData.cvv}
                              onChange={handleInputChange}
                              placeholder="123"
                              maxLength="3"
                              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Security Badge */}
                    <div className="flex items-center gap-2 p-4 bg-green-50 rounded-lg border border-green-200">
                      <Lock className="text-green-600" size={20} />
                      <span className="text-sm font-semibold text-green-700">
                        Your payment information is secure and encrypted
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review Order */}
              {currentStep === 3 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Shipping Address Review */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <MapPin className="text-water-500" size={20} />
                        Shipping Address
                      </h3>
                      <button
                        onClick={() => setCurrentStep(1)}
                        className="text-water-600 hover:text-water-700 font-bold text-sm flex items-center gap-1"
                      >
                        <Edit2 size={14} />
                        Edit
                      </button>
                    </div>
                    <div className="text-sm text-slate-600 space-y-1">
                      <p className="font-bold text-slate-900">{formData.fullName || 'John Doe'}</p>
                      <p>{formData.address || '123 Main Street, Apartment 4B'}</p>
                      <p>{formData.city || 'Mumbai'}, {formData.state || 'Maharashtra'} - {formData.pincode || '400001'}</p>
                      <p className="pt-2">{formData.phone || '+91 98765 43210'}</p>
                      <p>{formData.email || 'john@example.com'}</p>
                    </div>
                  </div>

                  {/* Payment Method Review */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <CreditCard className="text-water-500" size={20} />
                        Payment Method
                      </h3>
                      <button
                        onClick={() => setCurrentStep(2)}
                        className="text-water-600 hover:text-water-700 font-bold text-sm flex items-center gap-1"
                      >
                        <Edit2 size={14} />
                        Edit
                      </button>
                    </div>
                    <p className="text-sm font-bold text-slate-900">
                      {formData.paymentMethod === 'cod' && 'Cash on Delivery'}
                      {formData.paymentMethod === 'card' && 'Credit/Debit Card'}
                      {formData.paymentMethod === 'upi' && 'UPI Payment'}
                    </p>
                  </div>

                  {/* Order Items */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2">
                      <Package className="text-water-500" size={20} />
                      Order Items
                    </h3>
                    <div className="space-y-3">
                      {orderItems.map((item) => (
                        <div key={item.id} className="flex gap-4 pb-3 border-b border-slate-100 last:border-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                            <p className="text-xs text-slate-500">{item.storage}</p>
                            <p className="text-xs text-slate-600 mt-1">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-slate-900">₹{item.price.toLocaleString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Order Complete */}
              {currentStep === 4 && (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-100 text-center"
                >
                  <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-200">
                    <CheckCircle size={48} className="text-white" />
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 mb-3">
                    Order Placed Successfully!
                  </h2>
                  <p className="text-slate-600 mb-2">
                    Order ID: <span className="font-bold text-slate-900">#SUN{Date.now().toString().slice(-6)}</span>
                  </p>
                  <p className="text-slate-500 mb-8 max-w-md mx-auto">
                    Thank you for your purchase! We'll send you a confirmation email shortly.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/orders"
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-water-500 to-water-600 text-white font-bold px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-water-200 transition-all duration-300"
                    >
                      Track Order
                      <ArrowRight size={20} />
                    </Link>
                    <Link
                      to="/products"
                      className="inline-flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-700 font-bold px-8 py-4 rounded-xl hover:bg-slate-50 transition-all duration-300"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            {currentStep < 4 && (
              <div className="flex gap-4 mt-6">
                {currentStep > 1 && (
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 px-6 py-3 border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all"
                  >
                    <ArrowLeft size={20} />
                    Back
                  </button>
                )}
                <button
                  onClick={currentStep === 3 ? handlePlaceOrder : handleNext}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-water-500 to-water-600 text-white font-bold px-6 py-3 rounded-xl hover:shadow-xl hover:shadow-water-200 transition-all duration-300"
                >
                  {currentStep === 3 ? 'Place Order' : 'Continue'}
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-slate-100 sticky top-28">
              <h3 className="text-xl font-black text-slate-900 mb-6">Order Summary</h3>
              
              {/* Items */}
              <div className="space-y-3 mb-6 pb-6 border-b border-slate-100">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-600">{item.name.slice(0, 25)}... x{item.quantity}</span>
                    <span className="font-bold text-slate-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6 pb-6 border-b border-slate-100">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-bold text-slate-900">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Delivery Charges</span>
                  <span className={`font-bold ${deliveryCharge === 0 ? 'text-green-600' : 'text-slate-900'}`}>
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-2xl font-black text-water-600">₹{total.toLocaleString()}</span>
              </div>

              {/* Trust Badges */}
              <div className="space-y-2 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Shield className="text-green-600" size={16} />
                  <span>Secure Checkout</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Truck className="text-blue-600" size={16} />
                  <span>Free Delivery on orders above ₹15,000</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <CheckCircle className="text-green-600" size={16} />
                  <span>100% Genuine Products</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CheckoutPages;