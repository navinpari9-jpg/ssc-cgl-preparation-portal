import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { 
  KeyRound, 
  Mail, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  Send,
  Loader2,
  Info
} from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const { forgotPassword } = useAuth();
  const { setActivePage, showToast } = useApp();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successInfo, setSuccessInfo] = useState<{ message: string; note?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setEmailError('');
    setSuccessInfo(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError('Enter your registered email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await forgotPassword(trimmedEmail);
      if (res.success) {
        setSuccessInfo({
          message: 'Password reset instructions have been sent.',
          note: res.note || 'Instructions have been dispatched to your registered address.'
        });
        showToast({
          type: 'success',
          title: 'Reset Link Dispatched',
          message: 'Password reset instructions have been sent to your registered email address.'
        });
      } else {
        setEmailError(res.message || 'Unable to process reset request. Please check email address.');
      }
    } catch (err) {
      setEmailError('Network error requesting password reset. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-6 px-2 sm:px-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-[#111111]/10 shadow-sm p-6 sm:p-10">
        
        {/* Header Icon */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#FFF1EB] border border-[#FF5500]/25 flex items-center justify-center text-[#FF5500]">
            <KeyRound className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5500]">
            Account Recovery
          </span>
          <h1 className="font-display text-2xl font-bold text-[#111111] mt-1">
            Forgot Password?
          </h1>
          <p className="text-xs text-[#5C5B57] mt-1">
            Enter your registered email address and we'll send you instructions to reset your password.
          </p>
        </div>

        {/* Success State */}
        {successInfo ? (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{successInfo.message}</span>
              </div>
              <p className="text-emerald-700 leading-relaxed pl-7">
                If an account with <span className="font-semibold text-[#111111]">{email}</span> exists, you will receive password reset instructions within a few minutes.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#111111]/10 text-xs text-[#5C5B57] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#111111] text-[11px] uppercase tracking-wide">
                <Info className="w-3.5 h-3.5 text-[#FF5500] shrink-0" />
                <span>Environment Notice</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Password reset dispatch is simulated for preview. In production deployments, configure your email service provider credentials (<code className="font-mono text-[#FF5500]">SMTP_HOST</code> or <code className="font-mono text-[#FF5500]">SENDGRID_API_KEY</code>) to deliver live messages.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActivePage('login')}
              className="w-full py-2.5 px-4 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Login</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            
            <div>
              <label 
                htmlFor="forgot-email" 
                className="block text-xs font-bold text-[#111111] mb-1"
              >
                Registered Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="Enter registered email address"
                  aria-invalid={Boolean(emailError)}
                  className={`w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-[#FAF8F4] border text-[#111111] placeholder-[#8A8882] focus:outline-none transition-colors ${
                    emailError 
                      ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500' 
                      : 'border-[#111111]/15 focus:border-[#FF5500] focus:bg-white focus:ring-1 focus:ring-[#FF5500]'
                  }`}
                />
              </div>
              {emailError && (
                <p className="text-[11px] text-rose-600 mt-1 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{emailError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-full bg-[#FF5500] hover:bg-[#E64D00] disabled:opacity-60 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending Instructions...</span>
                </>
              ) : (
                <>
                  <span>Send Reset Link</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setActivePage('login')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5B57] hover:text-[#111111] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Login</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
