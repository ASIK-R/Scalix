/**
 * Advanced type guards and runtime validation utilities
 * for ensuring type safety throughout the application.
 */

import type {
  User,
  Service,
  Order,
  CartItem,
  ApiResponse,
  ApiError,
  BaseEntity,
  FirebaseResponse,
  UserPreferences,
  Price,
  OrderItem,
  PaymentInfo,
} from './index';

/**
 * Type guard for primitive types
 */
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value);
}

export function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean';
}

export function isDate(value: unknown): value is Date {
  return value instanceof Date && !isNaN(value.getTime());
}

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isArray<T>(value: unknown): value is T[] {
  return Array.isArray(value);
}

/**
 * Utility function to check if all properties exist on an object
 */
function hasProperties<T extends Record<string, unknown>>(
  obj: unknown,
  properties: (keyof T)[]
): obj is T {
  if (!isObject(obj)) return false;
  return properties.every(prop => prop in obj);
}

/**
 * Type guard for BaseEntity
 */
export function isBaseEntity(obj: unknown): obj is BaseEntity {
  return (
    isObject(obj) &&
    hasProperties(obj, ['id', 'createdAt', 'updatedAt']) &&
    isString(obj.id) &&
    isDate(obj.createdAt) &&
    isDate(obj.updatedAt)
  );
}

/**
 * Type guard for UserPreferences
 */
export function isUserPreferences(obj: unknown): obj is UserPreferences {
  return (
    isObject(obj) &&
    hasProperties(obj, ['theme', 'language', 'notifications', 'accessibility']) &&
    ['light', 'dark', 'system'].includes(obj.theme as string) &&
    isString(obj.language) &&
    isObject(obj.notifications) &&
    isObject(obj.accessibility)
  );
}

/**
 * Enhanced type guard for User with detailed validation
 */
export function isUser(obj: unknown): obj is User {
  if (!isObject(obj)) return false;
  
  const requiredProps: (keyof User)[] = [
    'id', 'uid', 'email', 'displayName', 'emailVerified',
    'role', 'preferences', 'lastLogin', 'status', 'createdAt', 'updatedAt'
  ];
  
  if (!hasProperties(obj, requiredProps)) return false;
  
  const user = obj as User;
  
  return (
    isString(user.id) &&
    isString(user.uid) &&
    isString(user.email) &&
    user.email.includes('@') && // Basic email validation
    isString(user.displayName) &&
    isBoolean(user.emailVerified) &&
    ['user', 'admin', 'moderator'].includes(user.role) &&
    isUserPreferences(user.preferences) &&
    isDate(user.lastLogin) &&
    ['active', 'inactive', 'suspended', 'pending_verification'].includes(user.status) &&
    isDate(user.createdAt) &&
    isDate(user.updatedAt)
  );
}

/**
 * Type guard for Price
 */
export function isPrice(obj: unknown): obj is Price {
  return (
    isObject(obj) &&
    hasProperties(obj, ['amount', 'currency', 'billing']) &&
    isNumber(obj.amount) &&
    obj.amount >= 0 &&
    isString(obj.currency) &&
    ['one-time', 'monthly', 'yearly', 'hourly'].includes(obj.billing as string)
  );
}

/**
 * Enhanced type guard for Service
 */
export function isService(obj: unknown): obj is Service {
  if (!isObject(obj)) return false;
  
  const requiredProps: (keyof Service)[] = [
    'id', 'name', 'description', 'shortDescription', 'category',
    'price', 'features', 'images', 'status', 'tags', 'metadata',
    'createdAt', 'updatedAt'
  ];
  
  if (!hasProperties(obj, requiredProps)) return false;
  
  const service = obj as Service;
  
  return (
    isString(service.id) &&
    isString(service.name) &&
    service.name.length > 0 &&
    isString(service.description) &&
    isString(service.shortDescription) &&
    ['web-development', 'mobile-development', 'design', 'marketing', 'consulting', 'maintenance'].includes(service.category) &&
    isPrice(service.price) &&
    isArray(service.features) &&
    service.features.every(isString) &&
    isArray(service.images) &&
    ['active', 'inactive', 'coming-soon', 'deprecated'].includes(service.status) &&
    isArray(service.tags) &&
    service.tags.every(isString) &&
    isObject(service.metadata) &&
    isDate(service.createdAt) &&
    isDate(service.updatedAt)
  );
}

/**
 * Type guard for OrderItem
 */
export function isOrderItem(obj: unknown): obj is OrderItem {
  return (
    isObject(obj) &&
    hasProperties(obj, ['serviceId', 'service', 'quantity', 'unitPrice', 'totalPrice', 'status']) &&
    isString(obj.serviceId) &&
    isService(obj.service) &&
    isNumber(obj.quantity) &&
    obj.quantity > 0 &&
    isPrice(obj.unitPrice) &&
    isPrice(obj.totalPrice) &&
    ['pending', 'in-progress', 'completed', 'cancelled'].includes(obj.status as string)
  );
}

/**
 * Type guard for PaymentInfo
 */
export function isPaymentInfo(obj: unknown): obj is PaymentInfo {
  return (
    isObject(obj) &&
    hasProperties(obj, ['method', 'status', 'amount']) &&
    ['credit-card', 'paypal', 'bank-transfer', 'cryptocurrency'].includes(obj.method as string) &&
    ['pending', 'processing', 'completed', 'failed', 'refunded'].includes(obj.status as string) &&
    isPrice(obj.amount)
  );
}

/**
 * Enhanced type guard for Order
 */
export function isOrder(obj: unknown): obj is Order {
  if (!isObject(obj)) return false;
  
  const requiredProps: (keyof Order)[] = [
    'id', 'orderNumber', 'userId', 'items', 'status',
    'payment', 'timeline', 'total', 'createdAt', 'updatedAt'
  ];
  
  if (!hasProperties(obj, requiredProps)) return false;
  
  const order = obj as Order;
  
  return (
    isString(order.id) &&
    isString(order.orderNumber) &&
    isString(order.userId) &&
    isArray(order.items) &&
    order.items.every(isOrderItem) &&
    ['pending', 'confirmed', 'in-progress', 'review', 'completed', 'cancelled', 'refunded'].includes(order.status) &&
    isPaymentInfo(order.payment) &&
    isArray(order.timeline) &&
    isPrice(order.total) &&
    isDate(order.createdAt) &&
    isDate(order.updatedAt)
  );
}

/**
 * Type guard for CartItem
 */
export function isCartItem(obj: unknown): obj is CartItem {
  return (
    isObject(obj) &&
    hasProperties(obj, ['serviceId', 'service', 'quantity', 'addedAt']) &&
    isString(obj.serviceId) &&
    isService(obj.service) &&
    isNumber(obj.quantity) &&
    obj.quantity > 0 &&
    isDate(obj.addedAt)
  );
}

/**
 * Type guard for ApiError
 */
export function isApiError(obj: unknown): obj is ApiError {
  return (
    isObject(obj) &&
    hasProperties(obj, ['code', 'message', 'timestamp']) &&
    isString(obj.code) &&
    isString(obj.message) &&
    isDate(obj.timestamp)
  );
}

/**
 * Type guard for ApiResponse
 */
export function isApiResponse<T>(
  obj: unknown,
  dataValidator?: (data: unknown) => data is T
): obj is ApiResponse<T> {
  if (!isObject(obj) || !hasProperties(obj, ['success'])) {
    return false;
  }
  
  const response = obj as ApiResponse<T>;
  
  if (!isBoolean(response.success)) {
    return false;
  }
  
  // If data is present and a validator is provided, validate the data
  if (response.data !== undefined && dataValidator) {
    if (!dataValidator(response.data)) {
      return false;
    }
  }
  
  // If error is present, validate it
  if (response.error !== undefined && !isApiError(response.error)) {
    return false;
  }
  
  return true;
}

/**
 * Type guard for FirebaseResponse
 */
export function isFirebaseResponse<T>(
  obj: unknown,
  dataValidator?: (data: unknown) => data is T
): obj is FirebaseResponse<T> {
  if (!isObject(obj) || !hasProperties(obj, ['success'])) {
    return false;
  }
  
  const response = obj as FirebaseResponse<T>;
  
  if (!isBoolean(response.success)) {
    return false;
  }
  
  // If data is present and a validator is provided, validate the data
  if (response.data !== undefined && dataValidator) {
    if (!dataValidator(response.data)) {
      return false;
    }
  }
  
  return true;
}

/**
 * Utility type guard for arrays of specific types
 */
export function isArrayOf<T>(
  value: unknown,
  itemValidator: (item: unknown) => item is T
): value is T[] {
  return isArray(value) && value.every(itemValidator);
}

/**
 * Type assertion helper with runtime validation
 */
export function assertType<T>(
  value: unknown,
  validator: (value: unknown) => value is T,
  errorMessage: string
): asserts value is T {
  if (!validator(value)) {
    throw new Error(errorMessage);
  }
}

/**
 * Safe parsing utility that returns null on validation failure
 */
export function safeParse<T>(
  value: unknown,
  validator: (value: unknown) => value is T
): T | null {
  return validator(value) ? value : null;
}

/**
 * Safe parsing utility that throws on validation failure
 */
export function strictParse<T>(
  value: unknown,
  validator: (value: unknown) => value is T,
  errorMessage?: string
): T {
  if (validator(value)) {
    return value;
  }
  throw new Error(errorMessage || 'Type validation failed');
}

/**
 * Validation result type for comprehensive error reporting
 */
export interface ValidationResult<T> {
  readonly success: boolean;
  readonly data?: T;
  readonly errors: string[];
}

/**
 * Comprehensive validator that collects all validation errors
 */
export function validateWithErrors<T>(
  value: unknown,
  validations: Array<{
    validator: (value: unknown) => boolean;
    errorMessage: string;
  }>
): ValidationResult<T> {
  const errors: string[] = [];
  
  for (const { validator, errorMessage } of validations) {
    if (!validator(value)) {
      errors.push(errorMessage);
    }
  }
  
  if (errors.length === 0) {
    return {
      success: true,
      data: value as T,
      errors: []
    };
  }
  
  return {
    success: false,
    errors
  };
}

/**
 * Firebase document converter with type validation
 */
export function createFirebaseConverter<T>(
  validator: (data: unknown) => data is T
) {
  return {
    toFirestore: (data: T): Record<string, unknown> => {
      // Convert to plain object for Firestore
      return JSON.parse(JSON.stringify(data));
    },
    fromFirestore: (
      snapshot: any,
      options?: any
    ): T => {
      const data = snapshot.data(options);
      
      // Convert Firestore timestamps to Date objects
      const convertedData = convertFirestoreTimestamps(data);
      
      if (!validator(convertedData)) {
        throw new Error(`Invalid data structure for type conversion: ${JSON.stringify(convertedData)}`);
      }
      
      return convertedData;
    }
  };
}

/**
 * Convert Firestore timestamps to Date objects recursively
 */
function convertFirestoreTimestamps(obj: any): any {
  if (obj === null || obj === undefined) {
    return obj;
  }
  
  if (obj.toDate && typeof obj.toDate === 'function') {
    return obj.toDate();
  }
  
  if (Array.isArray(obj)) {
    return obj.map(convertFirestoreTimestamps);
  }
  
  if (typeof obj === 'object') {
    const converted: any = {};
    for (const [key, value] of Object.entries(obj)) {
      converted[key] = convertFirestoreTimestamps(value);
    }
    return converted;
  }
  
  return obj;
}
