import { toast as sonnerToast } from 'sonner';
import { AppError } from '@/utils/errorHandling';
import { logger } from './logger';

// Toast types
export enum ToastType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
  LOADING = 'loading'
}

// Toast configuration
export interface ToastConfig {
  duration?: number;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
  dismissible?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
  description?: string;
  id?: string;
}

// Toast service class
class ToastService {
  private defaultConfig: ToastConfig = {
    duration: 4000,
    position: 'top-right',
    dismissible: true
  };

  // Success toast
  success(message: string, config?: ToastConfig): string {
    const finalConfig = { ...this.defaultConfig, ...config };
    
    logger.info('Success toast displayed', {
      component: 'ToastService',
      action: 'success',
      message: message.substring(0, 100)
    });

    return sonnerToast.success(message, {
      duration: finalConfig.duration,
      dismissible: finalConfig.dismissible,
      description: finalConfig.description,
      action: finalConfig.action,
      id: finalConfig.id
    });
  }

  // Error toast with enhanced error handling
  error(message: string | AppError, config?: ToastConfig): string {
    const finalConfig = { ...this.defaultConfig, duration: 6000, ...config };
    
    let errorMessage: string;
    let errorDetails: string | undefined;

    if (message instanceof AppError) {
      errorMessage = message.message;
      errorDetails = `Error Code: ${message.code}`;
      
      logger.error('Error toast displayed for AppError', {
        component: 'ToastService',
        action: 'error',
        errorCode: message.code,
        errorMessage: message.message
      }, message);
    } else {
      errorMessage = message;
      
      logger.warn('Error toast displayed for string message', {
        component: 'ToastService',
        action: 'error',
        message: message.substring(0, 100)
      });
    }

    return sonnerToast.error(errorMessage, {
      duration: finalConfig.duration,
      dismissible: finalConfig.dismissible,
      description: finalConfig.description || errorDetails,
      action: finalConfig.action,
      id: finalConfig.id
    });
  }

  // Warning toast
  warning(message: string, config?: ToastConfig): string {
    const finalConfig = { ...this.defaultConfig, duration: 5000, ...config };
    
    logger.warn('Warning toast displayed', {
      component: 'ToastService',
      action: 'warning',
      message: message.substring(0, 100)
    });

    return sonnerToast.warning(message, {
      duration: finalConfig.duration,
      dismissible: finalConfig.dismissible,
      description: finalConfig.description,
      action: finalConfig.action,
      id: finalConfig.id
    });
  }

  // Info toast
  info(message: string, config?: ToastConfig): string {
    const finalConfig = { ...this.defaultConfig, ...config };
    
    logger.info('Info toast displayed', {
      component: 'ToastService',
      action: 'info',
      message: message.substring(0, 100)
    });

    return sonnerToast.info(message, {
      duration: finalConfig.duration,
      dismissible: finalConfig.dismissible,
      description: finalConfig.description,
      action: finalConfig.action,
      id: finalConfig.id
    });
  }

  // Loading toast
  loading(message: string, config?: ToastConfig): string {
    const finalConfig = { ...this.defaultConfig, duration: Infinity, ...config };
    
    logger.info('Loading toast displayed', {
      component: 'ToastService',
      action: 'loading',
      message: message.substring(0, 100)
    });

    return sonnerToast.loading(message, {
      duration: finalConfig.duration,
      dismissible: finalConfig.dismissible,
      description: finalConfig.description,
      action: finalConfig.action,
      id: finalConfig.id
    });
  }

  // Dismiss a specific toast
  dismiss(toastId: string): void {
    sonnerToast.dismiss(toastId);
    
    logger.debug('Toast dismissed', {
      component: 'ToastService',
      action: 'dismiss',
      toastId
    });
  }

  // Dismiss all toasts
  dismissAll(): void {
    sonnerToast.dismiss();
    
    logger.debug('All toasts dismissed', {
      component: 'ToastService',
      action: 'dismissAll'
    });
  }

  // Promise toast - shows loading, then success/error
  async promise<T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    },
    config?: ToastConfig
  ): Promise<T> {
    const finalConfig = { ...this.defaultConfig, ...config };
    
    logger.info('Promise toast started', {
      component: 'ToastService',
      action: 'promise',
      loadingMessage: messages.loading
    });

    try {
      const result = await sonnerToast.promise(promise, {
        loading: messages.loading,
        success: (data: T) => {
          const successMessage = typeof messages.success === 'function' 
            ? messages.success(data) 
            : messages.success;
          
          logger.info('Promise toast succeeded', {
            component: 'ToastService',
            action: 'promise_success',
            message: successMessage
          });
          
          return successMessage;
        },
        error: (error: any) => {
          const errorMessage = typeof messages.error === 'function' 
            ? messages.error(error) 
            : messages.error;
          
          logger.error('Promise toast failed', {
            component: 'ToastService',
            action: 'promise_error',
            message: errorMessage
          });
          
          return errorMessage;
        }
      }, {
        duration: finalConfig.duration,
        dismissible: finalConfig.dismissible,
        description: finalConfig.description,
        action: finalConfig.action,
        id: finalConfig.id
      });

      return result;
    } catch (error) {
      throw error;
    }
  }

  // Network error toast with retry option
  networkError(error: AppError, retryFn?: () => void): string {
    const config: ToastConfig = {
      duration: 8000,
      action: retryFn ? {
        label: 'Retry',
        onClick: retryFn
      } : undefined,
      description: 'Check your internet connection and try again.'
    };

    return this.error(error, config);
  }

  // Validation error toast
  validationError(error: AppError, field?: string): string {
    const config: ToastConfig = {
      duration: 5000,
      description: field ? `Field: ${field}` : undefined
    };

    return this.error(error, config);
  }

  // Authentication error toast with login redirect
  authError(error: AppError, redirectToLogin?: () => void): string {
    const config: ToastConfig = {
      duration: 6000,
      action: redirectToLogin ? {
        label: 'Login',
        onClick: redirectToLogin
      } : undefined,
      description: 'Please log in to continue.'
    };

    return this.error(error, config);
  }

  // Success toast with undo action
  successWithUndo(message: string, undoFn: () => void): string {
    const config: ToastConfig = {
      duration: 6000,
      action: {
        label: 'Undo',
        onClick: undoFn
      }
    };

    return this.success(message, config);
  }

  // Update configuration
  updateConfig(newConfig: Partial<ToastConfig>): void {
    this.defaultConfig = { ...this.defaultConfig, ...newConfig };
    
    logger.info('Toast configuration updated', {
      component: 'ToastService',
      action: 'updateConfig',
      newConfig
    });
  }
}

// Create singleton instance
export const toastService = new ToastService();

// Convenience functions
export const showSuccess = (message: string, config?: ToastConfig) => 
  toastService.success(message, config);

export const showError = (message: string | AppError, config?: ToastConfig) => 
  toastService.error(message, config);

export const showWarning = (message: string, config?: ToastConfig) => 
  toastService.warning(message, config);

export const showInfo = (message: string, config?: ToastConfig) => 
  toastService.info(message, config);

export const showLoading = (message: string, config?: ToastConfig) => 
  toastService.loading(message, config);

export const showNetworkError = (error: AppError, retryFn?: () => void) => 
  toastService.networkError(error, retryFn);

export const showValidationError = (error: AppError, field?: string) => 
  toastService.validationError(error, field);

export const showAuthError = (error: AppError, redirectToLogin?: () => void) => 
  toastService.authError(error, redirectToLogin);

export const dismissToast = (toastId: string) => toastService.dismiss(toastId);

export const dismissAllToasts = () => toastService.dismissAll();

export default toastService;
