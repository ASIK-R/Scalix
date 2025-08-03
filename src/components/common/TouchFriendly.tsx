import React, { useState, useRef, useEffect } from 'react';
import { motion, PanInfo, useMotionValue, useTransform, animate } from 'framer-motion';
import { cn } from '@/lib/utils';

// Touch-friendly button with enhanced feedback
interface TouchButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  haptic?: boolean;
}

export const TouchButton: React.FC<TouchButtonProps> = ({
  children,
  className,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  haptic = true,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    if (disabled) return;
    
    setIsPressed(true);
    
    // Haptic feedback for supported devices
    if (haptic && 'vibrate' in navigator) {
      navigator.vibrate(10);
    }
    
    onClick?.();
    
    // Reset pressed state after animation
    setTimeout(() => setIsPressed(false), 100);
  };

  const variantClasses = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover border border-border',
    ghost: 'hover:bg-accent hover:text-accent-foreground',
    outline: 'border border-border bg-background hover:bg-accent hover:text-accent-foreground',
  };

  const sizeClasses = {
    sm: 'min-h-[40px] min-w-[40px] px-3 py-2 text-sm',
    md: 'min-h-[44px] min-w-[44px] px-4 py-2.5 text-base',
    lg: 'min-h-[48px] min-w-[48px] px-6 py-3 text-lg',
  };

  return (
    <motion.button
      className={cn(
        'flex items-center justify-center rounded-lg font-medium transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      onClick={handlePress}
      disabled={disabled}
      whileTap={{ scale: 0.95 }}
      animate={{
        scale: isPressed ? 0.95 : 1,
        boxShadow: isPressed 
          ? '0 2px 8px rgba(0,0,0,0.15)' 
          : '0 4px 12px rgba(0,0,0,0.1)',
      }}
      transition={{ duration: 0.1 }}
    >
      {children}
    </motion.button>
  );
};

// Swipeable card component
interface SwipeableCardProps {
  children: React.ReactNode;
  className?: string;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  swipeThreshold?: number;
  leftAction?: {
    icon: React.ReactNode;
    label: string;
    color: string;
  };
  rightAction?: {
    icon: React.ReactNode;
    label: string;
    color: string;
  };
}

export const SwipeableCard: React.FC<SwipeableCardProps> = ({
  children,
  className,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  swipeThreshold = 100,
  leftAction,
  rightAction,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 0.8, 1, 0.8, 0.5]);
  const rotateZ = useTransform(x, [-200, 0, 200], [-10, 0, 10]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    const { offset, velocity } = info;
    
    // Determine swipe direction and trigger appropriate action
    if (Math.abs(offset.x) > Math.abs(offset.y)) {
      // Horizontal swipe
      if (offset.x > swipeThreshold || velocity.x > 500) {
        onSwipeRight?.();
        animate(x, 300, { duration: 0.2 });
      } else if (offset.x < -swipeThreshold || velocity.x < -500) {
        onSwipeLeft?.();
        animate(x, -300, { duration: 0.2 });
      } else {
        // Snap back
        animate(x, 0, { type: 'spring', stiffness: 500, damping: 30 });
      }
    } else {
      // Vertical swipe
      if (offset.y > swipeThreshold || velocity.y > 500) {
        onSwipeDown?.();
        animate(y, 300, { duration: 0.2 });
      } else if (offset.y < -swipeThreshold || velocity.y < -500) {
        onSwipeUp?.();
        animate(y, -300, { duration: 0.2 });
      } else {
        // Snap back
        animate(y, 0, { type: 'spring', stiffness: 500, damping: 30 });
      }
    }
  };

  return (
    <div className="relative">
      {/* Left action background */}
      {leftAction && (
        <motion.div
          className={cn(
            'absolute inset-y-0 left-0 flex items-center justify-start pl-6 rounded-l-lg',
            leftAction.color
          )}
          style={{
            width: useTransform(x, [0, 150], ['0%', '100%']),
            opacity: useTransform(x, [0, 50, 150], [0, 0.5, 1]),
          }}
        >
          <div className="flex flex-col items-center space-y-1 text-white">
            {leftAction.icon}
            <span className="text-xs font-medium">{leftAction.label}</span>
          </div>
        </motion.div>
      )}

      {/* Right action background */}
      {rightAction && (
        <motion.div
          className={cn(
            'absolute inset-y-0 right-0 flex items-center justify-end pr-6 rounded-r-lg',
            rightAction.color
          )}
          style={{
            width: useTransform(x, [-150, 0], ['100%', '0%']),
            opacity: useTransform(x, [-150, -50, 0], [1, 0.5, 0]),
          }}
        >
          <div className="flex flex-col items-center space-y-1 text-white">
            {rightAction.icon}
            <span className="text-xs font-medium">{rightAction.label}</span>
          </div>
        </motion.div>
      )}

      {/* Main card */}
      <motion.div
        ref={cardRef}
        className={cn('bg-card rounded-lg shadow-sm touch-manipulation', className)}
        style={{ x, y, opacity, rotateZ }}
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        whileDrag={{ scale: 1.02 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// Horizontal scroll container with touch support
interface HorizontalScrollProps {
  children: React.ReactNode;
  className?: string;
  showScrollbar?: boolean;
  snapToItems?: boolean;
}

export const HorizontalScroll: React.FC<HorizontalScrollProps> = ({
  children,
  className,
  showScrollbar = false,
  snapToItems = true,
}) => {
  return (
    <div
      className={cn(
        'flex overflow-x-auto overflow-y-hidden',
        snapToItems && 'snap-x snap-mandatory',
        !showScrollbar && 'scrollbar-hide',
        'scroll-smooth touch-pan-x',
        className
      )}
      style={{
        WebkitOverflowScrolling: 'touch',
        scrollBehavior: 'smooth',
      }}
    >
      {children}
    </div>
  );
};

// Touch-friendly tab component
interface TouchTabsProps {
  tabs: Array<{
    id: string;
    label: string;
    icon?: React.ReactNode;
    badge?: string | number;
  }>;
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
  variant?: 'pills' | 'underline' | 'buttons';
}

export const TouchTabs: React.FC<TouchTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className,
  variant = 'pills',
}) => {
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant === 'underline' && tabsRef.current) {
      const activeElement = tabsRef.current.querySelector(`[data-tab-id="${activeTab}"]`) as HTMLElement;
      if (activeElement) {
        const { offsetLeft, offsetWidth } = activeElement;
        setIndicatorStyle({
          left: offsetLeft,
          width: offsetWidth,
        });
      }
    }
  }, [activeTab, variant]);

  const baseTabClass = cn(
    'flex items-center justify-center space-x-2 px-4 py-3 min-h-[44px]',
    'font-medium text-sm transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50',
    'touch-manipulation'
  );

  const getTabClass = (tabId: string) => {
    const isActive = activeTab === tabId;
    
    switch (variant) {
      case 'pills':
        return cn(
          baseTabClass,
          'rounded-full',
          isActive
            ? 'bg-primary text-primary-foreground shadow-md'
            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
        );
      case 'underline':
        return cn(
          baseTabClass,
          'relative border-b-2 border-transparent',
          isActive
            ? 'text-primary'
            : 'text-muted-foreground hover:text-foreground'
        );
      case 'buttons':
        return cn(
          baseTabClass,
          'rounded-lg border',
          isActive
            ? 'bg-primary text-primary-foreground border-primary'
            : 'bg-background text-muted-foreground border-border hover:bg-muted'
        );
      default:
        return baseTabClass;
    }
  };

  return (
    <div className={cn('relative', className)}>
      <div 
        ref={tabsRef}
        className={cn(
          'flex',
          variant === 'pills' && 'space-x-1 p-1 bg-muted rounded-full',
          variant === 'underline' && 'space-x-0 border-b border-border',
          variant === 'buttons' && 'space-x-2'
        )}
      >
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            data-tab-id={tab.id}
            className={getTabClass(tab.id)}
            onClick={() => onTabChange(tab.id)}
            whileTap={{ scale: 0.95 }}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge && (
              <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary/20 text-primary rounded-full">
                {tab.badge}
              </span>
            )}
          </motion.button>
        ))}
        
        {/* Underline indicator */}
        {variant === 'underline' && (
          <motion.div
            className="absolute bottom-0 h-0.5 bg-primary rounded-full"
            style={indicatorStyle}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        )}
      </div>
    </div>
  );
};

// Pull-to-refresh component
interface PullToRefreshProps {
  children: React.ReactNode;
  onRefresh: () => Promise<void>;
  threshold?: number;
  className?: string;
}

export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  children,
  onRefresh,
  threshold = 80,
  className,
}) => {
  const [isPulling, setIsPulling] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePanStart = () => {
    if (containerRef.current?.scrollTop === 0) {
      setIsPulling(true);
    }
  };

  const handlePanMove = (event: any, info: PanInfo) => {
    if (!isPulling) return;
    
    const distance = Math.max(0, info.offset.y);
    setPullDistance(Math.min(distance, threshold * 1.5));
  };

  const handlePanEnd = async (event: any, info: PanInfo) => {
    if (!isPulling) return;
    
    setIsPulling(false);
    
    if (info.offset.y > threshold && !isRefreshing) {
      setIsRefreshing(true);
      try {
        await onRefresh();
      } finally {
        setIsRefreshing(false);
      }
    }
    
    setPullDistance(0);
  };

  const pullProgress = Math.min(pullDistance / threshold, 1);

  return (
    <motion.div
      ref={containerRef}
      className={cn('relative overflow-auto', className)}
      onPanStart={handlePanStart}
      onPan={handlePanMove}
      onPanEnd={handlePanEnd}
    >
      {/* Pull indicator */}
      <motion.div
        className="absolute top-0 left-0 right-0 flex items-center justify-center bg-background/90 backdrop-blur-sm border-b border-border"
        style={{
          height: pullDistance,
          zIndex: 10,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isPulling ? 1 : 0 }}
      >
        <div className="flex flex-col items-center space-y-2 text-muted-foreground">
          <motion.div
            className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full"
            animate={{ rotate: isRefreshing ? 360 : pullProgress * 360 }}
            transition={{
              duration: isRefreshing ? 1 : 0,
              repeat: isRefreshing ? Infinity : 0,
              ease: 'linear',
            }}
          />
          <span className="text-sm font-medium">
            {isRefreshing ? 'Refreshing...' : pullProgress >= 1 ? 'Release to refresh' : 'Pull to refresh'}
          </span>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{
          transform: `translateY(${pullDistance}px)`,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default {
  TouchButton,
  SwipeableCard,
  HorizontalScroll,
  TouchTabs,
  PullToRefresh,
};
