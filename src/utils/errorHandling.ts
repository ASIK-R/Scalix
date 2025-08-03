import { ApiError } from '@/types';

// Error Types
export class AppError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly timestamp: Date;
  public readonly context?: Record<string, unknown>;

  constructor(
    message: string,
    code: string = 'UNKNOWN_ERROR',
    statusCode: number = 500,
    isOperational: boolean = true,
    context?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.timestamp = new Date();
    this.context = context;

    // Maintains proper stack trace for where our error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}

export class ValidationError extends AppError {
  public readonly field?: string;
  public readonly rules?: string[];

  constructor(
    message: string,
    field?: string,
    rules?: string[],
    context?: Record<string, unknown>
  ) {
    super(message, 'VALIDATION_ERROR', 400, true, context);
    this.name = 'ValidationError';
    this.field = field;
    this.rules = rules;
  }
}

export class NetworkError extends AppError {
  public readonly url?: string;
  public readonly method?: string;

  constructor(
    message: string,
    url?: string,
    method?: string,
    statusCode: number = 0,
    context?: Record<string, unknown>
  ) {
    super(message, 'NETWORK_ERROR', statusCode, true, context);
    this.name = 'NetworkError';
    this.url = url;
    this.method = method;
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication required', context?: Record<string, unknown>) {
    super(message, 'AUTHENTICATION_ERROR', 401, true, context);
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends AppError {
  public readonly requiredRole?: string;
  public readonly userRole?: string;

  constructor(
    message: string = 'Insufficient permissions',
    requiredRole?: string,
    userRole?: string,
    context?: Record<string, unknown>
  ) {
    super(message, 'AUTHORIZATION_ERROR', 403, true, context);
    this.name = 'AuthorizationError';
    this.requiredRole = requiredRole;
    this.userRole = userRole;
  }
}

export class NotFoundError extends AppError {
  public readonly resource?: string;
  public readonly resourceId?: string;

  constructor(
    message: string = 'Resource not found',
    resource?: string,
    resourceId?: string,
    context?: Record<string, unknown>
  ) {
    super(message, 'NOT_FOUND_ERROR', 404, true, context);
    this.name = 'NotFoundError';
    this.resource = resource;
    this.resourceId = resourceId;
  }
}

export class RateLimitError extends AppError {
  public readonly retryAfter?: number;

  constructor(
    message: string = 'Rate limit exceeded',
    retryAfter?: number,
    context?: Record<string, unknown>
  ) {
    super(message, 'RATE_LIMIT_ERROR', 429, true, context);
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
  }
}

// Error Result Type for functional error handling
export type Result<T, E = AppError> = 
  | { success: true; data: T; error?: never }
  | { success: false; data?: never; error: E };

// Safe async wrapper
export async function safeAsync<T>(
  promise: Promise<T>,
  errorTransform?: (error: unknown) => AppError
): Promise<Result<T>> {
  try {
    const data = await promise;
    return { success: true, data };
  } catch (error) {
    const appError = errorTransform ? errorTransform(error) : normalizeError(error);
    return { success: false, error: appError };
  }
}

// Safe sync wrapper
export function safe<T>(
  fn: () => T,
  errorTransform?: (error: unknown) => AppError
): Result<T> {
  try {
    const data = fn();
    return { success: true, data };
  } catch (error) {
    const appError = errorTransform ? errorTransform(error) : normalizeError(error);
    return { success: false, error: appError };
  }
}

// Error normalization
export function normalizeError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    return new AppError(
      error.message,
      'GENERIC_ERROR',
      500,
      true,
      { originalError: error.name, stack: error.stack }
    );
  }

  if (typeof error === 'string') {
    return new AppError(error, 'GENERIC_ERROR', 500, true);
  }

  return new AppError(
    'An unknown error occurred',
    'UNKNOWN_ERROR',
    500,
    false,
    { originalError: error }
  );
}

// Firebase error handling
export function handleFirebaseError(error: unknown): AppError {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const firebaseError = error as { code: string; message: string };
    
    switch (firebaseError.code) {
      case 'auth/user-not-found':
        return new AuthenticationError('User not found');
      case 'auth/wrong-password':
        return new AuthenticationError('Invalid password');
      case 'auth/email-already-in-use':
        return new ValidationError('Email is already registered');
      case 'auth/weak-password':
        return new ValidationError('Password is too weak');
      case 'auth/invalid-email':
        return new ValidationError('Invalid email format');
      case 'auth/user-disabled':
        return new AuthenticationError('Account has been disabled');
      case 'auth/too-many-requests':
        return new RateLimitError('Too many authentication attempts');
      case 'permission-denied':
        return new AuthorizationError('Permission denied');
      case 'not-found':
        return new NotFoundError('Resource not found');
      case 'already-exists':
        return new ValidationError('Resource already exists');
      case 'resource-exhausted':
        return new RateLimitError('Resource quota exceeded');
      case 'failed-precondition':
        return new ValidationError('Operation failed precondition check');
      case 'unavailable':
        return new NetworkError('Service temporarily unavailable', undefined, undefined, 503);
      default:
        return new AppError(
          firebaseError.message || 'Firebase operation failed',
          firebaseError.code,
          500,
          true,
          { firebaseCode: firebaseError.code }
        );
    }
  }

  return normalizeError(error);
}

// Network error handling
export function handleNetworkError(error: unknown, url?: string, method?: string): NetworkError {
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return new NetworkError('Network connection failed', url, method, 0);
  }

  if (typeof error === 'object' && error !== null && 'status' in error) {
    const networkError = error as { status: number; statusText?: string; message?: string };
    return new NetworkError(
      networkError.message || networkError.statusText || 'Network error',
      url,
      method,
      networkError.status
    );
  }

  return new NetworkError('Unknown network error', url, method, 0);
}

// Error reporter for monitoring services
export interface ErrorReporter {
  report(error: AppError, context?: Record<string, unknown>): void;
}

class ConsoleErrorReporter implements ErrorReporter {
  report(error: AppError, context?: Record<string, unknown>): void {
    const errorInfo = {
      name: error.name,
      message: error.message,
      code: error.code,
      statusCode: error.statusCode,
      timestamp: error.timestamp,
      context: { ...error.context, ...context },
      stack: error.stack,
    };

    if (error.statusCode >= 500) {
      console.error('🚨 Critical Error:', errorInfo);
    } else if (error.statusCode >= 400) {
      console.warn('⚠️ Client Error:', errorInfo);
    } else {
      console.info('ℹ️ Error Info:', errorInfo);
    }
  }
}

// Global error reporter instance
let errorReporter: ErrorReporter = new ConsoleErrorReporter();

export function setErrorReporter(reporter: ErrorReporter): void {
  errorReporter = reporter;
}

export function reportError(error: AppError, context?: Record<string, unknown>): void {
  errorReporter.report(error, context);
}

// Error boundary hook
export function useErrorHandler() {
  return {
    handleError: (error: unknown, context?: Record<string, unknown>) => {
      const appError = normalizeError(error);
      reportError(appError, context);
      return appError;
    },
    handleFirebaseError: (error: unknown, context?: Record<string, unknown>) => {
      const appError = handleFirebaseError(error);
      reportError(appError, context);
      return appError;
    },
    handleNetworkError: (error: unknown, url?: string, method?: string, context?: Record<string, unknown>) => {
      const appError = handleNetworkError(error, url, method);
      reportError(appError, context);
      return appError;
    },
  };
}

// Retry mechanism
export interface RetryOptions {
  maxAttempts: number;
  delay: number;
  backoffMultiplier?: number;
  shouldRetry?: (error: AppError) => boolean;
}

export async function withRetry<T>(
  operation: () => Promise<T>,
  options: RetryOptions
): Promise<T> {
  const { maxAttempts, delay, backoffMultiplier = 2, shouldRetry } = options;
  let lastError: AppError;
  let currentDelay = delay;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const result = await safeAsync(operation());
    
    if (result.success) {
      return result.data;
    }

    lastError = result.error;

    if (attempt === maxAttempts) {
      break;
    }

    if (shouldRetry && !shouldRetry(lastError)) {
      break;
    }

    // Wait before retrying
    await new Promise(resolve => setTimeout(resolve, currentDelay));
    currentDelay *= backoffMultiplier;
  }

  throw lastError!;
}

// Circuit breaker pattern
export class CircuitBreaker {
  private failures = 0;
  private lastFailureTime = 0;
  private state: 'closed' | 'open' | 'half-open' = 'closed';

  constructor(
    private readonly failureThreshold: number = 5,
    private readonly resetTimeout: number = 60000,
    private readonly monitoringPeriod: number = 60000
  ) {}

  async call<T>(operation: () => Promise<T>): Promise<T> {
    if (this.state === 'open') {
      if (Date.now() - this.lastFailureTime > this.resetTimeout) {
        this.state = 'half-open';
      } else {
        throw new AppError('Circuit breaker is open', 'CIRCUIT_BREAKER_OPEN', 503);
      }
    }

    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess(): void {
    this.failures = 0;
    this.state = 'closed';
  }

  private onFailure(): void {
    this.failures++;
    this.lastFailureTime = Date.now();

    if (this.failures >= this.failureThreshold) {
      this.state = 'open';
    }
  }

  getState(): string {
    return this.state;
  }

  getFailures(): number {
    return this.failures;
  }
}

// Convert API response to Result type
export function apiResponseToResult<T>(response: { success: boolean; data?: T; error?: ApiError }): Result<T> {
  if (response.success && response.data !== undefined) {
    return { success: true, data: response.data };
  }

  const error = response.error 
    ? new AppError(response.error.message, response.error.code, 400, true, response.error.details)
    : new AppError('API request failed', 'API_ERROR', 500);

  return { success: false, error };
}
