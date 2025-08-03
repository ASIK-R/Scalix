import { useState, useEffect, useCallback } from 'react';
import { withRetry, NetworkError, CircuitBreaker, safeAsync, AppError } from '@/utils/errorHandling';
import { logger } from '@/services/logger';
import { toastService } from '@/services/toastService';

// Network status
export interface NetworkStatus {
  isOnline: boolean;
  isRecovering: boolean;
  failedRequests: number;
  lastFailure: Date | null;
  retryAttempts: number;
}

// Recovery options
export interface RecoveryOptions {
  maxRetries?: number;
  retryDelay?: number;
  backoffMultiplier?: number;
  enableCircuitBreaker?: boolean;
  showToastNotifications?: boolean;
  onRecovery?: () => void;
  onFailure?: (error: AppError) => void;
}

// Hook for network recovery
export function useNetworkRecovery(options: RecoveryOptions = {}) {
  const {
    maxRetries = 3,
    retryDelay = 1000,
    backoffMultiplier = 2,
    enableCircuitBreaker = true,
    showToastNotifications = true,
    onRecovery,
    onFailure
  } = options;

  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    isOnline: navigator.onLine,
    isRecovering: false,
    failedRequests: 0,
    lastFailure: null,
    retryAttempts: 0
  });

  const [circuitBreaker] = useState(() => 
    enableCircuitBreaker ? new CircuitBreaker(5, 30000) : null
  );

  // Update network status
  const updateNetworkStatus = useCallback((updates: Partial<NetworkStatus>) => {
    setNetworkStatus(prev => ({ ...prev, ...updates }));
  }, []);

  // Handle network events
  useEffect(() => {
    const handleOnline = () => {
      updateNetworkStatus({ isOnline: true });
      
      if (networkStatus.failedRequests > 0) {
        logger.info('Network connection restored', {
          component: 'useNetworkRecovery',
          action: 'network_restored',
          previousFailures: networkStatus.failedRequests
        });

        if (showToastNotifications) {
          toastService.success('Connection restored! 🌐');
        }

        onRecovery?.();
      }
    };

    const handleOffline = () => {
      updateNetworkStatus({ isOnline: false });
      
      logger.warn('Network connection lost', {
        component: 'useNetworkRecovery',
        action: 'network_lost'
      });

      if (showToastNotifications) {
        toastService.warning('Connection lost. Retrying...', {
          duration: 6000
        });
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [networkStatus.failedRequests, showToastNotifications, updateNetworkStatus, onRecovery]);

  // Execute request with recovery
  const executeWithRecovery = useCallback(async <T>(
    operation: () => Promise<T>,
    operationName = 'operation'
  ): Promise<T> => {
    updateNetworkStatus({ isRecovering: true });

    try {
      // Use circuit breaker if enabled
      const executeOperation = circuitBreaker 
        ? () => circuitBreaker.call(operation)
        : operation;

      const result = await withRetry(executeOperation, {
        maxAttempts: maxRetries,
        delay: retryDelay,
        backoffMultiplier,
        shouldRetry: (error) => {
          // Retry network errors but not authentication or validation errors
          return error instanceof NetworkError || 
                 (error.message && error.message.includes('fetch'));
        }
      });

      // Reset failure count on success
      if (networkStatus.failedRequests > 0) {
        updateNetworkStatus({
          failedRequests: 0,
          lastFailure: null,
          retryAttempts: 0,
          isRecovering: false
        });

        logger.info('Network operation recovered', {
          component: 'useNetworkRecovery',
          action: 'operation_recovered',
          operationName,
          previousFailures: networkStatus.failedRequests
        });

        if (showToastNotifications && networkStatus.failedRequests > 0) {
          toastService.success('Operation successful after retry');
        }
      } else {
        updateNetworkStatus({ isRecovering: false });
      }

      return result;
    } catch (error) {
      const appError = error instanceof AppError ? error : new NetworkError(
        `Failed to execute ${operationName}`,
        undefined,
        'GET',
        0
      );

      updateNetworkStatus({
        failedRequests: networkStatus.failedRequests + 1,
        lastFailure: new Date(),
        retryAttempts: networkStatus.retryAttempts + 1,
        isRecovering: false
      });

      logger.error('Network operation failed', {
        component: 'useNetworkRecovery',
        action: 'operation_failed',
        operationName,
        failureCount: networkStatus.failedRequests + 1,
        retryAttempts: networkStatus.retryAttempts + 1
      }, appError);

      onFailure?.(appError);

      if (showToastNotifications) {
        toastService.networkError(appError, () => {
          executeWithRecovery(operation, operationName);
        });
      }

      throw appError;
    }
  }, [
    circuitBreaker,
    maxRetries,
    retryDelay,
    backoffMultiplier,
    networkStatus,
    updateNetworkStatus,
    showToastNotifications,
    onFailure
  ]);

  // Safe async operation with recovery
  const safeAsyncWithRecovery = useCallback(async <T>(
    operation: () => Promise<T>,
    operationName = 'operation'
  ) => {
    return safeAsync(() => executeWithRecovery(operation, operationName));
  }, [executeWithRecovery]);

  // Retry failed operation
  const retryOperation = useCallback(async <T>(
    operation: () => Promise<T>,
    operationName = 'retry_operation'
  ): Promise<T> => {
    logger.info('Retrying failed operation', {
      component: 'useNetworkRecovery',
      action: 'manual_retry',
      operationName
    });

    return executeWithRecovery(operation, operationName);
  }, [executeWithRecovery]);

  // Test connectivity
  const testConnectivity = useCallback(async (): Promise<boolean> => {
    try {
      const response = await fetch('/api/health', {
        method: 'GET',
        cache: 'no-cache',
        signal: AbortSignal.timeout(5000)
      });
      return response.ok;
    } catch {
      try {
        // Fallback: test with a simple request
        const response = await fetch('https://www.google.com/favicon.ico', {
          method: 'GET',
          mode: 'no-cors',
          cache: 'no-cache',
          signal: AbortSignal.timeout(5000)
        });
        return true;
      } catch {
        return false;
      }
    }
  }, []);

  // Force recovery check
  const forceRecoveryCheck = useCallback(async () => {
    updateNetworkStatus({ isRecovering: true });
    
    try {
      const isConnected = await testConnectivity();
      
      if (isConnected && !networkStatus.isOnline) {
        updateNetworkStatus({ isOnline: true, isRecovering: false });
        
        if (showToastNotifications) {
          toastService.success('Connection restored!');
        }
        
        onRecovery?.();
      } else {
        updateNetworkStatus({ isRecovering: false });
      }
      
      return isConnected;
    } catch (error) {
      updateNetworkStatus({ isRecovering: false });
      return false;
    }
  }, [networkStatus.isOnline, showToastNotifications, updateNetworkStatus, testConnectivity, onRecovery]);

  // Reset network status
  const resetNetworkStatus = useCallback(() => {
    updateNetworkStatus({
      failedRequests: 0,
      lastFailure: null,
      retryAttempts: 0,
      isRecovering: false
    });
    
    logger.info('Network status reset', {
      component: 'useNetworkRecovery',
      action: 'status_reset'
    });
  }, [updateNetworkStatus]);

  // Get circuit breaker status
  const getCircuitBreakerStatus = useCallback(() => {
    if (!circuitBreaker) return null;
    
    return {
      state: circuitBreaker.getState(),
      failures: circuitBreaker.getFailures()
    };
  }, [circuitBreaker]);

  return {
    networkStatus,
    executeWithRecovery,
    safeAsyncWithRecovery,
    retryOperation,
    testConnectivity,
    forceRecoveryCheck,
    resetNetworkStatus,
    getCircuitBreakerStatus
  };
}

// Hook for batch operations with recovery
export function useBatchNetworkRecovery(options: RecoveryOptions = {}) {
  const recovery = useNetworkRecovery(options);
  
  const executeBatch = useCallback(async <T>(
    operations: Array<() => Promise<T>>,
    operationNames?: string[]
  ): Promise<T[]> => {
    const results: T[] = [];
    const errors: AppError[] = [];
    
    for (let i = 0; i < operations.length; i++) {
      const operation = operations[i];
      const operationName = operationNames?.[i] || `batch_operation_${i}`;
      
      try {
        const result = await recovery.executeWithRecovery(operation, operationName);
        results.push(result);
      } catch (error) {
        const appError = error instanceof AppError ? error : new NetworkError(
          `Batch operation ${i} failed`
        );
        errors.push(appError);
        
        // Continue with other operations unless it's a critical failure
        if (errors.length >= operations.length * 0.5) {
          throw new NetworkError(
            `Batch operation failed: ${errors.length}/${operations.length} operations failed`
          );
        }
      }
    }
    
    if (errors.length > 0) {
      logger.warn('Batch operation completed with errors', {
        component: 'useBatchNetworkRecovery',
        action: 'batch_partial_failure',
        totalOperations: operations.length,
        successfulOperations: results.length,
        failedOperations: errors.length
      });
    }
    
    return results;
  }, [recovery]);
  
  return {
    ...recovery,
    executeBatch
  };
}

export default useNetworkRecovery;
