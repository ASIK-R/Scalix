import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AppError, reportError, normalizeError } from '@/utils/errorHandling';
import { BaseComponentProps } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react';

interface Props extends BaseComponentProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: AppError, errorInfo: ErrorInfo) => void;
  showErrorDetails?: boolean;
  level: 'app' | 'page' | 'component';
}

interface State {
  hasError: boolean;
  error: AppError | null;
  errorInfo: ErrorInfo | null;
  errorId: string | null;
}

export class ErrorBoundary extends Component<Props, State> {
  private retryCount = 0;
  private readonly maxRetries = 3;

  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    const appError = normalizeError(error);
    const errorId = `error_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    
    return {
      hasError: true,
      error: appError,
      errorId,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    const appError = normalizeError(error);
    
    // Report error
    reportError(appError, {
      componentStack: errorInfo.componentStack,
      errorBoundaryLevel: this.props.level,
      retryCount: this.retryCount,
      timestamp: new Date().toISOString(),
    });

    // Call custom error handler if provided
    this.props.onError?.(appError, errorInfo);

    this.setState({
      errorInfo,
    });
  }

  private handleRetry = (): void => {
    if (this.retryCount < this.maxRetries) {
      this.retryCount++;
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null,
        errorId: null,
      });
    }
  };

  private handleGoHome = (): void => {
    window.location.href = '/';
  };

  private handleReportBug = (): void => {
    const { error, errorInfo, errorId } = this.state;
    if (!error || !errorId) return;

    const bugReport = {
      errorId,
      message: error.message,
      code: error.code,
      timestamp: error.timestamp,
      url: window.location.href,
      userAgent: navigator.userAgent,
      componentStack: errorInfo?.componentStack,
      stack: error.stack,
    };

    // In a real app, this would send to a bug tracking service
    console.log('Bug Report:', bugReport);
    
    // You could also copy to clipboard or open an email client
    if (navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(bugReport, null, 2));
      alert('Error details copied to clipboard');
    }
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return this.renderErrorUI();
    }

    return this.props.children;
  }

  private renderErrorUI(): ReactNode {
    const { error, errorId } = this.state;
    const { level, showErrorDetails = false } = this.props;
    const canRetry = this.retryCount < this.maxRetries;

    const errorTitle = this.getErrorTitle(level);
    const errorDescription = this.getErrorDescription(level);

    return (
      <div 
        className="flex items-center justify-center min-h-screen p-4 bg-background"
        role="alert"
        aria-live="assertive"
        aria-labelledby="error-title"
        aria-describedby="error-description"
      >
        <Card className="max-w-lg w-full shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 p-3 bg-destructive/10 rounded-full w-fit">
              <AlertTriangle className="h-8 w-8 text-destructive" aria-hidden="true" />
            </div>
            <CardTitle id="error-title" className="text-xl font-semibold">
              {errorTitle}
            </CardTitle>
            <CardDescription id="error-description" className="text-muted-foreground">
              {errorDescription}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error Details</AlertTitle>
                <AlertDescription>
                  {error.message}
                  {errorId && (
                    <div className="mt-2 text-xs text-muted-foreground">
                      Error ID: {errorId}
                    </div>
                  )}
                </AlertDescription>
              </Alert>
            )}

            {showErrorDetails && error && (
              <details className="text-sm">
                <summary className="cursor-pointer font-medium text-muted-foreground hover:text-foreground">
                  Technical Details
                </summary>
                <div className="mt-2 p-3 bg-muted rounded-md font-mono text-xs overflow-auto max-h-32">
                  <div><strong>Code:</strong> {error.code}</div>
                  <div><strong>Timestamp:</strong> {error.timestamp.toISOString()}</div>
                  {error.context && (
                    <div><strong>Context:</strong> {JSON.stringify(error.context, null, 2)}</div>
                  )}
                </div>
              </details>
            )}
          </CardContent>

          <CardFooter className="flex flex-col space-y-2">
            <div className="flex space-x-2 w-full">
              {canRetry && (
                <Button 
                  onClick={this.handleRetry} 
                  variant="default" 
                  size="sm"
                  className="flex-1"
                  aria-label={`Retry (${this.maxRetries - this.retryCount} attempts remaining)`}
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Retry ({this.maxRetries - this.retryCount} left)
                </Button>
              )}
              
              <Button 
                onClick={this.handleGoHome} 
                variant="outline" 
                size="sm"
                className="flex-1"
                aria-label="Go to homepage"
              >
                <Home className="mr-2 h-4 w-4" />
                Home
              </Button>
            </div>

            <Button 
              onClick={this.handleReportBug} 
              variant="ghost" 
              size="sm"
              className="w-full text-xs"
              aria-label="Report this bug to help us improve"
            >
              <Bug className="mr-2 h-3 w-3" />
              Report Bug
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  private getErrorTitle(level: string): string {
    switch (level) {
      case 'app':
        return 'Application Error';
      case 'page':
        return 'Page Error';
      case 'component':
        return 'Component Error';
      default:
        return 'Something went wrong';
    }
  }

  private getErrorDescription(level: string): string {
    switch (level) {
      case 'app':
        return 'The application encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.';
      case 'page':
        return 'This page encountered an error while loading. You can try again or navigate to a different page.';
      case 'component':
        return 'A component on this page failed to load properly. The rest of the page should still work normally.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  }
}

// HOC for wrapping components with error boundary
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<Props, 'children'>
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary {...errorBoundaryProps} level="component">
      <Component {...props} />
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;
  
  return WrappedComponent;
}

// Hook for programmatic error boundary
export function useErrorBoundary() {
  return {
    captureError: (error: Error | AppError) => {
      // This will trigger the error boundary
      throw error instanceof AppError ? error : normalizeError(error);
    },
  };
}

export default ErrorBoundary;
