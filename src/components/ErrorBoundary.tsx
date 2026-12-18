import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  isFirestorePermissionError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      isFirestorePermissionError: false
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let parsedMessage = error?.message || 'An unexpected error occurred.';
    let isPermission = false;

    try {
      const parsed = JSON.parse(parsedMessage);
      if (parsed && typeof parsed.error === 'string' && 'operationType' in parsed) {
        parsedMessage = parsed.error;
        isPermission =
          parsed.error.toLowerCase().includes('permission') ||
          parsed.error.toLowerCase().includes('insufficient');
      }
    } catch {
      isPermission =
        parsedMessage.toLowerCase().includes('permission') ||
        parsedMessage.toLowerCase().includes('insufficient');
    }

    return {
      hasError: true,
      errorMessage: parsedMessage,
      isFirestorePermissionError: isPermission
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F3EE] text-[#111111] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FAF8F4] border border-[#111111]/12 rounded-3xl p-8 shadow-sm text-center space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF1EB] border border-[#FF5500]/25 text-[#FF5500] flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#111111]">
                {this.state.isFirestorePermissionError
                  ? 'Account Session Sync Required'
                  : 'Workspace Encountered an Issue'}
              </h2>
              <p className="text-xs text-[#5C5B57] leading-relaxed">
                {this.state.isFirestorePermissionError
                  ? 'Your Firebase database request could not be verified. Please sign in again with Google or reload your workspace.'
                  : this.state.errorMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full py-3 px-5 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Workspace</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
