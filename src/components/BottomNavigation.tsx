import { Link, useLocation } from "react-router-dom";
import { Home, Briefcase, Users, Phone, User, ShoppingCart, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useMemo } from "react";

const BottomNavigation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const location = useLocation();

  // Enhanced navigation items optimized for mobile with better theming
  const navItems = useMemo(() => [
    { 
      path: "/", 
      label: "Home", 
      icon: Home,
      activeColor: "text-primary",
      bgColor: "bg-primary/10",
      badgeColor: "bg-primary"
    },
    { 
      path: "/services", 
      label: "Services", 
      icon: Briefcase,
      activeColor: "text-accent-purple",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
      badgeColor: "bg-purple-500"
    },
    { 
      path: "/about", 
      label: "About", 
      icon: Users,
      activeColor: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/20",
      badgeColor: "bg-emerald-500"
    },
    { 
      path: "/contact", 
      label: "Contact", 
      icon: Phone,
      activeColor: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
      badgeColor: "bg-orange-500"
    },
    { 
      path: "/profile", 
      label: "Profile", 
      icon: User,
      activeColor: "text-pink-600 dark:text-pink-400",
      bgColor: "bg-pink-100 dark:bg-pink-900/20",
      badgeColor: "bg-pink-500"
    }
  ], []);

  // Check if current path is active
  const isActive = useCallback((path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  }, [location.pathname]);

  // Update active index when location changes
  useEffect(() => {
    const currentIndex = navItems.findIndex(item => isActive(item.path));
    if (currentIndex !== -1) {
      setActiveIndex(currentIndex);
    }
  }, [location.pathname, navItems, isActive]);

  // Enhanced scroll handler with debouncing
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    
    // Show/hide based on scroll direction with improved logic
    if (currentScrollY < lastScrollY || currentScrollY < 50) {
      setIsVisible(true);
    } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
      setIsVisible(false);
    }
    
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const debouncedScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, 10);
    };

    window.addEventListener('scroll', debouncedScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', debouncedScroll);
      clearTimeout(timeoutId);
    };
  }, [handleScroll]);

  // Handle tab press with haptic feedback simulation
  const handleTabPress = (path: string, index: number) => {
    // Simple haptic feedback simulation for supported devices
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
    setActiveIndex(index);
  };

  return (
    <>
      {/* Mobile Bottom Navigation - Always sticky */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative"
        >
          {/* Enhanced background with better blur and shadow */}
          <div className="absolute inset-0 bg-background/95 backdrop-blur-xl border-t border-border/30 shadow-lg"></div>
          
          {/* Navigation content */}
          <div className="relative px-1 py-2 pb-safe-bottom">
            <div className="flex items-center justify-around max-w-md mx-auto">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const active = isActive(item.path);
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="relative flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1"
                    onClick={() => handleTabPress(item.path, navItems.indexOf(item))}
                  >
                    {/* Active background indicator */}
                    {active && (
                      <motion.div
                        layoutId="activeTab"
                        className={`absolute inset-0 rounded-xl ${item.bgColor} opacity-80`}
                        initial={false}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    
                    {/* Icon and label container */}
                    <div className="relative z-10 flex flex-col items-center justify-center space-y-1">
                      {/* Icon with animation */}
                      <motion.div
                        animate={{ 
                          scale: active ? 1.1 : 1,
                          y: active ? -2 : 0
                        }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        className={`p-1.5 rounded-lg transition-colors duration-200 ${
                          active 
                            ? `${item.activeColor} bg-white/80 shadow-sm` 
                            : "text-muted-foreground"
                        }`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </motion.div>
                      
                      {/* Label */}
                      <span className={`text-xs font-medium transition-colors duration-200 ${
                        active ? item.activeColor : "text-muted-foreground"
                      }`}>
                        {item.label}
                      </span>
                    </div>
                    
                    {/* Active dot indicator */}
                    {active && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`absolute -top-1 w-1 h-1 rounded-full ${item.activeColor.replace('text-', 'bg-')}`}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
          
          {/* Safe area padding for devices with home indicators */}
          <div className="h-safe-bottom"></div>
        </motion.div>
      </div>
    </>
  );
};

export default BottomNavigation;
