import React, { useEffect } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  MapPin, 
  History, 
  User as UserIcon, 
  LogOut, 
  Droplets, 
  ShieldCheck, 
  Clock, 
  ChevronRight,
  Phone,
  Calendar,
  Eye,
  TrendingUp,
  CreditCard,
  Settings
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar/Navbar';
import { useAuth } from '../features/auth/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [activeTab, setActiveTab] = React.useState('Dashboard');
  const { user, logout, initialized } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (initialized && !user) {
      navigate('/login');
    }
  }, [user, navigate, initialized]);

  if (!initialized) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-water-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
  
  if (!user) return null;

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', section: 'ACCOUNT' },
    { icon: Package, label: 'My Orders', section: 'ACCOUNT' },
    { icon: MapPin, label: 'Saved Addresses', section: 'ACCOUNT' },
    { icon: History, label: 'Service History', section: 'ACCOUNT' },
    { icon: UserIcon, label: 'Edit Profile', section: 'SETTINGS' },
    { icon: LogOut, label: 'Logout', section: 'SETTINGS', color: 'text-red-500', hoverColor: 'hover:bg-red-50 hover:text-red-600', action: handleLogout },
  ];

  const recentOrders = [
    {
      id: '#ORD-55210',
      item: 'Carbon Filter Pack (3x)',
      date: 'Oct 10, 2023',
      status: 'Delivered',
      total: '$45.00',
      icon: <Droplets className="w-5 h-5 text-water-500" />
    },
    {
      id: '#ORD-55092',
      item: 'UV Lamp Replacement',
      date: 'Sep 24, 2023',
      status: 'Delivered',
      total: '$12.50',
      icon: <ShieldCheck className="w-5 h-5 text-aqua-400" />
    }
  ];

  const savedAddresses = [
    {
      id: 1,
      type: 'Home',
      name: user.name,
      address: '123 Water Street, Apartment 4B',
      city: 'Brooklyn, NY 11201',
      phone: user.phone || '+1 (555) 000-1234',
      isDefault: true
    }
  ];

  const renderDashboard = () => (
    <>
      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Purifier Status Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
        >
          <div className="flex justify-between items-start mb-10">
            <div className="flex gap-4 items-center">
              <div className="bg-water-100 p-3 rounded-2xl">
                <Droplets className="text-water-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">My Purifier Status</h3>
                <p className="text-slate-400 text-sm">Model: <span className="text-ocean-600 font-semibold bg-ocean-50 px-2 py-0.5 rounded-full">Elite Z1</span></p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs mb-1 uppercase tracking-wider">Last Service</p>
              <p className="text-slate-800 font-bold">Oct 12, 2023</p>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-end mb-2">
              <div>
                <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-semibold">Filter Health</p>
                <p className="text-4xl font-black text-slate-900 leading-none">65%</p>
              </div>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '65%' }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="bg-water-500 h-full rounded-full shadow-[0_0_15px_rgba(14,165,233,0.3)]"
              ></motion.div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-water-500 hover:bg-water-600 text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-water-200">
              <Calendar size={18} />
              Book Filter Change
            </button>
            <button className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-4 px-6 rounded-2xl transition-all">
              Full Report
            </button>
          </div>
        </motion.div>

        {/* Stats Column */}
        <div className="flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-water-500 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-water-200"
          >
            <div className="absolute -right-8 -bottom-8 opacity-10">
              <Droplets size={160} />
            </div>
            <p className="text-water-100 text-sm font-medium mb-1">Total Savings</p>
            <h4 className="text-4xl font-black mb-4">$420</h4>
            <p className="inline-block bg-water-400/30 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
              vs Bottled Water
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm"
          >
            <p className="text-slate-400 text-sm font-medium mb-1">Water Purified</p>
            <h4 className="text-3xl font-black text-slate-800 mb-2">1,240L</h4>
            <div className="flex items-center gap-2 text-ocean-600 font-bold text-sm bg-ocean-50 w-fit px-3 py-1 rounded-full">
              <TrendingUp size={14} />
              <span>12% monthly increase</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Active Service Requests */}
      <section className="mb-8">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-800">Active Service Requests</h3>
            <button className="text-water-500 font-bold text-sm flex items-center hover:underline">
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Request ID: #SR-89234</p>
            <div className="flex justify-between items-start mb-10">
              <h4 className="text-lg font-bold text-slate-800">Annual Maintenance Checkup</h4>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-slate-900 font-bold">Tech Support</p>
                  <p className="text-slate-400 text-xs">Assigned Technician</p>
                </div>
                <div className="w-12 h-12 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden bg-[url('https://i.pravatar.cc/150?u=tech')] bg-cover"></div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative pt-4 pb-8">
              <div className="absolute top-8 left-0 w-full h-1 bg-slate-200 rounded-full"></div>
              <div className="absolute top-8 left-0 w-3/4 h-1 bg-water-500 rounded-full shadow-[0_0_10px_rgba(14,165,233,0.3)]"></div>
              
              <div className="relative flex justify-between">
                {[
                  { label: 'Booked', date: 'Oct 24, 09:00', icon: ShieldCheck, done: true },
                  { label: 'Assigned', date: 'Oct 24, 11:30', icon: UserIcon, done: true },
                  { label: 'In Progress', date: 'ETA: 2:00 PM', icon: Package, current: true },
                  { label: 'Completed', icon: ShieldCheck, pending: true }
                ].map((step, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center relative z-10 border-4 border-white shadow-sm transition-all duration-500 ${
                      step.done ? 'bg-water-500 text-white' : 
                      step.current ? 'bg-water-500 text-white animate-pulse-slow' : 
                      'bg-slate-300 text-white opacity-40 grayscale'
                    }`}>
                      <step.icon size={14} />
                    </div>
                    <div className="mt-2 text-center">
                      <p className={`text-xs font-bold ${step.current ? 'text-water-600' : 'text-slate-800 disabled:opacity-50'}`}>{step.label}</p>
                      {step.date && <p className={`text-[10px] ${step.current ? 'text-water-500 font-bold' : 'text-slate-400'}`}>{step.date}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 text-slate-600 text-sm">
                <div className="w-2 h-2 rounded-full bg-ocean-500 animate-pulse"></div>
                <span>Technician is 2 miles away from your location</span>
              </div>
              <div className="flex gap-3">
                <button className="p-3 px-6 rounded-xl border border-slate-200 flex items-center gap-2 font-bold text-slate-700 hover:bg-slate-50 transition-all text-sm">
                  <Phone size={16} /> Contact
                </button>
                <button className="p-3 px-6 rounded-xl border border-slate-200 flex items-center gap-2 font-bold text-slate-700 hover:bg-slate-50 transition-all text-sm">
                  <LogOut className="rotate-180" size={16} /> Reschedule
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Recent Orders */}
      <section>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-800">Recent Orders</h3>
            <button className="text-water-500 font-bold text-sm flex items-center hover:underline uppercase tracking-wider">
              Order History
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-4">
                  <th className="pb-4 font-semibold text-[10px]">ITEM</th>
                  <th className="pb-4 font-semibold text-center text-[10px]">ORDER ID</th>
                  <th className="pb-4 font-semibold text-center text-[10px]">DATE</th>
                  <th className="pb-4 font-semibold text-center text-[10px]">STATUS</th>
                  <th className="pb-4 font-semibold text-center text-[10px]">TOTAL</th>
                  <th className="pb-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentOrders.map((order, idx) => (
                  <motion.tr 
                    key={order.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="group hover:bg-slate-50/50 transition-all rounded-2xl"
                  >
                    <td className="py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:bg-white transition-all shadow-sm">
                          {order.icon}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{order.item}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-center font-medium text-slate-500">{order.id}</td>
                    <td className="text-center">
                      <p className="text-slate-800 font-medium">{order.date.split(',')[0]},</p>
                      <p className="text-slate-400 text-xs">{order.date.split(',')[1]}</p>
                    </td>
                    <td className="text-center">
                      <span className="bg-ocean-50 text-ocean-600 px-4 py-1.5 rounded-full text-xs font-bold border border-ocean-100 flex items-center justify-center gap-1.5 w-fit mx-auto">
                        <div className="w-1.5 h-1.5 rounded-full bg-ocean-500"></div>
                        {order.status}
                      </span>
                    </td>
                    <td className="text-center font-bold text-slate-800">{order.total}</td>
                    <td className="text-right">
                      <button className="p-2 text-water-500 hover:bg-water-50 rounded-lg transition-all">
                        <Eye size={18} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>
    </>
  );

  const renderSavedAddresses = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Saved Addresses</h2>
          <p className="text-slate-500">Manage your delivery locations for faster checkout.</p>
        </div>
        <button className="bg-water-500 hover:bg-water-600 text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 transition-all">
          <MapPin size={18} /> Add New Address
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {savedAddresses.map((addr) => (
          <div 
            key={addr.id}
            className={`p-6 rounded-3xl border ${addr.isDefault ? 'border-water-200 bg-water-50/30' : 'border-slate-100 bg-white'} shadow-sm group hover:shadow-md transition-all relative overflow-hidden`}
          >
            {addr.isDefault && (
              <div className="absolute top-0 right-0 bg-water-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">
                Default
              </div>
            )}
            <div className="flex items-start gap-4 mb-4">
              <div className={`p-3 rounded-2xl ${addr.isDefault ? 'bg-water-100 text-water-600' : 'bg-slate-100 text-slate-500'}`}>
                {addr.type === 'Home' ? <LayoutDashboard size={20} /> : <Package size={20} />}
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-lg">{addr.type}</h4>
                <p className="text-slate-500 text-sm font-medium">{addr.name}</p>
              </div>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 text-slate-600">
                <MapPin size={16} className="mt-1 text-slate-400" />
                <div className="text-sm">
                  <p>{addr.address}</p>
                  <p>{addr.city}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Phone size={16} className="text-slate-400" />
                <p className="text-sm">{addr.phone}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-100">
              <button className="text-water-600 font-bold text-sm hover:underline">Edit</button>
              <button className="text-slate-400 font-bold text-sm hover:text-red-500">Remove</button>
              {!addr.isDefault && (
                <button className="text-slate-400 font-bold text-sm ml-auto hover:text-water-600">Set as Default</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen pt-24 bg-slate-50 flex font-sans">
      <Navbar />
      {/* Sidebar */}
      <aside className="w-80 bg-slate-50/50 pt-24 hidden lg:flex flex-col p-6 sticky top-0 h-screen">
        {/* Navigation Card */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-3 py-8 flex-1 flex flex-col overflow-hidden">
          
          {/* User Mini Profile - Moved to Top */}
          <div className="px-4 mb-8">
            <div className="relative group/profile cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-r from-water-400 to-aqua-400 rounded-3xl blur opacity-20 group-hover/profile:opacity-40 transition duration-500"></div>
              <div className="relative flex items-center gap-4 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-water-500 to-aqua-500 flex items-center justify-center border-2 border-white shadow-lg transform group-hover/profile:scale-105 transition-transform">
                  <UserIcon className="text-white" size={24} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-base font-black text-slate-800 truncate leading-tight">{user.name}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="w-2 h-2 rounded-full bg-water-500 animate-pulse"></div>
                    <p className="text-xs text-water-600 font-bold uppercase tracking-wider">Premium Member</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-8 overflow-y-auto px-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div>
              <p className="text-[11px] font-bold text-slate-400 tracking-[0.2em] mb-5 px-4 uppercase">Account Overview</p>
              <div className="space-y-1.5">
                {sidebarItems.filter(i => i.section === 'ACCOUNT').map((item) => (
                  <button
                    key={item.label}
                    onClick={() => (item.action ? item.action() : setActiveTab(item.label))}
                    className={`w-full flex items-center gap-3.5 px-5 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                      activeTab === item.label 
                        ? 'bg-water-500 text-white shadow-xl shadow-water-200' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className={`relative z-10 transition-transform duration-300 ${activeTab === item.label ? '' : 'group-hover:scale-110'}`}>
                      <item.icon 
                        size={20} 
                        className={`${
                          activeTab === item.label 
                            ? 'text-white' 
                            : 'text-slate-400 group-hover:text-water-500 transition-colors'
                        }`} 
                      />
                    </div>
                    <span className={`relative z-10 text-[15px] ${activeTab === item.label ? 'font-bold' : 'font-semibold'}`}>
                      {item.label}
                    </span>
                    {activeTab === item.label && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-water-500 to-aqua-500"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50">
              <p className="text-[11px] font-bold text-slate-400 tracking-[0.2em] mb-5 px-4 uppercase">Preferences</p>
              <div className="space-y-1.5">
                {sidebarItems.filter(i => i.section === 'SETTINGS').map((item) => (
                  <button
                    key={item.label}
                    onClick={() => (item.action ? item.action() : setActiveTab(item.label))}
                    className={`w-full flex items-center gap-3.5 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                      activeTab === item.label
                        ? 'bg-water-50/80 text-water-600 border border-water-100 shadow-sm'
                        : item.color 
                          ? 'text-red-500 hover:bg-red-50' 
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 hover:scale-[1.02]'
                    }`}
                  >
                    <item.icon 
                      size={20} 
                      className={`${
                        activeTab === item.label 
                          ? 'text-water-600' 
                          : item.color ? 'text-red-500' : 'text-slate-400 group-hover:text-slate-800'
                      }`} 
                    />
                    <span className={`text-[15px] ${activeTab === item.label ? 'font-bold' : 'font-semibold'}`}>
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Sticky Header - refined for professional edge-to-edge look */}
        <header className="sticky top-0 z-30 -mx-8 lg:-mx-12 px-8 lg:px-12 mb-10 pt-8 pb-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 shadow-sm transition-all duration-300">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="h-1 w-10 bg-gradient-to-r from-water-500 to-aqua-400 rounded-full"></div>
              <p className="text-water-600 font-bold text-[10px] uppercase tracking-[0.2em]">Customer Dashboard</p>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              {activeTab === 'Dashboard' ? (
                <span>Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-water-500 to-aqua-500">{user.name.split(' ')[0]}!</span></span>
              ) : activeTab}
            </h1>
            <p className="text-slate-500 mt-2 font-medium italic lg:text-base">
              {activeTab === 'Dashboard' 
                ? "Your purification systems are currently running at optimal performance." 
                : `Managing your account ${activeTab.toLowerCase()} preferences.`}
            </p>
          </motion.div>
          
          <div className="flex items-center gap-5">
            <div className="hidden xl:flex flex-col items-end border-r border-slate-200 pr-5">
              <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest">System Status</p>
              <p className="text-ocean-600 text-xs font-black flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-ocean-500 animate-pulse"></span>
                ALL SYSTEMS NOMINAL
              </p>
            </div>
            <div className="flex gap-3">
              <button className="group bg-white p-4 rounded-2xl border border-slate-100 text-slate-500 shadow-sm hover:shadow-xl hover:border-water-200 transition-all duration-300">
                <Clock size={22} className="group-hover:text-water-500 transition-colors" />
              </button>
              <button className="group bg-white p-4 rounded-2xl border border-slate-100 text-slate-500 shadow-sm hover:shadow-xl hover:border-water-200 transition-all duration-300 relative">
                <Package size={22} className="group-hover:text-water-500 transition-colors" />
                <span className="absolute top-3.5 right-3.5 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'Dashboard' ? renderDashboard() : 
           activeTab === 'Saved Addresses' ? renderSavedAddresses() : 
           <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 italic text-slate-400">
             {activeTab} content is coming soon...
           </div>
          }
        </div>
      </main>
    </div>
  );
};


export default Profile;