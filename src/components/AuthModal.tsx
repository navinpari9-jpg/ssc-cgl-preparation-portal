import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { X, Lock, Mail, User, ArrowRight, Check } from 'lucide-react';
import { GoogleSignInButton } from './GoogleSignInButton';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, loginWithFirebaseGoogle, register, forgotPassword } = useAuth();
  const { showToast } = useApp();
  const [tab, setTab] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [targetYear, setTargetYear] = useState('2026-2027');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await login({ email: email.trim(), password });
      if (res.success) {
        showToast({
          type: 'success',
          title: 'Welcome Back!',
          message: 'Successfully authenticated.'
        });
        onClose();
      } else {
        setErrorMsg(res.error || 'Invalid email or password.');
      }
    } catch {
      setErrorMsg('Authentication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      setErrorMsg('Please fill in all registration fields.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await register({ 
        name: name.trim(), 
        email: email.trim(), 
        password, 
        confirmPassword: password,
        targetExamYear: targetYear 
      });
      if (res.success) {
        showToast({
          type: 'success',
          title: 'Account Created!',
          message: 'Your SSC CGL preparation workspace is ready.'
        });
        onClose();
      } else {
        setErrorMsg(res.error || 'Failed to create account.');
      }
    } catch {
      setErrorMsg('Network error during registration.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Please enter your registered email address.');
      return;
    }
    try {
      await forgotPassword(email.trim());
      showToast({
        type: 'info',
        title: 'Reset Link Dispatched',
        message: `Password reset instructions sent to ${email.trim()}.`
      });
      setTab('login');
    } catch {
      setErrorMsg('Could not dispatch reset email.');
    }
  };

  const handleGoogleSignIn = async () => {
    if (googleLoading || loading) return;
    setGoogleLoading(true);
    setErrorMsg('');
    try {
      const res = await loginWithFirebaseGoogle();
      if (res.success) {
        showToast({
          type: 'success',
          title: 'Signed In with Google',
          message: 'Your aspirant profile and cloud saves are active.'
        });
        onClose();
      } else {
        setErrorMsg(res.error || 'Google authentication failed.');
      }
    } catch {
      setErrorMsg('Google authentication failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-[#111111]/12 shadow-2xl p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#5C5B57] hover:text-[#111111] hover:bg-black/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#FFF1EB] border border-[#FF5500]/25 flex items-center justify-center text-[#FF5500] font-bold">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#111111]">
            {tab === 'login' && 'Sign in to SSC Portal'}
            {tab === 'register' && 'Register Aspirant Account'}
            {tab === 'forgot' && 'Reset Account Password'}
          </h2>
          <p className="text-xs text-[#5C5B57] mt-1">
            Access CBT mock tests, study materials &amp; AI doubt solver
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* Tab Switcher */}
        {tab !== 'forgot' && (
          <div className="flex p-1 mb-5 rounded-full bg-[#FAF8F4] border border-[#111111]/10 text-xs font-semibold">
            <button
              onClick={() => { setTab('login'); setErrorMsg(''); }}
              className={`flex-1 py-1.5 rounded-full transition-colors cursor-pointer ${
                tab === 'login'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#5C5B57] hover:text-[#111111]'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setTab('register'); setErrorMsg(''); }}
              className={`flex-1 py-1.5 rounded-full transition-colors cursor-pointer ${
                tab === 'register'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#5C5B57] hover:text-[#111111]'
              }`}
            >
              Register First
            </button>
          </div>
        )}

        {/* Google Quick Auth for Login & Register */}
        {tab !== 'forgot' && (
          <div className="mb-4 space-y-3.5">
            <GoogleSignInButton
              onClick={handleGoogleSignIn}
              loading={googleLoading}
              disabled={loading}
              label="Continue with Google"
            />
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[#111111]/10" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5B57]">
                or use email
              </span>
              <div className="h-px flex-1 bg-[#111111]/10" />
            </div>
          </div>
        )}

        {/* Forms */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1">
                Registered Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF8F4] border border-[#111111]/15 text-[#111111] focus:outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-[#111111]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setTab('forgot')}
                  className="text-[11px] text-[#FF5500] hover:underline cursor-pointer font-semibold"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF8F4] border border-[#111111]/15 text-[#111111] focus:outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <span className="text-[11px] text-[#5C5B57]">
                New aspirant?{' '}
                <button
                  type="button"
                  onClick={() => { setTab('register'); setErrorMsg(''); }}
                  className="text-[#FF5500] font-bold hover:underline cursor-pointer"
                >
                  Register here first
                </button>
              </span>
            </div>
          </form>
        )}

        {tab === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF8F4] border border-[#111111]/15 text-[#111111] focus:outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF8F4] border border-[#111111]/15 text-[#111111] focus:outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1">
                Password (min 4 characters)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF8F4] border border-[#111111]/15 text-[#111111] focus:outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1">
                Target Exam Year
              </label>
              <select
                value={targetYear}
                onChange={(e) => setTargetYear(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-[#FAF8F4] border border-[#111111]/15 text-[#111111] focus:outline-none focus:border-[#FF5500] focus:bg-white"
              >
                <option value="2026-2027">SSC CGL 2026-2027 (Upcoming)</option>
                <option value="2027-2028">SSC CGL 2027-2028</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? 'Registering...' : 'Complete Registration'}</span>
              <Check className="w-4 h-4" />
            </button>
          </form>
        )}

        {tab === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1">
                Registered Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter registered email address"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF8F4] border border-[#111111]/15 text-[#111111] focus:outline-none focus:border-[#FF5500] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Send Password Reset Instructions
            </button>

            <button
              type="button"
              onClick={() => { setTab('login'); setErrorMsg(''); }}
              className="w-full text-center text-xs text-[#5C5B57] hover:text-[#111111] cursor-pointer"
            >
              Back to Sign In
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
