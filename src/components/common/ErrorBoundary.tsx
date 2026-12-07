import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Container } from '@/components/common/Container';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('Application error boundary caught:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-ivory-50 py-24 text-slate-700">
          <Container>
            <div className="mx-auto max-w-xl rounded-sm border border-border-200 bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Application Notice
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold text-navy-900">
                Unable to display this view
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                An unexpected error occurred while rendering this page. Please reload the page or
                return to the homepage.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/"
                  className="inline-flex min-h-[44px] items-center rounded-sm bg-navy-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-800"
                >
                  Return to Homepage
                </a>
              </div>
            </div>
          </Container>
        </div>
      );
    }

    return this.props.children;
  }
}
