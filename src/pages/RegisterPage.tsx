import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle
} from 'lucide-react';
import { GoogleSignInButton } from '../components/GoogleSignInButton';

export const RegisterPage: React.FC = () => {
  const { register, loginWithFirebaseGoogle } = useAuth();
  const { setActivePage, showToast } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [targetYear, setTargetYear] = useState('2026-2027');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [formError, setFormError] = useState('');

  const validate = (): boolean => {
    let isValid = true;
    setNameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');
    setFormError('');

    if (!name.trim()) {
      setNameError('Please enter your full name.');
      isValid = false;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError('Please enter your email address.');
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        setEmailError('Please enter a valid email address.');
        isValid = false;
      }
    }

    if (!password) {
      setPasswordError('Please enter a password.');
      isValid = false;
    } else if (password.length < 4) {
      setPasswordError('Password must be at least 4 characters long.');
      isValid = false;
    }

    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password.');
      isValid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match.');
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validate()) return;

    setIsSubmitting(true);
    setFormError('');

    try {
      const result = await register({
        name: name.trim(),
        email: email.trim(),
        password,
        confirmPassword,
        targetExamYear: targetYear
      });

      if (result.success) {
        showToast({
          type: 'success',
          title: 'Account Registered Successfully',
          message: 'Your credentials have been securely stored. Welcome to SSC CGL Preparation.'
        });
        setActivePage('dashboard');
      } else {
        setFormError(result.error || 'Failed to create account. Please try again.');
      }
    } catch {
      setFormError('Registration request failed. Please check your network connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    if (isGoogleLoading || isSubmitting) return;
    setIsGoogleLoading(true);
    setFormError('');
    try {
      const result = await loginWithFirebaseGoogle();
      if (result.success) {
        showToast({
          type: 'success',
          title: 'Account Synced with Google',
          message: 'Welcome to SSC CGL Preparation. Your profile is stored in the cloud.'
        });
        setActivePage('dashboard');
      } else {
        setFormError(result.error || 'Google authentication could not be completed.');
      }
    } catch {
      setFormError('Google sign-up failed. Please try again.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center py-6 px-4">
      <div className="w-full max-w-lg bg-white border border-[#111111]/10 rounded-3xl shadow-sm p-6 sm:p-10 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-1.5">
          <div className="w-11 h-11 rounded-2xl bg-[#111111] text-white flex items-center justify-center mx-auto mb-3 font-display font-black text-sm">
            SC
          </div>

          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5500]">
            Aspirant Registration
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#111111]">
            Create Your Account
          </h1>
          <p className="text-xs text-[#5C5B57]">
            Register with your email to start CBT mock tests, study materials, and performance tracking.
          </p>
        </div>

        {formError && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div className="space-y-4">
          <GoogleSignInButton
            onClick={handleGoogleSignUp}
            loading={isGoogleLoading}
            disabled={isSubmitting}
            label="Continue with Google"
          />

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-[#111111]/10" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5B57]">
              or register with email
            </span>
            <div className="h-px flex-1 bg-[#111111]/10" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#5C5B57] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                autoComplete="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border border-[#111111]/15 bg-[#FAF8F4] text-[#111111] placeholder-[#8A8882] focus:outline-none focus:border-[#FF5500] focus:bg-white focus:ring-2 focus:ring-[#FF5500]/15"
              />
            </div>
            {nameError && (
              <p className="text-[11px] text-rose-600 mt-1">{nameError}</p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#5C5B57] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border border-[#111111]/15 bg-[#FAF8F4] text-[#111111] placeholder-[#8A8882] focus:outline-none focus:border-[#FF5500] focus:bg-white focus:ring-2 focus:ring-[#FF5500]/15"
              />
            </div>
            {emailError && (
              <p className="text-[11px] text-rose-600 mt-1">{emailError}</p>
            )}
          </div>

          {/* Target Exam Year */}
          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-1.5">
              Target SSC CGL Exam Cycle
            </label>
            <select
              value={targetYear}
              onChange={(e) => setTargetYear(e.target.value)}
              className="w-full p-2.5 text-xs rounded-xl border border-[#111111]/15 bg-[#FAF8F4] text-[#111111] focus:outline-none focus:border-[#FF5500] focus:bg-white focus:ring-2 focus:ring-[#FF5500]/15"
            >
              <option value="2026-2027">SSC CGL 2026-2027 (Upcoming Cycle)</option>
              <option value="2027-2028">SSC CGL 2027-2028</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-1.5">
              Password (minimum 4 characters)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#5C5B57] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl border border-[#111111]/15 bg-[#FAF8F4] text-[#111111] placeholder-[#8A8882] focus:outline-none focus:border-[#FF5500] focus:bg-white focus:ring-2 focus:ring-[#FF5500]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5C5B57] hover:text-[#111111] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordError && (
              <p className="text-[11px] text-rose-600 mt-1">{passwordError}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#5C5B57] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border border-[#111111]/15 bg-[#FAF8F4] text-[#111111] placeholder-[#8A8882] focus:outline-none focus:border-[#FF5500] focus:bg-white focus:ring-2 focus:ring-[#FF5500]/15"
              />
            </div>
            {confirmPasswordError && (
              <p className="text-[11px] text-rose-600 mt-1">{confirmPasswordError}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
          >
            <span>{isSubmitting ? 'Registering Account...' : 'Register as Aspirant'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#111111]/10 text-center text-xs text-[#5C5B57]">
          Already have registered credentials?{' '}
          <button
            onClick={() => setActivePage('login')}
            className="font-semibold text-[#FF5500] hover:underline cursor-pointer"
          >
            Sign In Here
          </button>
        </div>

      </div>
    </div>
  );
};
