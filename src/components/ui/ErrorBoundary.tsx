import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center bg-red-50 text-red-900 rounded-xl border border-red-200 m-4">
          <h2 className="text-xl font-bold mb-2">Terjadi Kesalahan</h2>
          <p className="mb-4 text-sm text-red-700">Aplikasi mengalami crash di bagian ini.</p>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-red-100 text-left w-full max-w-md overflow-auto">
            <code className="text-xs font-mono text-red-600 block break-words">
              {this.state.error?.toString()}
            </code>
          </div>
          <button
            className="mt-6 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
            onClick={() => window.location.reload()}
          >
            Muat Ulang Aplikasi
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}