import React from 'react';
import '@/styles/globals.css';
import '@/styles/forms.css';
import '@/styles/components.css';
import '@/styles/responsive.css';
import { ThemeProvider } from '@/lib/contexts/ThemeContext';
import Link from 'next/link';
import { logger } from '@/lib/utils/logger';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        logger.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                    <div className="card max-w-md w-full text-center p-8">
                        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                            ⚠️
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Ocurrió un error inesperado</h1>
                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <div className="bg-red-50 text-red-700 p-3 rounded text-sm text-left mb-6 overflow-auto max-h-40">
                                {this.state.error.message}
                            </div>
                        )}
                        <div className="flex flex-col gap-3 mt-6">
                            <button 
                                className="btn btn-primary w-full"
                                onClick={() => this.setState({ hasError: false, error: null })}
                            >
                                Reintentar
                            </button>
                            <Link href="/" className="btn btn-secondary w-full text-center">
                                Volver al inicio
                            </Link>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default function App({ Component, pageProps }) {
    // Attempt to get the theme from the server-injected profile, otherwise default to light
    const initialTheme = pageProps?.profile?.theme || 'light';

    return (
        <ThemeProvider initialTheme={initialTheme}>
            <ErrorBoundary>
                <Component {...pageProps} />
            </ErrorBoundary>
        </ThemeProvider>
    );
}
