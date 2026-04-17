import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center', color: 'var(--text-h)', background: 'var(--bg)', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>
          <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Something went wrong.</h2>
          <p style={{ color: 'var(--text)', marginBottom: '24px' }}>We could not load the dashboard right now.</p>
          <button 
            onClick={() => window.location.reload()} 
            style={{ padding: '10px 20px', cursor: 'pointer', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontFamily: "'DM Sans'" }}>
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
