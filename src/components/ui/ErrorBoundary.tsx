import { Component, type ErrorInfo, type ReactNode } from 'react';
import { siteConfig } from '../../config/siteConfig';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Prevents blank screens on unexpected runtime errors and offers quick recovery or waitlist fallback.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unexpected SAFEN website render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-safen-forest px-4 text-center text-white">
          <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
            Something went wrong loading this page.
          </h1>
          <p className="mt-3 max-w-md text-sm text-safen-mint/90">
            Please refresh the page, or join the SAFEN early-access waitlist directly below.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-safen-forestDeep"
            >
              Reload Page
            </button>
            <a
              href={siteConfig.waitlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Open Waitlist
            </a>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
