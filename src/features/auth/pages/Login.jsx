import React, { useState, useEffect } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Droplets, AlertCircle, ArrowLeft, Mail, Lock, LogIn as LoginIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
    rememberMe: false
  });

  const { login, googleLogin, loading, error, clearErr, user, initialized } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (initialized && user) {
      navigate('/');
    }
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
      await login({ identifier: formData.identifier, password: formData.password }).unwrap();
      navigate('/');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Since useGoogleLogin (implicit flow) returns an access token,
        // we can fetch user profile or pass access_token to backend.
        // For security, it's better to pass the token to backend and let it fetch user info.
        // My backend currently uses verifyIdToken.
        // To get ID Token with useGoogleLogin, we'd need to use 'auth-code' flow which is complex.
        // So for now, to keep the backend working with minimum changes, 
        // I will use a custom-styled button wrapper around the official GoogleLogin or find a way.
        // Actually, let's use the 'implicit' flow and update the backend to verify the access token if needed, 
        // OR better: use the custom button to TRIGGER the Google login.
        
        // Actually, there's a simpler way to have a custom button: 
        // The @react-oauth/google library allows custom buttons via useGoogleLogin easily.
        // If I want to keep compatibility with ticket.verifyIdToken, I should ideally get the id_token.
        // However, standard useGoogleLogin provides access_token.
        
        // Let's modify the backend to accept an access_token for Google Login as well.
        // For now, I'll stick to a beautiful wrapper around the standard logic or use the access token.
        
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

      {/* LEFT - Clean Water Image Section (lg screens only) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Pure Water Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1532969522125-2b8d49b8d6e0')`
          }}
        >
          {/* Strong dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/88 via-slate-950/80 to-slate-950/75" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 text-white">
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 bg-cyan-600/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-cyan-500/30">
                <Droplets size={32} className="text-cyan-400" strokeWidth={2.5} />
              </div>
              <h2 className="text-3xl font-black tracking-tight">SUN ENTERPRISES</h2>
            </div>

            <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mb-6">
              Pure Water for a  
              <span className="text-cyan-400 block mt-2">Healthier Life</span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed opacity-90 max-w-lg">
              Experience crystal-clear, refreshing water with our advanced reverse osmosis  
              systems — designed for maximum purity and great taste every day.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT - Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 bg-slate-950">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile-only Logo (center) */}
          <div className="lg:hidden flex flex-col items-center gap-4 mb-12">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl">
              <Droplets size={32} className="text-white" strokeWidth={2.5} />
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight">
              SUN <span className="text-cyan-400">ENTERPRISES</span>
            </h2>
          </div>

          {/* Form Title */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 text-center lg:text-left"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
              <Droplets size={20} className="text-cyan-400" />
              <span className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                SUN ENTERPRISES
              </span>
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight">Welcome Back</h2>
            <p className="text-slate-400">Please enter your details to sign in</p>
          </motion.div>

          {/* Error Alert */}
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="rounded-xl bg-red-950/40 border border-red-800/60 p-4 flex items-center gap-3 text-sm overflow-hidden"
              >
                <AlertCircle size={18} className="text-red-400 flex-shrink-0" />
                <span className="text-red-300/90">{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form Fields */}
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit} 
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-300 ml-1">
                Email or Phone Number
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type="text"
                  name="identifier"
                  value={formData.identifier}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all text-white placeholder-slate-600 outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="block text-sm font-semibold text-slate-300">
                  Password
                </label>
                <Link to="/forgot-password" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
                  Forgot password?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all text-white placeholder-slate-600 outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="w-4 h-4 rounded border-slate-600 text-cyan-600 focus:ring-cyan-500 bg-slate-800"
              />
              <label className="ml-2.5 text-sm text-slate-400 select-none">
                Keep me signed in
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-xl shadow-cyan-950/20 mt-4 flex items-center justify-center gap-2 group ${
                loading ? 'opacity-70 cursor-not-allowed' : 'hover:from-cyan-500 hover:to-cyan-400 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <LoginIcon size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </motion.form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-5 bg-slate-950 text-slate-500">OR CONTINUE WITH</span>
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
              <span className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">Sign in with Google</span>
            </button>
          </div>

          <p className="text-center text-sm text-slate-400 mt-10">
            Don't have an account?{' '}
            <Link to="/signup" className="text-cyan-400 hover:text-cyan-300 font-medium">
              Register
            </Link>
          </p>

          <p className="text-center text-xs text-slate-600 mt-12">
            © 2026 SUN ENTERPRISES
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;