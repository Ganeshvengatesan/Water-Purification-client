import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const VerifyOtp = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(60); // 60 seconds for 6-digit feel more secure
  const inputRefs = Array(6).fill().map(() => useRef(null));

  const { verifyOTP, loading, error, clearErr, user, initialized } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (initialized && user) navigate('/');
  }, [user, navigate, initialized]);

  useEffect(() => {
    return () => clearErr();
  }, [clearErr]);

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    if (error) clearErr();

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length === 6) {
      try {
        const userId = searchParams.get('userId');
        await verifyOTP({ userId, otp: otpValue }).unwrap();
        navigate(`/reset-password?userId=${userId}`);
      } catch (err) {
        console.error('OTP verification failed:', err);
      }
    }
  };

  const handleResend = () => {
    clearErr();
    setTimeLeft(60);
    setOtp(['', '', '', '', '', '']);
    console.log('OTP resent');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Left Side - Clean Water + Security Theme */}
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
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-14 h-14 bg-cyan-600/25 backdrop-blur-md rounded-2xl flex items-center justify-center border border-cyan-500/40">
                <ShieldCheck size={32} className="text-cyan-400" />
              </div>
              <span className="text-xl font-bold uppercase tracking-wider text-cyan-400">
                Secure Access
              </span>
            </div>

            <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mb-6">
              Pure Water,<br />
              <span className="text-cyan-400">Protected Account</span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed opacity-90">
              Your account is secured with advanced verification to ensure 
              safe access to your PureStream RO subscription.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - OTP Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo + Security Badge */}
          <div className="lg:hidden flex flex-col items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl">
              <ShieldCheck size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white text-center">
              Verify Your Phone Number
            </h2>
          </div>

          {/* Header (desktop + mobile) */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white mb-3 hidden lg:block">
              Verify your Phone Number
            </h2>
            <p className="text-slate-400">
              We've sent a 6-digit code to your registered mobile number
              <br className="hidden sm:inline" /> ending in <span className="font-bold text-white">•••• 4829</span>
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <AlertCircle size={18} className="text-red-400 shrink-0" />
              <p className="text-sm text-red-400 font-medium leading-relaxed">
                {error}
              </p>
            </div>
          )}

          {/* OTP Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 6-Digit OTP Inputs */}
            <div className="flex gap-3 sm:gap-4 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={inputRefs[index]}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 sm:w-14 h-14 sm:h-16 text-center text-2xl font-bold bg-slate-800 border-2 border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-white caret-cyan-400"
                  maxLength={1}
                  required
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={otp.some(digit => !digit) || loading}
              className={`w-full bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-semibold py-3.5 rounded-lg transition-all duration-300 shadow-lg shadow-cyan-900/30 flex items-center justify-center gap-2 ${
                otp.some(digit => !digit) || loading ? 'opacity-50 cursor-not-allowed' : 'hover:from-cyan-500 hover:to-cyan-400 hover:scale-[1.01]'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify & Proceed'
              )}
            </button>
            
            {/* Testing OTP Display (Dev Only) */}
            {searchParams.get('otp') && (
              <div className="p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl text-center animate-in zoom-in-95 duration-500">
                <p className="text-[10px] text-cyan-500/60 font-black uppercase tracking-[0.2em] mb-2">
                  Development Mode: Testing OTP
                </p>
                <div className="flex justify-center gap-2">
                  {searchParams.get('otp').split('').map((char, i) => (
                    <span key={i} className="text-xl font-mono font-bold text-cyan-400 bg-cyan-400/10 w-8 h-10 flex items-center justify-center rounded-lg border border-cyan-400/20">
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </form>

          {/* Resend Section */}
          <div className="text-center">
            <p className="text-sm text-slate-400 mb-2">
              Didn't receive the code?
            </p>
            {timeLeft > 0 ? (
              <p className="text-sm text-slate-500">
                Resend in <span className="font-medium text-cyan-400">{formatTime(timeLeft)}</span>
              </p>
            ) : (
              <button
                onClick={handleResend}
                className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                Resend Code
              </button>
            )}
          </div>

          {/* Footer Links */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800 text-sm">
            <Link
              to="/login"
              className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>

            <button className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
              Get Help
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;