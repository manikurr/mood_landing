import React from 'react';
import { STUDIO_INFO } from '../data/studioCatalog';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleReload = (): void => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <main className="sc-section" role="alert" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <div className="sc-wrap">
            <p className="sc-label mood_kicker">
              {STUDIO_INFO.name} &middot; {STUDIO_INFO.floor}
            </p>
            <h1 className="sc-display sc-display--md">Something shifted unexpectedly.</h1>
            <p className="sc-body">
              The page encountered an interruption before finishing render. Click below to return to the studio home.
            </p>
            <button type="button" className="mood_btn_solid" onClick={this.handleReload}>
              Return to Studio Home
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
