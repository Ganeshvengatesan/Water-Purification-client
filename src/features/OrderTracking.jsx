import React, { useState } from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  MapPin, 
  Calendar,
  Clock,
  Phone,
  Mail,
  Download,
  ArrowLeft,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar/Navbar';
import Footer from '../pages/Footer';

const OrderTracking = () => {
  const [trackingId, setTrackingId] = useState('');
  const [showTracking, setShowTracking] = useState(true);

  // Static order data
  const orderData = {
    orderId: '#SUN123456',
    orderDate: '12 Jan 2026',
    estimatedDelivery: '18 Jan 2026',
    status: 'in_transit',
    customer: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+91 98765 43210',
      address: '123 Main Street, Apartment 4B, Mumbai, Maharashtra - 400001'
    },
    items: [
      {
        id: 1,
        name: 'SUN ENTERPRISES Ultra RO+UV+MTDS',
        storage: '7L Storage',
        price: 14499,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1585704032915-c3400ca1f963?w=200&h=200&fit=crop'
      }
    ],
    timeline: [
      {
        status: 'Order Placed',
        date: '12 Jan 2026, 10:30 AM',
        description: 'Your order has been confirmed',
        completed: true,
        icon: CheckCircle
      },
      {
        status: 'Processing',
        date: '12 Jan 2026, 2:15 PM',
        description: 'Order is being prepared for shipment',
        completed: true,
        icon: Package
      },
      {
        status: 'Shipped',
        date: '13 Jan 2026, 9:00 AM',
        description: 'Package has been shipped',
        completed: true,
        icon: Truck
      },
      {
        status: 'Out for Delivery',
        date: 'Expected: 18 Jan 2026',
        description: 'Package will be delivered soon',
        completed: false,
        icon: MapPin
      },
      {
        status: 'Delivered',
        date: 'Pending',
        description: 'Package will be delivered to your address',
        completed: false,
        icon: CheckCircle
      }
    ],
    trackingNumber: 'SUN1234567890',
    courier: 'SUN Express Delivery',
    total: 14499
  };

  const handleTrackOrder = (e) => {
    e.preventDefault();
    setShowTracking(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-500';
      case 'shipped':
      case 'in_transit':
        return 'bg-blue-500';
      case 'delivered':
        return 'bg-green-500';
      case 'cancelled':
        return 'bg-red-500';
      default:
        return 'bg-slate-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'processing':
        return 'Processing';
      case 'shipped':
      case 'in_transit':
        return 'In Transit';
      case 'delivered':
        return 'Delivered';
      case 'cancelled':
        return 'Cancelled';
      default:
        return 'Pending';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/profile"
            className="inline-flex items-center gap-2 text-water-600 hover:text-water-700 font-bold mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Orders
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
            Track Your Order
          </h1>
          <p className="text-slate-500 font-medium">
            Monitor your order status in real-time
          </p>
        </div>

        {/* Track Order Form */}
        {!showTracking && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-water-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="text-water-500" size={32} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Enter Tracking Details</h2>
                <p className="text-slate-500">Enter your order ID or tracking number</p>
              </div>

              <form onSubmit={handleTrackOrder} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Order ID / Tracking Number
                  </label>
                  <input
                    type="text"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    placeholder="e.g., #SUN123456"
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-water-500 focus:border-water-500"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-water-500 to-water-600 text-white font-bold py-4 rounded-xl hover:shadow-xl hover:shadow-water-200 transition-all duration-300"
                >
                  Track Order
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Order Tracking Details */}
        {showTracking && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Tracking Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Status Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-water-500 to-water-600 rounded-2xl p-6 sm:p-8 text-white"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-water-100 text-sm font-semibold mb-1">Order ID</p>
                    <h2 className="text-3xl font-black">{orderData.orderId}</h2>
                  </div>
                  <div className={`px-4 py-2 rounded-full ${getStatusColor(orderData.status)} text-white text-sm font-bold`}>
                    {getStatusText(orderData.status)}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-water-100 text-sm mb-1">
                      <Calendar size={16} />
                      <span>Order Date</span>
                    </div>
                    <p className="font-bold text-lg">{orderData.orderDate}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-water-100 text-sm mb-1">
                      <Clock size={16} />
                      <span>Estimated Delivery</span>
                    </div>
                    <p className="font-bold text-lg">{orderData.estimatedDelivery}</p>
                  </div>
                </div>
              </motion.div>

              {/* Tracking Timeline */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100">
                <h3 className="text-xl font-black text-slate-900 mb-6">Order Timeline</h3>
                
                <div className="space-y-6">
                  {orderData.timeline.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <div key={index} className="relative flex gap-4">
                        {/* Timeline Line */}
                        {index < orderData.timeline.length - 1 && (
                          <div className={`absolute left-5 top-12 w-0.5 h-full ${
                            step.completed ? 'bg-water-500' : 'bg-slate-200'
                          }`} />
                        )}

                        {/* Icon */}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                          step.completed 
                            ? 'bg-water-500 text-white shadow-lg shadow-water-200' 
                            : 'bg-slate-100 text-slate-400'
                        }`}>
                          <Icon size={20} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 pb-8">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className={`font-bold ${
                              step.completed ? 'text-slate-900' : 'text-slate-400'
                            }`}>
                              {step.status}
                            </h4>
                            <span className={`text-sm font-semibold ${
                              step.completed ? 'text-slate-600' : 'text-slate-400'
                            }`}>
                              {step.date}
                            </span>
                          </div>
                          <p className={`text-sm ${
                            step.completed ? 'text-slate-600' : 'text-slate-400'
                          }`}>
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2">
                  <MapPin className="text-water-500" size={20} />
                  Delivery Address
                </h3>
                <div className="text-sm text-slate-600 space-y-1">
                  <p className="font-bold text-slate-900">{orderData.customer.name}</p>
                  <p>{orderData.customer.address}</p>
                  <p className="pt-2 flex items-center gap-2">
                    <Phone size={14} />
                    {orderData.customer.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail size={14} />
                    {orderData.customer.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Order Items */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 sticky top-28">
                <h3 className="text-lg font-black text-slate-900 mb-4">Order Items</h3>
                
                <div className="space-y-4">
                  {orderData.items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 text-sm line-clamp-2">
                          {item.name}
                        </h4>
                        <p className="text-xs text-slate-500">{item.storage}</p>
                        <p className="text-sm font-bold text-water-600 mt-1">
                          ₹{item.price.toLocaleString()} × {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 mt-4 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="text-xl font-black text-water-600">
                      ₹{orderData.total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2 mt-6">
                  <button className="w-full flex items-center justify-center gap-2 bg-water-500 hover:bg-water-600 text-white font-bold py-3 rounded-xl transition-colors">
                    <Download size={18} />
                    Download Invoice
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 border-2 border-slate-200 hover:border-slate-300 text-slate-700 font-bold py-3 rounded-xl transition-colors">
                    <AlertCircle size={18} />
                    Need Help?
                  </button>
                </div>
              </div>

              {/* Tracking Info */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h4 className="font-bold text-blue-900 mb-3">Tracking Information</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-blue-600 font-semibold">Tracking Number:</span>
                    <p className="text-blue-900 font-mono">{orderData.trackingNumber}</p>
                  </div>
                  <div>
                    <span className="text-blue-600 font-semibold">Courier:</span>
                    <p className="text-blue-900">{orderData.courier}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default OrderTracking;