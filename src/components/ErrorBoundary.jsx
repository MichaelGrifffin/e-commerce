import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Uncaught React Error caught by ErrorBoundary:', error, errorInfo);
  }

  handleReset = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {}
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justify: 'center',
          backgroundColor: '#F8F9FB',
          color: '#111827',
          padding: '2rem',
          textAlign: 'center',
          fontFamily: "'Inter', system-ui, sans-serif"
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#fee2e2',
            color: '#ef4444',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            marginBottom: '1.25rem'
          }}>
            <AlertTriangle size={32} />
          </div>

          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            ShopNexus Exception Detected
          </h1>

          <p style={{ color: '#6b7280', fontSize: '0.95rem', maxWidth: '480px', marginBottom: '1rem', lineHeight: 1.5 }}>
            An unexpected error occurred during rendering. Click below to clear cache and reload:
          </p>

          {this.state.error && (
            <pre style={{
              background: '#fee2e2',
              color: '#991b1b',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              textAlign: 'left',
              maxWidth: '650px',
              width: '100%',
              overflowX: 'auto',
              marginBottom: '1.5rem',
              whiteSpace: 'pre-wrap'
            }}>
              {this.state.error.toString()}
            </pre>
          )}

          <button
            onClick={this.handleReset}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#111827',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.95rem',
              borderRadius: '10px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <RefreshCw size={18} />
            <span>Reset App Cache & Reload</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
