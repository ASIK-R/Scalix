import React, { Suspense, ComponentType, ReactElement } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LazyComponentWrapperProps {
  children: ReactElement;
  fallback?: ReactElement;
  className?: string;
  loadingText?: string;
  minLoadingTime?: number;
}

interface LazyLoadOptions {
  fallback?: ReactElement;
  className?: string;
  loadingText?: string;
  minLoadingTime?: number;
}

// Enhanced loading component with animations
const DefaultLoadingFallback: React.FC<{
  loadingText?: string;
  className?: string;
}> = ({ loadingText = "Loading...", className }) => (
  <div className={cn(
    "flex items-center justify-center min-h-[200px] w-full",
    className
  )}>
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center space-y-4"
    >
      <div className="relative">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm text-muted-foreground animate-pulse"
      >
        {loadingText}
      </motion.p>
    </motion.div>
  </div>
);

// Wrapper component for lazy-loaded components
export const LazyComponentWrapper: React.FC<LazyComponentWrapperProps> = ({
  children,
  fallback,
  className,
  loadingText,
  minLoadingTime = 0
}) => {
  const [showContent, setShowContent] = React.useState(false);

  React.useEffect(() => {
    if (minLoadingTime > 0) {
      const timer = setTimeout(() => setShowContent(true), minLoadingTime);
      return () => clearTimeout(timer);
    } else {
      setShowContent(true);
    }
  }, [minLoadingTime]);

  const LoadingComponent = fallback || (
    <DefaultLoadingFallback 
      loadingText={loadingText} 
      className={className}
    />
  );

  if (!showContent && minLoadingTime > 0) {
    return LoadingComponent;
  }

  return (
    <Suspense fallback={LoadingComponent}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </Suspense>
  );
};

// Higher-order component for creating lazy-loaded components
export function withLazyLoading<P extends object>(
  WrappedComponent: ComponentType<P>,
  options: LazyLoadOptions = {}
) {
  const LazyComponent = React.forwardRef<any, P>((props, ref) => {
    return (
      <LazyComponentWrapper {...options}>
        <WrappedComponent {...props} ref={ref} />
      </LazyComponentWrapper>
    );
  });

  LazyComponent.displayName = `withLazyLoading(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return LazyComponent;
}

// Utility function to create lazy components with custom loading
export function createLazyComponent<P extends object>(
  importFn: () => Promise<{ default: ComponentType<P> }>,
  options: LazyLoadOptions = {}
) {
  const LazyComponent = React.lazy(importFn);
  
  return React.forwardRef<any, P>((props, ref) => (
    <LazyComponentWrapper {...options}>
      <LazyComponent {...props} ref={ref} />
    </LazyComponentWrapper>
  ));
}

// Preloader utility for critical components
export class ComponentPreloader {
  private static cache = new Map<string, Promise<any>>();

  static preload(key: string, importFn: () => Promise<any>) {
    if (!this.cache.has(key)) {
      this.cache.set(key, importFn());
    }
    return this.cache.get(key);
  }

  static preloadMultiple(components: Record<string, () => Promise<any>>) {
    Object.entries(components).forEach(([key, importFn]) => {
      this.preload(key, importFn);
    });
  }
}

export default LazyComponentWrapper;
