import React, { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Briefcase,
  Users,
  Phone,
  User,
  X,
  Menu,
  ChevronRight,
  Sparkles,
  Settings,
  LogOut,
  Bell,
  ShoppingCart,
  Search,
  Star,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ResponsiveSidebarProps {
  className?: string;
  children?: React.ReactNode;
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

// Navigation items configuration
const navigationItems = [
  {
    path: "/",
    label: "Home",
    icon: Home,
    description: "Back to homepage",
    badge: null,
  },
  {
    path: "/services",
    label: "Services",
    icon: Briefcase,
    description: "Our digital services",
    badge: "New",
  },
  {
    path: "/about",
    label: "About",
    icon: Users,
    description: "Learn about us",
    badge: null,
  },
  {
    path: "/contact",
    label: "Contact",
    icon: Phone,
    description: "Get in touch",
    badge: null,
  },
  {
    path: "/profile",
    label: "Profile",
    icon: User,
    description: "Your account",
    badge: null,
  },
];

// Quick action items
const quickActions = [
  {
    icon: ShoppingCart,
    label: "Cart",
    action: () => console.log("Open cart"),
    badge: "2",
  },
  {
    icon: Heart,
    label: "Favorites",
    action: () => console.log("Open favorites"),
    badge: null,
  },
  {
    icon: Bell,
    label: "Notifications",
    action: () => console.log("Open notifications"),
    badge: "3",
  },
  {
    icon: Search,
    label: "Search",
    action: () => console.log("Open search"),
    badge: null,
  },
];

// Sidebar Overlay Component
const SidebarOverlay: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}
    </AnimatePresence>
  );
};

// Enhanced Sidebar Component
const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onToggle }) => {
  const location = useLocation();
  const [isAuthenticated] = useState(false); // Mock auth state

  // Check if current path is active
  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  // Handle link click with haptic feedback
  const handleLinkClick = useCallback((path: string) => {
    // Simple haptic feedback for supported devices
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
    onClose();
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ 
            type: "spring", 
            damping: 30, 
            stiffness: 300,
            duration: 0.3
          }}
          className="fixed left-0 top-0 z-50 h-full w-80 bg-background/95 backdrop-blur-xl border-r border-border shadow-2xl md:hidden overflow-y-auto"
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-6 border-b border-border bg-gradient-to-r from-primary/5 to-transparent">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-xl">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-foreground">Scalix</h2>
                <p className="text-xs text-muted-foreground">Creative Solutions</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0 hover:bg-primary/10 rounded-lg touch-target"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close sidebar</span>
            </Button>
          </div>

          {/* User Profile Section (if authenticated) */}
          {isAuthenticated && (
            <div className="p-4 border-b border-border">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/avatars/01.png" alt="User" />
                  <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                    JD
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-foreground truncate">
                    John Doe
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    john@example.com
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="p-4 space-y-2">
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Navigation
              </h3>
              <div className="space-y-1">
                {navigationItems.map((item, index) => {
                  const IconComponent = item.icon;
                  const active = isActive(item.path);

                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => handleLinkClick(item.path)}
                        className={cn(
                          "group flex items-center space-x-3 px-3 py-3 rounded-xl font-medium transition-all duration-200 touch-target",
                          active
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50 active:bg-muted"
                        )}
                      >
                        <div className={cn(
                          "flex items-center justify-center w-8 h-8 rounded-lg transition-colors duration-200",
                          active 
                            ? "bg-primary-foreground/20" 
                            : "group-hover:bg-primary/10"
                        )}>
                          <IconComponent 
                            className={cn(
                              "h-4 w-4 transition-transform duration-200 group-hover:scale-110",
                              active ? "text-primary-foreground" : "text-current"
                            )} 
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold truncate">
                              {item.label}
                            </span>
                            {item.badge && (
                              <Badge 
                                variant={active ? "secondary" : "destructive"} 
                                className="text-xs px-1.5 py-0.5 ml-2"
                              >
                                {item.badge}
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs opacity-80 truncate">
                            {item.description}
                          </p>
                        </div>
                        <ChevronRight 
                          className={cn(
                            "h-3 w-3 transition-transform duration-200",
                            active ? "text-primary-foreground/60" : "text-muted-foreground group-hover:translate-x-0.5"
                          )} 
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <Separator className="my-4" />

            {/* Quick Actions */}
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action, index) => {
                  const IconComponent = action.icon;

                  return (
                    <motion.button
                      key={action.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (index + 5) * 0.05 }}
                      onClick={action.action}
                      className="relative flex flex-col items-center justify-center p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-200 group touch-target active:scale-95"
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-background group-hover:bg-primary/10 transition-colors duration-200">
                        <IconComponent className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors duration-200" />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground mt-1 transition-colors duration-200">
                        {action.label}
                      </span>
                      {action.badge && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 hover:bg-red-500">
                          {action.badge}
                        </Badge>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <Separator className="my-4" />

            {/* Settings & Auth */}
            <div className="space-y-1">
              {isAuthenticated ? (
                <>
                  <Button
                    variant="ghost"
                    className="w-full justify-start px-3 py-3 h-auto text-left touch-target"
                    onClick={() => {
                      console.log("Open settings");
                      handleLinkClick("/settings");
                    }}
                  >
                    <Settings className="h-4 w-4 mr-3" />
                    <span className="text-sm font-medium">Settings</span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start px-3 py-3 h-auto text-left text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 touch-target"
                    onClick={() => {
                      console.log("Logout");
                      handleLinkClick("/logout");
                    }}
                  >
                    <LogOut className="h-4 w-4 mr-3" />
                    <span className="text-sm font-medium">Logout</span>
                  </Button>
                </>
              ) : (
                <div className="space-y-2">
                  <Link to="/login" onClick={() => handleLinkClick("/login")}>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start px-3 py-3 h-auto text-left touch-target"
                    >
                      <User className="h-4 w-4 mr-3" />
                      <span className="text-sm font-medium">Login</span>
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={() => handleLinkClick("/signup")}>
                    <Button className="w-full justify-start px-3 py-3 h-auto text-left bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 touch-target">
                      <Star className="h-4 w-4 mr-3" />
                      <span className="text-sm font-medium">Get Started</span>
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Footer Stats */}
          <div className="mt-auto p-4 border-t border-border bg-muted/20">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-2 rounded-lg bg-primary/5">
                <div className="text-sm font-bold text-primary">500+</div>
                <div className="text-xs text-muted-foreground">Happy Clients</div>
              </div>
              <div className="p-2 rounded-lg bg-green-50 dark:bg-green-950/20">
                <div className="text-sm font-bold text-green-600 dark:text-green-400">24hr</div>
                <div className="text-xs text-muted-foreground">Fast Delivery</div>
              </div>
            </div>
            <div className="mt-3 text-center">
              <p className="text-xs text-muted-foreground">
                © 2024 Scalix Creative. All rights reserved.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Mobile Sidebar Toggle Button
const SidebarToggle: React.FC<{ 
  onToggle: () => void; 
  isOpen: boolean;
  className?: string; 
}> = ({ onToggle, isOpen, className }) => {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onToggle}
      className={cn(
        "h-9 w-9 p-0 md:hidden touch-target",
        "hover:bg-primary/10 transition-all duration-200",
        className
      )}
      aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
    >
      <motion.div
        animate={{ rotate: isOpen ? 90 : 0 }}
        transition={{ duration: 0.2 }}
      >
        {isOpen ? (
          <X className="h-4 w-4" />
        ) : (
          <Menu className="h-4 w-4" />
        )}
      </motion.div>
    </Button>
  );
};

// Main Responsive Sidebar Component
export const ResponsiveSidebar: React.FC<ResponsiveSidebarProps> = ({ 
  className,
  children 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const handleToggle = useCallback(() => {
    setIsOpen(!isOpen);
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      // Close sidebar on desktop
      if (!mobile && isOpen) {
        setIsOpen(false);
      }
    };

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, isMobile]);

  return (
    <div className={cn("relative", className)}>
      {/* Toggle Button */}
      <SidebarToggle 
        onToggle={handleToggle} 
        isOpen={isOpen}
        className={className}
      />
      
      {/* Overlay */}
      <SidebarOverlay isOpen={isOpen} onClose={handleClose} />
      
      {/* Sidebar */}
      <Sidebar 
        isOpen={isOpen} 
        onClose={handleClose} 
        onToggle={handleToggle}
      />
      
      {/* Children content */}
      {children}
    </div>
  );
};

// Export individual components for flexibility
export { Sidebar, SidebarToggle, SidebarOverlay };

