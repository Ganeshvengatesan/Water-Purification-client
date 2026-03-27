import React, { useState, useEffect } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Droplets, User, Mail, Phone, ArrowLeft, ShieldCheck, Zap, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    subscribe: false
  });

  const { register, googleLogin, loading, error, clearErr, user, initialized } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (initialized && user) navigate('/');
  }, [user, navigate, initialized]);

  useEffect(() => {
    return () => clearErr();
  }, [clearErr]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (error) clearErr();
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      }).unwrap();
      navigate('/login');
    } catch (err) {
      console.error('Sign up failed:', err);
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        await googleLogin(tokenResponse.access_token).unwrap();
        navigate('/');
      } catch (err) {
        console.error('Google login failed:', err);
      }
    },
    onError: (error) => console.log('Login Failed:', error)
  });

  return (
    <div className="min-h-screen flex bg-slate-950 relative">
      {/* Back to Home - Top Right Corner */}
      <Link
        to="/"
        className="absolute top-8 right-8 z-20 inline-flex items-center gap-2.5 text-slate-400 hover:text-white transition-all duration-300 group py-2 px-4 rounded-xl bg-slate-900/50 backdrop-blur-md border border-slate-800 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-semibold tracking-wide">Back to home</span>
      </Link>

      {/* LEFT - Clean Water Image Section (visible on lg+) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=1600&auto=format&fit=crop&q=85')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/88 via-slate-950/80 to-slate-950/75" />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 text-white">
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 bg-cyan-600/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-cyan-500/30">
                <Droplets size={32} className="text-cyan-400" strokeWidth={2.5} />
              </div>
              <h2 className="text-3xl font-black tracking-tight">SUN ENTERPRISES</h2>
            </div>

            <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mb-6">
              Experience the <span className="text-cyan-400">Purest</span><br />
              Water for your family.
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed opacity-90">
              Join 50,000+ households enjoying premium hydration every day.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT - Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 bg-slate-950">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex flex-col items-center gap-4 mb-10">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl">
              <Droplets size={32} className="text-white" strokeWidth={2.5} />
            </div>
            <h2 className="text-3xl font-black text-white">
              SUN <span className="text-cyan-400">ENTERPRISES</span>
            </h2>
          </div>

          {/* Form Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center px-3 py-1 bg-cyan-600/10 rounded-full border border-cyan-500/20">
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-[0.2em]">Step 01: Account</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <ShieldCheck size={14} />
                <span className="text-[10px] font-bold uppercase tracking-wider">Secure Setup</span>
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white mb-2">Create Account</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Join our community and enjoy pure, healthy water at your fingertips.
              </p>
            </div>
          </motion.div>

          {/* Error Alert */}
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl overflow-hidden"
              >
                <p className="text-sm text-red-400 text-center font-medium">
                  {error}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <motion.form 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit} 
            className="space-y-5"
          >
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-300 ml-1">
                Full Name
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 text-white placeholder-slate-600 transition-all outline-none"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-300 ml-1">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 text-white placeholder-slate-600 transition-all outline-none"
                  required
                />
              </div>
            </div>

            {/* Phone + Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-300 ml-1">
                  Phone Number
                </label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 text-white placeholder-slate-600 transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-300 ml-1">
                  Password
                </label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-11 py-3.5 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 text-white placeholder-slate-600 transition-all outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Maintenance Reminder Checkbox */}
            <div className="flex items-start">
              <input
                type="checkbox"
                name="subscribe"
                checked={formData.subscribe}
                onChange={handleChange}
                className="mt-1 w-4 h-4 rounded border-slate-600 text-cyan-600 focus:ring-cyan-500 bg-slate-800"
              />
              <label className="ml-3 text-sm text-slate-400 leading-relaxed">
                <span className="text-white font-medium">Subscribe to reminders</span><br />
                Get notified when it's time to replace filters
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-xl shadow-cyan-950/20 flex items-center justify-center gap-2 group mt-2 ${
                loading ? 'opacity-70 cursor-not-allowed' : 'hover:from-cyan-500 hover:to-cyan-400 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                   <Zap size={18} className="text-cyan-200 fill-cyan-200 group-hover:scale-125 transition-transform" />
                  <span>Get Started Now</span>
                </>
              )}
            </button>
          </motion.form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-700"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-4 bg-slate-950 text-slate-500 uppercase tracking-widest">OR</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button
               type="button"
               onClick={() => handleGoogleLogin()}
               className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 hover:border-slate-700 transition-all duration-300 group shadow-lg active:scale-[0.98]"
            >
              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center p-1 group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" className="w-full h-full">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
              </div>
              <span className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">Sign up with Google</span>
            </button>
          </div>

          {/* Terms & Sign In */}
          <div className="text-center space-y-4 mt-8">
            <p className="text-xs text-slate-500">
              By registering, you agree to our{' '}
              <Link to="/terms" className="text-cyan-400 hover:text-cyan-300">Terms</Link>{' '}
              &{' '}
              <Link to="/privacy" className="text-cyan-400 hover:text-cyan-300">Privacy</Link>
            </p>

            <p className="text-sm text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-medium">
                Sign In
              </Link>
            </p>

            <p className="text-xs text-slate-600 pt-2">
              © 2026 SUN ENTERPRISES
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
