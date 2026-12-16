import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Lock, ShieldAlert, ArrowRight, Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'student' | 'admin';
  pagePath?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole = 'student',
  pagePath
}) => {
  const { isAuthenticated, currentUser, isLoading, setRedirectAfterLogin } = useAuth();
  const { setActivePage, showToast } = useApp();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      if (pagePath) {
        setRedirectAfterLogin(pagePath);
      }
      showToast({
        type: 'warning',
        title: 'Authentication Required',
        message: 'Please log in to access this page.'
      });
      setActivePage('login');
    }
  }, [isLoading, isAuthenticated, pagePath]);

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-3">
        <Loader2 className="w-8 h-8 text-[#FF5500] animate-spin" />
        <p className="text-xs text-[#5C5B57] font-medium">Verifying user session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-white border border-[#111111]/10 shadow-sm text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFF1EB] border border-[#FF5500]/20 flex items-center justify-center text-[#FF5500]">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#111111]">
            Authentication Required
          </h2>
          <p className="text-xs text-[#5C5B57] leading-relaxed">
            Please log in with your account credentials or register a new profile to access this protected module.
          </p>
          <button
            onClick={() => setActivePage('login')}
            className="w-full py-2.5 px-4 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Go to Login</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (requiredRole === 'admin' && currentUser?.role !== 'admin') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-white border border-rose-200 shadow-sm text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#111111]">
            Administrator Access Restricted
          </h2>
          <p className="text-xs text-[#5C5B57] leading-relaxed">
            You are logged in as a student (<span className="font-semibold text-[#111111]">{currentUser?.name}</span>). Administrative privileges are required to access syllabus management and mock test controls.
          </p>
          <button
            onClick={() => setActivePage('dashboard')}
            className="w-full py-2.5 px-4 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Return to Student Dashboard
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
