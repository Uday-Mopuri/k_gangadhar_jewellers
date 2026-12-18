import React from 'react';
import { RefreshCw } from 'lucide-react';
import { KG_LOGO_URL } from '../data/heritageCatalog';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = 'We encountered an unexpected issue while loading the catalog.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string };
      if (parsed?.error) {
        if (parsed.error.toLowerCase().includes('permission')) {
          readable =
            'You do not have permission to perform this catalog action. Please sign in with the verified store owner account.';
        } else if (parsed.error.toLowerCase().includes('quota')) {
          readable =
            'Daily database quota has been reached. Quota resets at midnight Pacific time.';
        } else {
          readable = parsed.error;
        }
      }
    } catch {
      if (error.message) {
        readable = error.message;
      }
    }
    return { hasError: true, errorMessage: readable };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-light-surface text-light-on-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-8 text-center flex flex-col items-center gap-5">
            <div className="w-16 h-16 rounded-full border border-light-primary/60 overflow-hidden bg-wine-burgundy">
              <img
                src={KG_LOGO_URL}
                alt="K. Gangadhar Jewellers"
                className="w-full h-full object-cover scale-125"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="font-headline text-2xl text-light-primary italic">
                K. Gangadhar Jewellers
              </h1>
              <p className="font-body text-sm text-light-on-surface-variant">
                {this.state.errorMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary font-label text-xs uppercase tracking-widest hover:bg-brand-maroon transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Return to Storefront
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
