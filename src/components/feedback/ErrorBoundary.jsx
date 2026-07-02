import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-industrial-950 px-6 text-center text-white">
          <div className="max-w-md">
            <p className="text-sm uppercase tracking-[0.25em] text-red-300">System fault</p>
            <h1 className="mt-4 text-3xl font-semibold">EdgeTwin interface recovered from an unexpected error.</h1>
            <button className="mt-6 rounded-lg bg-primary px-5 py-3 text-sm font-semibold" onClick={() => window.location.reload()}>
              Reload Platform
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
