import React from 'react';
import { useApp } from '../context/AppContext';
import { AlertTriangle, Home, ArrowLeft, ShieldAlert } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const { setActivePage } = useApp();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white border border-[#111111]/10 rounded-3xl shadow-sm p-8 text-center space-y-6">
        
        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#FFF1EB] border border-[#FF5500]/25 flex items-center justify-center text-[#FF5500]">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[#FF5500] text-xs font-bold uppercase tracking-[0.16em]">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>HTTP 404 · Error</span>
          </div>
          
          <h1 className="font-display text-3xl font-extrabold text-[#111111] tracking-tight">
            Page Not Found
          </h1>

          <p className="text-sm text-[#5C5B57] leading-relaxed">
            The requested address or resource is not accessible, does not exist, or has been restricted on this portal.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => setActivePage('landing')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Go to Homepage</span>
          </button>

          <button
            onClick={() => setActivePage('dashboard')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#111111]/20 hover:bg-[#111111] hover:text-white text-[#111111] text-xs font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Student Dashboard</span>
          </button>
        </div>

        <div className="pt-4 border-t border-[#111111]/10 text-[11px] text-[#5C5B57]">
          SSC CGL Examination Preparation Portal · Security Enforced
        </div>
      </div>
    </div>
  );
};
