import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { ErrorBoundary } from '@/components/ErrorBoundary/ErrorBoundary';
import { vi } from 'vitest';

// Component that throws an error
function ErrorThrowingComponent({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Test error');
  }
  return <div>No error here</div>;
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    // Suppress console errors for testing
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renders children when there is no error', () => {
    render(
      <ErrorBoundary level="component">
        <ErrorThrowingComponent shouldThrow={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText('No error here')).toBeInTheDocument();
  });

  test('renders error UI when child component throws error', () => {
    render(
      <ErrorBoundary level="component" showErrorDetails={true}>
        <ErrorThrowingComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Component Error')).toBeInTheDocument();
    expect(screen.getByText('Test error')).toBeInTheDocument();
  });

  test('displays retry button and handles retry', () => {
    const { rerender } = render(
      <ErrorBoundary level="component">
        <ErrorThrowingComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText(/Retry/)).toBeInTheDocument();
    
    // Click retry
    fireEvent.click(screen.getByText(/Retry/));
    
    // Component should re-render
    rerender(
      <ErrorBoundary level="component">
        <ErrorThrowingComponent shouldThrow={false} />
      </ErrorBoundary>
    );
  });

  test('calls onError callback when error occurs', () => {
    const onError = vi.fn();
    
    render(
      <ErrorBoundary level="component" onError={onError}>
        <ErrorThrowingComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(onError).toHaveBeenCalled();
  });

  test('renders fallback component when provided', () => {
    const fallback = <div>Custom error fallback</div>;
    
    render(
      <ErrorBoundary level="component" fallback={fallback}>
        <ErrorThrowingComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Custom error fallback')).toBeInTheDocument();
  });
});
