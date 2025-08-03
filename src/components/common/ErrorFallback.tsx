import React from "react";
import { AlertTriangleIcon, RefreshCwIcon } from "lucide-react";

type ErrorFallbackProps = {
  error?: Error;
  resetError?: () => void;
  title?: string;
  description?: string;
  showRetry?: boolean;
  className?: string;
};

const ErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  resetError,
  title = "Something went wrong",
  description = "We encountered an error while loading this content. Please try again.",
  showRetry = true,
  className = "",
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center ${className}`}>
      <div className="rounded-full bg-error/10 p-3 mb-4">
        <AlertTriangleIcon className="h-8 w-8 text-error" />
      </div>
      
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      
      <p className="text-muted-foreground mb-6 max-w-md">{description}</p>
      
      {error && process.env.NODE_ENV === "development" && (
        <details className="mb-6 w-full max-w-2xl">
          <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
            Error Details (Development Only)
          </summary>
          <div className="mt-2 p-4 bg-muted rounded-md text-left">
            <p className="text-sm font-mono text-error mb-2">{error.name}: {error.message}</p>
            {error.stack && (
              <pre className="text-xs text-muted-foreground whitespace-pre-wrap overflow-auto">
                {error.stack}
              </pre>
            )}
          </div>
        </details>
      )}
      
      {showRetry && resetError && (
        <button
          onClick={resetError}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <RefreshCwIcon className="h-4 w-4" />
          Try Again
        </button>
      )}
    </div>
  );
};

// HOC for wrapping components with error boundary
class ErrorBoundary extends React.Component<
  {
    children: React.ReactNode;
    fallback?: React.ComponentType<ErrorFallbackProps>;
    onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  },
  { hasError: boolean; error?: Error }
> {
  constructor(props: {
    children: React.ReactNode;
    fallback?: React.ComponentType<ErrorFallbackProps>;
    onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || ErrorFallback;
      return (
        <FallbackComponent
          error={this.state.error}
          resetError={() => this.setState({ hasError: false, error: undefined })}
        />
      );
    }

    return this.props.children;
  }
}

export { ErrorFallback, ErrorBoundary };
