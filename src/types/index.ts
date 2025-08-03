/**
 * Core application entity with base properties.
 */
export interface BaseEntity {
  /** Unique identifier for the entity */
  readonly id: string;
  /** Date when the entity was created */
  readonly createdAt: Date;
  /** Date of the last update to the entity */
  readonly updatedAt: Date;
}

/**
 * Firebase-specific extension of BaseEntity
 */
export interface FirebaseEntity extends BaseEntity {
  /**
   * Ability to track metadata specifically for entities in Firebase.
   */
  readonly _firestoreMetadata?: Record<string, unknown>;
}

// User & Authentication Types
export interface User extends BaseEntity {
  readonly uid: string;
  readonly email: string;
  readonly displayName: string;
  readonly photoURL?: string;
  readonly emailVerified: boolean;
  readonly role: UserRole;
  readonly preferences: UserPreferences;
  readonly lastLogin: Date;
  readonly status: UserStatus;
}

export type UserRole = 'user' | 'admin' | 'moderator';
export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending_verification';

export interface UserPreferences {
  readonly theme: 'light' | 'dark' | 'system';
  readonly language: string;
  readonly notifications: NotificationPreferences;
  readonly accessibility: AccessibilityPreferences;
}

export interface NotificationPreferences {
  readonly email: boolean;
  readonly push: boolean;
  readonly marketing: boolean;
  readonly security: boolean;
}

export interface AccessibilityPreferences {
  readonly reducedMotion: boolean;
  readonly highContrast: boolean;
  readonly fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  readonly screenReader: boolean;
}

// Service Types
export interface Service extends BaseEntity {
  readonly name: string;
  readonly description: string;
  readonly shortDescription: string;
  readonly category: ServiceCategory;
  readonly price: Price;
  readonly features: readonly string[];
  readonly images: readonly ServiceImage[];
  readonly status: ServiceStatus;
  readonly tags: readonly string[];
  readonly metadata: ServiceMetadata;
}

export type ServiceCategory = 
  | 'web-development' 
  | 'mobile-development' 
  | 'design' 
  | 'marketing' 
  | 'consulting'
  | 'maintenance';

export type ServiceStatus = 'active' | 'inactive' | 'coming-soon' | 'deprecated';

export interface Price {
  readonly amount: number;
  readonly currency: string;
  readonly billing: BillingType;
  readonly discount?: Discount;
}

export type BillingType = 'one-time' | 'monthly' | 'yearly' | 'hourly';

export interface Discount {
  readonly type: 'percentage' | 'fixed';
  readonly value: number;
  readonly validUntil?: Date;
  readonly conditions?: string[];
}

export interface ServiceImage {
  readonly url: string;
  readonly alt: string;
  readonly caption?: string;
  readonly width: number;
  readonly height: number;
  readonly formats: readonly ImageFormat[];
}

export interface ImageFormat {
  readonly format: 'webp' | 'jpg' | 'png' | 'avif';
  readonly url: string;
  readonly width: number;
  readonly height: number;
}

export interface ServiceMetadata {
  readonly difficulty: 'beginner' | 'intermediate' | 'advanced';
  readonly estimatedDuration: string;
  readonly supportLevel: 'basic' | 'standard' | 'premium';
  readonly customizable: boolean;
}

// Order & Cart Types
export interface CartItem {
  readonly serviceId: string;
  readonly service: Service;
  readonly quantity: number;
  readonly customizations?: Record<string, unknown>;
  readonly addedAt: Date;
}

export interface Cart {
  readonly items: readonly CartItem[];
  readonly total: Price;
  readonly estimatedDelivery?: Date;
  readonly appliedCoupons: readonly string[];
}

export interface Order extends BaseEntity {
  readonly orderNumber: string;
  readonly userId: string;
  readonly items: readonly OrderItem[];
  readonly status: OrderStatus;
  readonly payment: PaymentInfo;
  readonly shipping?: ShippingInfo;
  readonly timeline: readonly OrderEvent[];
  readonly total: Price;
  readonly notes?: string;
}

export interface OrderItem {
  readonly serviceId: string;
  readonly service: Service;
  readonly quantity: number;
  readonly unitPrice: Price;
  readonly totalPrice: Price;
  readonly customizations?: Record<string, unknown>;
  readonly status: OrderItemStatus;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'in-progress' 
  | 'review' 
  | 'completed' 
  | 'cancelled' 
  | 'refunded';

export type OrderItemStatus = 
  | 'pending' 
  | 'in-progress' 
  | 'completed' 
  | 'cancelled';

export interface OrderEvent {
  readonly type: string;
  readonly description: string;
  readonly timestamp: Date;
  readonly performedBy: string;
  readonly metadata?: Record<string, unknown>;
}

export interface PaymentInfo {
  readonly method: PaymentMethod;
  readonly status: PaymentStatus;
  readonly transactionId?: string;
  readonly amount: Price;
  readonly processedAt?: Date;
  readonly refundInfo?: RefundInfo;
}

export type PaymentMethod = 'credit-card' | 'paypal' | 'bank-transfer' | 'cryptocurrency';
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface RefundInfo {
  readonly amount: Price;
  readonly reason: string;
  readonly processedAt: Date;
  readonly refundId: string;
}

export interface ShippingInfo {
  readonly address: Address;
  readonly method: ShippingMethod;
  readonly trackingNumber?: string;
  readonly estimatedDelivery: Date;
  readonly actualDelivery?: Date;
}

export interface Address {
  readonly street: string;
  readonly city: string;
  readonly state: string;
  readonly postalCode: string;
  readonly country: string;
}

export type ShippingMethod = 'standard' | 'express' | 'overnight' | 'digital';

// API Response Types
export interface ApiResponse<T = unknown> {
  readonly success: boolean;
  readonly data?: T;
  readonly error?: ApiError;
  readonly metadata?: ResponseMetadata;
}

export interface ApiError {
  readonly code: string;
  readonly message: string;
  readonly details?: Record<string, unknown>;
  readonly timestamp: Date;
}

export interface ResponseMetadata {
  readonly page?: number;
  readonly limit?: number;
  readonly total?: number;
  readonly hasMore?: boolean;
  readonly requestId: string;
}

// Form & Validation Types
export interface FormField<T = string> {
  readonly value: T;
  readonly error?: string;
  readonly touched: boolean;
  readonly dirty: boolean;
}

export interface ValidationRule<T = string> {
  readonly required?: boolean;
  readonly min?: number;
  readonly max?: number;
  readonly pattern?: RegExp;
  readonly custom?: (value: T) => string | undefined;
}

// Component Props Types
export interface BaseComponentProps {
  readonly className?: string;
  readonly testId?: string;
  readonly 'aria-label'?: string;
  readonly 'aria-describedby'?: string;
}

export interface LoadingState {
  readonly isLoading: boolean;
  readonly loadingText?: string;
  readonly progress?: number;
}

export interface ErrorState {
  readonly hasError: boolean;
  readonly error?: Error | ApiError;
  readonly retry?: () => void;
}

// Theme & UI Types
export interface Theme {
  readonly colors: ThemeColors;
  readonly spacing: ThemeSpacing;
  readonly typography: ThemeTypography;
  readonly breakpoints: ThemeBreakpoints;
  readonly shadows: ThemeShadows;
  readonly borderRadius: ThemeBorderRadius;
}

export interface ThemeColors {
  readonly primary: ColorScale;
  readonly secondary: ColorScale;
  readonly accent: ColorScale;
  readonly neutral: ColorScale;
  readonly success: ColorScale;
  readonly warning: ColorScale;
  readonly error: ColorScale;
  readonly info: ColorScale;
}

export interface ColorScale {
  readonly 50: string;
  readonly 100: string;
  readonly 200: string;
  readonly 300: string;
  readonly 400: string;
  readonly 500: string;
  readonly 600: string;
  readonly 700: string;
  readonly 800: string;
  readonly 900: string;
  readonly 950: string;
}

export interface ThemeSpacing {
  readonly xs: string;
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
  readonly xl: string;
  readonly '2xl': string;
  readonly '3xl': string;
  readonly '4xl': string;
}

export interface ThemeTypography {
  readonly fontFamily: {
    readonly sans: readonly string[];
    readonly serif: readonly string[];
    readonly mono: readonly string[];
  };
  readonly fontSize: Record<string, readonly [string, string]>;
  readonly fontWeight: Record<string, string>;
  readonly lineHeight: Record<string, string>;
}

export interface ThemeBreakpoints {
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
  readonly xl: string;
  readonly '2xl': string;
}

export interface ThemeShadows {
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
  readonly xl: string;
  readonly '2xl': string;
}

export interface ThemeBorderRadius {
  readonly none: string;
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
  readonly xl: string;
  readonly full: string;
}

// Utility Types
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type NonNullable<T> = T extends null | undefined ? never : T;

export type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

// Environment Types
/**
 * Type definition for environment variables used in the application.
 */
export interface Environment {
  readonly NODE_ENV: 'development' | 'production' | 'test';
  readonly VITE_FIREBASE_API_KEY: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN: string;
  readonly VITE_FIREBASE_PROJECT_ID: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string;
  readonly VITE_FIREBASE_APP_ID: string;
  readonly VITE_FIREBASE_MEASUREMENT_ID?: string;
}

// Discriminated Union Types for Actions
/**
 * Base action interface for Redux-like state management.
 */
export interface BaseAction {
  readonly type: string;
  readonly timestamp?: Date;
}

/**
 * Discriminated union for user-related actions.
 */
export type UserAction =
  | { readonly type: 'USER_LOGIN'; readonly payload: { user: User } }
  | { readonly type: 'USER_LOGOUT' }
  | { readonly type: 'USER_UPDATE_PROFILE'; readonly payload: { updates: Partial<User> } }
  | { readonly type: 'USER_UPDATE_PREFERENCES'; readonly payload: { preferences: UserPreferences } }
  | { readonly type: 'USER_SET_LOADING'; readonly payload: { isLoading: boolean } }
  | { readonly type: 'USER_SET_ERROR'; readonly payload: { error: string | null } };

/**
 * Discriminated union for service-related actions.
 */
export type ServiceAction =
  | { readonly type: 'SERVICES_FETCH_REQUEST' }
  | { readonly type: 'SERVICES_FETCH_SUCCESS'; readonly payload: { services: Service[] } }
  | { readonly type: 'SERVICES_FETCH_ERROR'; readonly payload: { error: string } }
  | { readonly type: 'SERVICE_CREATE'; readonly payload: { service: Service } }
  | { readonly type: 'SERVICE_UPDATE'; readonly payload: { id: string; updates: Partial<Service> } }
  | { readonly type: 'SERVICE_DELETE'; readonly payload: { id: string } };

/**
 * Discriminated union for cart-related actions.
 */
export type CartAction =
  | { readonly type: 'CART_ADD_ITEM'; readonly payload: { item: CartItem } }
  | { readonly type: 'CART_REMOVE_ITEM'; readonly payload: { serviceId: string } }
  | { readonly type: 'CART_UPDATE_QUANTITY'; readonly payload: { serviceId: string; quantity: number } }
  | { readonly type: 'CART_CLEAR' }
  | { readonly type: 'CART_APPLY_COUPON'; readonly payload: { couponCode: string } }
  | { readonly type: 'CART_REMOVE_COUPON'; readonly payload: { couponCode: string } };

/**
 * Discriminated union for order-related actions.
 */
export type OrderAction =
  | { readonly type: 'ORDER_CREATE_REQUEST'; readonly payload: { order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> } }
  | { readonly type: 'ORDER_CREATE_SUCCESS'; readonly payload: { order: Order } }
  | { readonly type: 'ORDER_CREATE_ERROR'; readonly payload: { error: string } }
  | { readonly type: 'ORDER_UPDATE_STATUS'; readonly payload: { id: string; status: OrderStatus } }
  | { readonly type: 'ORDER_FETCH_SUCCESS'; readonly payload: { orders: Order[] } }
  | { readonly type: 'ORDER_FETCH_ERROR'; readonly payload: { error: string } };

/**
 * Union of all possible actions.
 */
export type AppAction = UserAction | ServiceAction | CartAction | OrderAction;

// Firebase Operation Types
/**
 * Generic Firebase response wrapper.
 */
export interface FirebaseResponse<T = unknown> {
  readonly success: boolean;
  readonly data?: T;
  readonly error?: {
    readonly code: string;
    readonly message: string;
    readonly details?: Record<string, unknown>;
  };
  readonly metadata?: {
    readonly requestId: string;
    readonly timestamp: Date;
    readonly fromCache: boolean;
    readonly hasPendingWrites: boolean;
  };
}

/**
 * Firebase query options.
 */
export interface FirebaseQueryOptions {
  readonly limit?: number;
  readonly orderBy?: {
    readonly field: string;
    readonly direction: 'asc' | 'desc';
  };
  readonly where?: ReadonlyArray<{
    readonly field: string;
    readonly operator: '==' | '!=' | '<' | '<=' | '>' | '>=' | 'array-contains' | 'in' | 'array-contains-any' | 'not-in';
    readonly value: unknown;
  }>;
  readonly startAfter?: unknown;
  readonly endBefore?: unknown;
}

/**
 * Firebase batch operation result.
 */
export interface FirebaseBatchResult {
  readonly success: boolean;
  readonly processedCount: number;
  readonly errors?: ReadonlyArray<{
    readonly index: number;
    readonly error: string;
  }>;
}

// Type Guards
/**
 * Type guard for checking if an object is a valid User.
 */
export function isUser(obj: unknown): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'uid' in obj &&
    'email' in obj &&
    'displayName' in obj &&
    'role' in obj &&
    typeof (obj as User).id === 'string' &&
    typeof (obj as User).uid === 'string' &&
    typeof (obj as User).email === 'string' &&
    typeof (obj as User).displayName === 'string' &&
    ['user', 'admin', 'moderator'].includes((obj as User).role)
  );
}

/**
 * Type guard for checking if an object is a valid Service.
 */
export function isService(obj: unknown): obj is Service {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'name' in obj &&
    'description' in obj &&
    'price' in obj &&
    'category' in obj &&
    typeof (obj as Service).id === 'string' &&
    typeof (obj as Service).name === 'string' &&
    typeof (obj as Service).description === 'string' &&
    typeof (obj as Service).price === 'object' &&
    typeof (obj as Service).category === 'string'
  );
}

/**
 * Type guard for checking if an object is a valid Order.
 */
export function isOrder(obj: unknown): obj is Order {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'orderNumber' in obj &&
    'userId' in obj &&
    'status' in obj &&
    'items' in obj &&
    typeof (obj as Order).id === 'string' &&
    typeof (obj as Order).orderNumber === 'string' &&
    typeof (obj as Order).userId === 'string' &&
    typeof (obj as Order).status === 'string' &&
    Array.isArray((obj as Order).items)
  );
}

/**
 * Type guard for checking if an object is a valid ApiResponse.
 */
export function isApiResponse<T>(obj: unknown): obj is ApiResponse<T> {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'success' in obj &&
    typeof (obj as ApiResponse<T>).success === 'boolean'
  );
}

/**
 * Type guard for checking if an error is an ApiError.
 */
export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    'message' in error &&
    typeof (error as ApiError).code === 'string' &&
    typeof (error as ApiError).message === 'string'
  );
}

// Generic Context Provider Types
/**
 * Generic context provider props.
 */
export interface ContextProviderProps<T = Record<string, unknown>> {
  readonly children: React.ReactNode;
  readonly initialValue?: T;
  readonly config?: {
    readonly persistToStorage?: boolean;
    readonly storageKey?: string;
    readonly enableLogging?: boolean;
  };
}

/**
 * Generic context value with loading and error states.
 */
export interface ContextValue<T> {
  readonly data: T;
  readonly isLoading: boolean;
  readonly error: string | null;
  readonly actions: {
    readonly update: (data: Partial<T>) => Promise<void>;
    readonly reset: () => void;
    readonly refresh: () => Promise<void>;
  };
}

/**
 * Generic hook return type for context consumers.
 */
export interface UseContextReturn<T> extends ContextValue<T> {
  readonly isInitialized: boolean;
}

// Advanced Utility Types
/**
 * Extract required properties from a type.
 */
export type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
}[keyof T];

/**
 * Extract optional properties from a type.
 */
export type OptionalKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? K : never;
}[keyof T];

/**
 * Make specific properties optional.
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make specific properties required.
 */
export type RequiredBy<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Deep partial type for nested objects.
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends (infer U)[] 
    ? DeepPartial<U>[]
    : T[P] extends readonly (infer U)[]
    ? readonly DeepPartial<U>[]
    : T[P] extends object
    ? DeepPartial<T[P]>
    : T[P];
};

/**
 * Union to intersection converter.
 */
export type UnionToIntersection<U> = (
  U extends unknown ? (k: U) => void : never
) extends (k: infer I) => void
  ? I
  : never;

/**
 * Branded type for type-safe IDs.
 */
export type Brand<T, U> = T & { readonly __brand: U };

/**
 * Type-safe entity IDs.
 */
export type UserId = Brand<string, 'UserId'>;
export type ServiceId = Brand<string, 'ServiceId'>;
export type OrderId = Brand<string, 'OrderId'>;
export type CartItemId = Brand<string, 'CartItemId'>;

/**
 * Utility to create branded IDs.
 */
export function createUserId(id: string): UserId {
  return id as UserId;
}

export function createServiceId(id: string): ServiceId {
  return id as ServiceId;
}

export function createOrderId(id: string): OrderId {
  return id as OrderId;
}

export function createCartItemId(id: string): CartItemId {
  return id as CartItemId;
}

// Runtime Type Validation
/**
 * Runtime validator interface.
 */
export interface Validator<T> {
  readonly validate: (value: unknown) => value is T;
  readonly parse: (value: unknown) => T | null;
  readonly safeParse: (value: unknown) => { success: true; data: T } | { success: false; error: string };
}

/**
 * Create a runtime validator for an object type.
 */
export function createValidator<T>(
  schema: Record<keyof T, (value: unknown) => boolean>
): Validator<T> {
  return {
    validate: (value: unknown): value is T => {
      if (typeof value !== 'object' || value === null) return false;
      
      for (const [key, validator] of Object.entries(schema)) {
        if (!(key in value) || !validator((value as Record<string, unknown>)[key])) {
          return false;
        }
      }
      return true;
    },
    
    parse: (value: unknown): T | null => {
      if (typeof value !== 'object' || value === null) return null;
      
      const result = {} as T;
      for (const [key, validator] of Object.entries(schema)) {
        if (!(key in value) || !validator((value as Record<string, unknown>)[key])) {
          return null;
        }
        (result as Record<string, unknown>)[key] = (value as Record<string, unknown>)[key];
      }
      return result;
    },
    
    safeParse: (value: unknown) => {
      try {
        const parsed = createValidator(schema).parse(value);
        if (parsed === null) {
          return { success: false as const, error: 'Validation failed' };
        }
        return { success: true as const, data: parsed };
      } catch (error) {
        return { success: false as const, error: error instanceof Error ? error.message : 'Unknown error' };
      }
    }
  };
}
