import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle, Mail } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const ForgetPassword = () => {
  const [identifier, setIdentifier] = useState('');

  const { forgotPass, loading, error, clearErr, user, initialized } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (initialized && user) navigate('/');
  }, [user, navigate, initialized]);

  useEffect(() => {
    return () => clearErr();
  }, [clearErr]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await forgotPass(identifier).unwrap();
      navigate(`/verify-otp?userId=${response.userId}&otp=${response.otp}`);
    } catch (err) {
      console.error('Forgot password failed:', err);
    }
  };

  const handleChange = (e) => {
    if (error) clearErr();
    setIdentifier(e.target.value);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image with Blur */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1625225233840-695456021cde?w=1920&h=1080&fit=crop&q=80"
          alt="Water Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 backdrop-blur-md bg-slate-900/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-slate-700/50">
          {/* Header */}
          <div className="mb-8">
            <div className="w-12 h-1 bg-cyan-500 rounded-full mb-6"></div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Recover<br />
              <span className="text-cyan-400">Password.</span>
            </h1>
            <p className="text-slate-400 leading-relaxed text-sm">
              Enter your registered email or phone number. We'll send you a secure OTP to reset your access.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 mb-6">
              <AlertCircle size={18} className="text-red-400 shrink-0" />
              <p className="text-sm text-red-400 font-medium leading-relaxed">
                {error}
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Account Identity
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500">
                  <Mail size={18} />
                </span>
                <input
                  type="text"
                  value={identifier}
                  onChange={handleChange}
                  placeholder="Email address or phone number"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-white placeholder-slate-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-bold py-3.5 px-4 rounded-lg transition-all duration-200 shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2 ${
                loading ? 'opacity-70 cursor-not-allowed' : 'hover:from-cyan-600 hover:to-cyan-700 hover:scale-[1.02]'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending OTP...
                </>
              ) : (
                <>
                  <span>Send OTP</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </form>

          {/* Back to Login */}
          <div className="mt-8 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </Link>
          </div>

          {/* Support Link */}
          <div className="mt-6 text-center border-t border-slate-700/50 pt-6">
            <p className="text-xs text-slate-500 uppercase tracking-wider">
              Need Assistance?{' '}
              <Link to="/contact" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
                Contact Support
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
