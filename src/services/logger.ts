import { logEvent as firebaseLogEvent } from 'firebase/analytics';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { analytics, db } from '@/lib/firebase';
import { AppError } from '@/utils/errorHandling';

// Log levels
export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
  CRITICAL = 'critical'
}

// Log entry interface
export interface LogEntry {
  id?: string;
  level: LogLevel;
  message: string;
  timestamp: Date;
  error?: AppError;
  context?: Record<string, unknown>;
  userId?: string;
  sessionId?: string;
  userAgent?: string;
  url?: string;
  component?: string;
  action?: string;
  metadata?: Record<string, unknown>;
}

// Error monitoring metrics
export interface ErrorMetrics {
  errorCount: number;
  errorRate: number;
  topErrors: Array<{
    message: string;
    count: number;
    lastOccurrence: Date;
  }>;
  errorsByComponent: Record<string, number>;
  criticalErrors: LogEntry[];
}

// Logger configuration
export interface LoggerConfig {
  enableConsoleLogging: boolean;
  enableFirebaseLogging: boolean;
  enableAnalytics: boolean;
  enableRemoteLogging: boolean;
  logLevel: LogLevel;
  maxLocalStorageEntries: number;
  sessionId: string;
}

class LoggerService {
  private config: LoggerConfig;
  private localLogs: LogEntry[] = [];
  private errorMetrics: ErrorMetrics = {
    errorCount: 0,
    errorRate: 0,
    topErrors: [],
    errorsByComponent: {},
    criticalErrors: []
  };

  constructor(config: Partial<LoggerConfig> = {}) {
    this.config = {
      enableConsoleLogging: true,
      enableFirebaseLogging: true,
      enableAnalytics: true,
      enableRemoteLogging: true,
      logLevel: LogLevel.INFO,
      maxLocalStorageEntries: 1000,
      sessionId: this.generateSessionId(),
      ...config
    };

    this.initializeLogger();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }

  private initializeLogger(): void {
    // Load existing logs from localStorage
    this.loadLocalLogs();

    // Set up global error handlers
    this.setupGlobalErrorHandlers();

    // Periodic cleanup of local logs
    setInterval(() => {
      this.cleanupLocalLogs();
    }, 60000); // Every minute
  }

  private setupGlobalErrorHandlers(): void {
    // Handle unhandled JavaScript errors
    window.addEventListener('error', (event) => {
      this.error('Unhandled JavaScript Error', {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        error: event.error
      });
    });

    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      this.error('Unhandled Promise Rejection', {
        reason: event.reason,
        promise: event.promise
      });
    });

    // Handle network errors
    window.addEventListener('offline', () => {
      this.warn('Network connection lost');
    });

    window.addEventListener('online', () => {
      this.info('Network connection restored');
    });
  }

  private shouldLog(level: LogLevel): boolean {
    const levels = [LogLevel.DEBUG, LogLevel.INFO, LogLevel.WARN, LogLevel.ERROR, LogLevel.CRITICAL];
    return levels.indexOf(level) >= levels.indexOf(this.config.logLevel);
  }

  private createLogEntry(
    level: LogLevel,
    message: string,
    context?: Record<string, unknown>,
    error?: AppError
  ): LogEntry {
    return {
      id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      level,
      message,
      timestamp: new Date(),
      error,
      context,
      userId: this.getCurrentUserId(),
      sessionId: this.config.sessionId,
      userAgent: navigator.userAgent,
      url: window.location.href,
      component: context?.component as string,
      action: context?.action as string,
      metadata: {
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        },
        performance: this.getPerformanceMetrics(),
        ...context?.metadata as Record<string, unknown>
      }
    };
  }

  private getCurrentUserId(): string | undefined {
    // Get user ID from authentication context or localStorage
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      return user.id || user.uid;
    } catch {
      return undefined;
    }
  }

  private getPerformanceMetrics(): Record<string, number> {
    if (!performance || !performance.now) return {};

    return {
      navigationStart: performance.timeOrigin,
      loadTime: performance.now(),
      memoryUsed: (performance as any).memory?.totalJSHeapSize || 0,
      memoryLimit: (performance as any).memory?.jsHeapSizeLimit || 0
    };
  }

  private async persistLogEntry(entry: LogEntry): Promise<void> {
    // Store in local array
    this.localLogs.push(entry);

    // Store in localStorage
    this.saveLocalLogs();

    // Send to Firebase if enabled
    if (this.config.enableFirebaseLogging) {
      try {
        await this.sendToFirebase(entry);
      } catch (error) {
        console.warn('Failed to send log to Firebase:', error);
      }
    }

    // Send analytics event if enabled
    if (this.config.enableAnalytics && analytics) {
      this.sendAnalyticsEvent(entry);
    }

    // Update error metrics
    this.updateErrorMetrics(entry);
  }

  private async sendToFirebase(entry: LogEntry): Promise<void> {
    if (!db) return;

    try {
      await addDoc(collection(db, 'logs'), {
        ...entry,
        timestamp: serverTimestamp(),
        error: entry.error ? {
          name: entry.error.name,
          message: entry.error.message,
          code: entry.error.code,
          statusCode: entry.error.statusCode,
          stack: entry.error.stack,
          isOperational: entry.error.isOperational,
          context: entry.error.context
        } : null
      });
    } catch (error) {
      console.warn('Failed to send log to Firebase:', error);
    }
  }

  private sendAnalyticsEvent(entry: LogEntry): void {
    if (!analytics) return;

    try {
      firebaseLogEvent(analytics, 'app_log', {
        log_level: entry.level,
        log_message: entry.message.substring(0, 100), // Limit message length
        error_code: entry.error?.code,
        component: entry.component,
        action: entry.action,
        user_id: entry.userId,
        session_id: entry.sessionId
      });

      // Send specific error events
      if (entry.level === LogLevel.ERROR || entry.level === LogLevel.CRITICAL) {
        firebaseLogEvent(analytics, 'app_error', {
          error_message: entry.error?.message || entry.message,
          error_code: entry.error?.code || 'UNKNOWN',
          error_component: entry.component,
          is_critical: entry.level === LogLevel.CRITICAL
        });
      }
    } catch (error) {
      console.warn('Failed to send analytics event:', error);
    }
  }

  private updateErrorMetrics(entry: LogEntry): void {
    if (entry.level === LogLevel.ERROR || entry.level === LogLevel.CRITICAL) {
      this.errorMetrics.errorCount++;

      // Update top errors
      const errorMessage = entry.error?.message || entry.message;
      const existingError = this.errorMetrics.topErrors.find(e => e.message === errorMessage);
      
      if (existingError) {
        existingError.count++;
        existingError.lastOccurrence = entry.timestamp;
      } else {
        this.errorMetrics.topErrors.push({
          message: errorMessage,
          count: 1,
          lastOccurrence: entry.timestamp
        });
      }

      // Sort top errors by count
      this.errorMetrics.topErrors.sort((a, b) => b.count - a.count);
      this.errorMetrics.topErrors = this.errorMetrics.topErrors.slice(0, 10);

      // Update errors by component
      if (entry.component) {
        this.errorMetrics.errorsByComponent[entry.component] = 
          (this.errorMetrics.errorsByComponent[entry.component] || 0) + 1;
      }

      // Track critical errors
      if (entry.level === LogLevel.CRITICAL) {
        this.errorMetrics.criticalErrors.push(entry);
        this.errorMetrics.criticalErrors = this.errorMetrics.criticalErrors.slice(-50); // Keep last 50
      }

      // Calculate error rate (errors per hour)
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
      const recentErrors = this.localLogs.filter(
        log => log.timestamp > oneHourAgo && 
               (log.level === LogLevel.ERROR || log.level === LogLevel.CRITICAL)
      );
      this.errorMetrics.errorRate = recentErrors.length;
    }
  }

  private loadLocalLogs(): void {
    try {
      const storedLogs = localStorage.getItem('app_logs');
      if (storedLogs) {
        this.localLogs = JSON.parse(storedLogs).map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp)
        }));
      }
    } catch (error) {
      console.warn('Failed to load local logs:', error);
      this.localLogs = [];
    }
  }

  private saveLocalLogs(): void {
    try {
      const logsToSave = this.localLogs.slice(-this.config.maxLocalStorageEntries);
      localStorage.setItem('app_logs', JSON.stringify(logsToSave));
    } catch (error) {
      console.warn('Failed to save local logs:', error);
    }
  }

  private cleanupLocalLogs(): void {
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    this.localLogs = this.localLogs.filter(log => log.timestamp > oneWeekAgo);
    this.saveLocalLogs();
  }

  private logToConsole(entry: LogEntry): void {
    if (!this.config.enableConsoleLogging) return;

    const logMessage = `[${entry.timestamp.toISOString()}] ${entry.level.toUpperCase()}: ${entry.message}`;
    const logData = {
      ...entry.context,
      error: entry.error,
      metadata: entry.metadata
    };

    switch (entry.level) {
      case LogLevel.DEBUG:
        console.debug(logMessage, logData);
        break;
      case LogLevel.INFO:
        console.info(logMessage, logData);
        break;
      case LogLevel.WARN:
        console.warn(logMessage, logData);
        break;
      case LogLevel.ERROR:
        console.error(logMessage, logData);
        break;
      case LogLevel.CRITICAL:
        console.error(`🚨 CRITICAL: ${logMessage}`, logData);
        break;
    }
  }

  // Public logging methods
  public debug(message: string, context?: Record<string, unknown>): void {
    if (!this.shouldLog(LogLevel.DEBUG)) return;

    const entry = this.createLogEntry(LogLevel.DEBUG, message, context);
    this.logToConsole(entry);
    this.persistLogEntry(entry);
  }

  public info(message: string, context?: Record<string, unknown>): void {
    if (!this.shouldLog(LogLevel.INFO)) return;

    const entry = this.createLogEntry(LogLevel.INFO, message, context);
    this.logToConsole(entry);
    this.persistLogEntry(entry);
  }

  public warn(message: string, context?: Record<string, unknown>): void {
    if (!this.shouldLog(LogLevel.WARN)) return;

    const entry = this.createLogEntry(LogLevel.WARN, message, context);
    this.logToConsole(entry);
    this.persistLogEntry(entry);
  }

  public error(message: string, context?: Record<string, unknown>, error?: AppError): void {
    if (!this.shouldLog(LogLevel.ERROR)) return;

    const entry = this.createLogEntry(LogLevel.ERROR, message, context, error);
    this.logToConsole(entry);
    this.persistLogEntry(entry);
  }

  public critical(message: string, context?: Record<string, unknown>, error?: AppError): void {
    const entry = this.createLogEntry(LogLevel.CRITICAL, message, context, error);
    this.logToConsole(entry);
    this.persistLogEntry(entry);

    // Send immediate notification for critical errors
    this.sendCriticalErrorNotification(entry);
  }

  private sendCriticalErrorNotification(entry: LogEntry): void {
    // In a real application, this would send notifications to monitoring services
    // like Slack, email, or push notifications
    console.error('🚨 CRITICAL ERROR DETECTED:', entry);
    
    // You could implement integrations with services like:
    // - Slack webhooks
    // - Email notifications
    // - Push notifications
    // - PagerDuty alerts
  }

  // Utility methods
  public getErrorMetrics(): ErrorMetrics {
    return { ...this.errorMetrics };
  }

  public getLogs(filter?: {
    level?: LogLevel;
    component?: string;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
  }): LogEntry[] {
    let filteredLogs = [...this.localLogs];

    if (filter) {
      if (filter.level) {
        filteredLogs = filteredLogs.filter(log => log.level === filter.level);
      }
      if (filter.component) {
        filteredLogs = filteredLogs.filter(log => log.component === filter.component);
      }
      if (filter.startDate) {
        filteredLogs = filteredLogs.filter(log => log.timestamp >= filter.startDate!);
      }
      if (filter.endDate) {
        filteredLogs = filteredLogs.filter(log => log.timestamp <= filter.endDate!);
      }
      if (filter.limit) {
        filteredLogs = filteredLogs.slice(-filter.limit);
      }
    }

    return filteredLogs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  public clearLogs(): void {
    this.localLogs = [];
    this.errorMetrics = {
      errorCount: 0,
      errorRate: 0,
      topErrors: [],
      errorsByComponent: {},
      criticalErrors: []
    };
    localStorage.removeItem('app_logs');
  }

  public exportLogs(format: 'json' | 'csv' = 'json'): string {
    if (format === 'csv') {
      const headers = ['timestamp', 'level', 'message', 'component', 'userId', 'error'];
      const rows = this.localLogs.map(log => [
        log.timestamp.toISOString(),
        log.level,
        log.message,
        log.component || '',
        log.userId || '',
        log.error?.message || ''
      ]);
      
      return [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    }

    return JSON.stringify(this.localLogs, null, 2);
  }

  public updateConfig(newConfig: Partial<LoggerConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }
}

// Create singleton instance
export const logger = new LoggerService();

// Export types and utilities
export type { LogEntry, ErrorMetrics, LoggerConfig };

// Convenience functions
export const logError = (message: string, error?: AppError, context?: Record<string, unknown>) => {
  logger.error(message, context, error);
};

export const logWarning = (message: string, context?: Record<string, unknown>) => {
  logger.warn(message, context);
};

export const logInfo = (message: string, context?: Record<string, unknown>) => {
  logger.info(message, context);
};

export const logDebug = (message: string, context?: Record<string, unknown>) => {
  logger.debug(message, context);
};

export const logCritical = (message: string, error?: AppError, context?: Record<string, unknown>) => {
  logger.critical(message, context, error);
};

export default logger;
