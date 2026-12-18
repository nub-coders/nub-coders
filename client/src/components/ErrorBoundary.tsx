import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode };
type State = { hasError: boolean };

/**
 * Top-level error boundary. If any descendant throws during render, we show a
 * minimal recovery UI instead of white-screening the whole page. Kept
 * dependency-free and styled with the site's recovery classes.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <main className="recovery-page" aria-labelledby="recovery-title">
          <div className="recovery-card">
            <h1 className="section-title" id="recovery-title">Something went wrong.</h1>
            <p className="section-intro">
              An unexpected error occurred while rendering this page.
            </p>
            <a href="/" className="button button-primary">
              <span className="button-icon button-icon-start" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                  <path d="M3 8.5L9 3.5L15 8.5M4.5 7.5V14.5H13.5V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Reload home</span>
            </a>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
