import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuGroup } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Switch } from "@/components/ui/switch";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Menu, 
  X, 
  Sparkles, 
  Home, 
  Briefcase, 
  Users, 
  Phone, 
  Search,
  ShoppingCart,
  Bell,
  User,
  Settings,
  LogOut,
  Heart,
  Star,
  ChevronDown,
  Zap,
  Crown,
  Gift,
  ArrowRight,
  Globe,
  DollarSign,
  Moon,
  Sun,
  Monitor,
  MessageCircle,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Download,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Clock,
  TrendingUp,
  Award,
  Target,
  Eye,
  FileText,
  Bookmark,
  Share2,
  ExternalLink,
  RefreshCw,
  Wifi,
  WifiOff,
  Battery,
  Signal,
  Headphones,
  PlayCircle,
  PauseCircle,
  SkipForward,
  SkipBack,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  Check,
  AlertCircle,
  Info,
  HelpCircle,
  Shield,
  Lock,
  Unlock,
  Camera,
  Video,
  Printer,
  FileImage,
  FileCode,
  FolderOpen,
  Database,
  Cloud,
  Server,
  Terminal,
  Code,
  Palette,
  Brush,
  PenTool,
  MousePointer,
  Move,
  RotateCcw,
  Maximize,
  Minimize,
  Copy,
  Scissors,
  Clipboard,
  Archive,
  Trash2,
  Filter,
  SortAsc,
  SortDesc,
  Grid,
  List,
  MoreHorizontal,
  MoreVertical
} from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import CartButton from "@/components/cart/CartButton";
import { useAuth } from "@/contexts/AuthContext";

interface HeaderProps {
  className?: string;
}

const Header = ({ className }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [notifications] = useState(3); // Mock notification count
  const [cartItems] = useState(2); // Mock cart items
  
  // Real authentication state
  const { currentUser, userProfile, logout } = useAuth();
  const isAuthenticated = !!currentUser;
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);

  const isActive = (path: string) => {
    if (location.pathname !== '/') return location.pathname === path;
    
    // For home page, use scroll spy
    const item = navItems.find(item => item.path === path);
    if (item?.scrollTarget) {
      return activeSection === item.scrollTarget;
    }
    return location.pathname === path && activeSection === '';
  };

  // Enhanced navigation items with icons, badges, and descriptions
  const navItems = [
    { 
      path: "/", 
      label: "Home", 
      icon: Home, 
      scrollTarget: null,
      description: "Welcome to Scalix",
      badge: null
    },
    { 
      path: "/services", 
      label: "Services", 
      icon: Briefcase, 
      scrollTarget: null,
      description: "Our offerings",
      badge: "New"
    },
    { 
      path: "/about", 
      label: "About", 
      icon: Users, 
      scrollTarget: null,
      description: "Our story",
      badge: null
    },
    { 
      path: "/contact", 
      label: "Contact", 
      icon: Phone, 
      scrollTarget: null,
      description: "Get in touch",
      badge: null
    },
    { 
      path: "/profile", 
      label: "Profile", 
      icon: User, 
      scrollTarget: null,
      description: "Your account",
      badge: null
    },
  ];

  // Quick actions for search
  const quickActions = [
    { label: "Web Development", path: "/services", category: "service" },
    { label: "Logo Design", path: "/services", category: "service" },
    { label: "Assignment Help", path: "/services", category: "service" },
    { label: "About Us", path: "/about", category: "page" },
    { label: "Contact", path: "/contact", category: "page" },
  ];

  // Smooth scroll function for anchor links
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  // Handle navigation click
  const handleNavClick = (item: typeof navItems[0], e: React.MouseEvent) => {
    console.log('Navigation clicked:', item.label, 'Path:', item.path, 'Current location:', location.pathname);
    
    // Always close the mobile menu
    setIsMenuOpen(false);
    
    // Only handle scroll behavior if we have a scrollTarget AND we're on home page
    if (item.scrollTarget && location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(item.scrollTarget);
      if (element) {
        console.log('Scrolling to section:', item.scrollTarget);
        scrollToSection(item.scrollTarget);
        return; // Exit early after scrolling
      }
    }
    
    // For all other cases, let React Router handle navigation normally
    // Don't preventDefault - let the Link component work naturally
  };

  // Enhanced scroll tracking with progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      setIsScrolled(scrollTop > 20);
      setScrollProgress(Math.min(scrollPercent, 100));
      
      // Scroll spy logic
      if (location.pathname === '/') {
        const sections = ['services-section', 'about-section', 'testimonials-section'];
        const scrollPosition = scrollTop + 100;
        
        let currentSection = '';
        
        for (const sectionId of sections) {
          const element = document.getElementById(sectionId);
          if (element) {
            const elementTop = element.offsetTop;
            const elementBottom = elementTop + element.offsetHeight;
            
            if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
              currentSection = sectionId;
              break;
            }
          }
        }
        
        setActiveSection(currentSection);
      }
    };
    
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      const header = document.querySelector('header');
      if (header && !header.contains(target) && (isMenuOpen || showSearch)) {
        setIsMenuOpen(false);
        setShowSearch(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      // Quick search with Ctrl/Cmd + K
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        setShowSearch(true);
        setTimeout(() => searchRef.current?.focus(), 100);
      }
      // Escape to close search
      if (event.key === 'Escape') {
        setShowSearch(false);
        setIsMenuOpen(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [location.pathname, isMenuOpen, showSearch]);

  // Handle search
  const handleSearch = (query: string) => {
    if (query.trim()) {
      navigate(`/services?search=${encodeURIComponent(query)}`);
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  // Filter quick actions based on search
  const filteredActions = quickActions.filter(action =>
    action.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "sticky top-0 z-50 transition-all duration-500",
        isScrolled 
          ? 'bg-background/95 backdrop-blur-xl shadow-lg border-b border-border/50' 
          : 'bg-background/80 backdrop-blur-sm border-b border-transparent',
        className
      )}
    >
      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-border/20">
        <motion.div 
          className="h-full bg-gradient-to-r from-primary to-primary/60"
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
        />
      </div>
      
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Enhanced Logo with advanced animations and effects */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <Link 
              to="/" 
              className="flex items-center space-x-3 text-xl md:text-2xl font-bold group relative z-10"
            >
              {/* Advanced Logo Icon with Multiple Effects */}
              <div className="relative flex items-center justify-center">
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 rounded-full blur-lg scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                
                {/* Rotating Border Ring */}
                <motion.div
                  className="absolute inset-0 w-10 h-10 md:w-12 md:h-12 border-2 border-gradient-conic from-primary via-primary/50 to-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  style={{
                    background: `conic-gradient(from 0deg, hsl(var(--primary)), hsl(var(--primary) / 0.5), transparent, hsl(var(--primary)))`
                  }}
                />
                
                {/* Main Icon Container */}
                <div className="relative w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-primary via-primary/90 to-primary/70 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 flex items-center justify-center">
                  {/* Animated Sparkles Icon */}
                  <motion.div
                    animate={{
                      rotate: [0, 15, -15, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Sparkles className="h-4 w-4 md:h-5 md:w-5 text-white drop-shadow-sm" />
                  </motion.div>
                  
                  {/* Floating Particles */}
                  <motion.div
                    className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{
                      y: [-4, -8, -4],
                      x: [0, 2, 0],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: 0.2
                    }}
                  />
                  <motion.div
                    className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{
                      y: [4, 8, 4],
                      x: [0, -2, 0],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: 0.7
                    }}
                  />
                  <motion.div
                    className="absolute top-0 left-0 w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{
                      y: [-2, -6, -2],
                      x: [-2, -4, -2],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: 1
                    }}
                  />
                </div>
                
                {/* Pulsing Ring Effect */}
                <motion.div
                  className="absolute inset-0 w-10 h-10 md:w-12 md:h-12 border border-primary/30 rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0, 0.3]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>

              {/* Enhanced Text Logo */}
              <div className="flex flex-col">
                <motion.span 
                  className="hidden sm:block font-extrabold tracking-tight leading-none"
                  style={{
                    background: `linear-gradient(135deg, 
                      hsl(var(--primary)) 0%, 
                      hsl(var(--primary) / 0.8) 25%,
                      hsl(var(--primary) / 0.9) 50%,
                      hsl(var(--primary)) 75%,
                      hsl(var(--primary) / 0.7) 100%
                    )`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    textShadow: '0 0 20px hsl(var(--primary) / 0.3)'
                  }}
                  whileHover={{
                    scale: 1.02,
                    textShadow: '0 0 30px hsl(var(--primary) / 0.5)'
                  }}
                >
                  Scalix Creative
                </motion.span>
                <motion.span 
                  className="sm:hidden font-extrabold tracking-tight leading-none"
                  style={{
                    background: `linear-gradient(135deg, 
                      hsl(var(--primary)) 0%, 
                      hsl(var(--primary) / 0.8) 50%,
                      hsl(var(--primary)) 100%
                    )`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  Scalix
                </motion.span>
                
                {/* Animated Tagline */}
                <motion.span 
                  className="hidden lg:block text-[10px] font-medium text-muted-foreground/80 tracking-widest uppercase mt-0.5"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Digital Excellence
                </motion.span>
              </div>

              {/* Enhanced Pro Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="hidden lg:block"
              >
                <Badge 
                  variant="secondary" 
                  className="relative ml-2 text-xs px-2.5 py-1 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border-amber-200 text-amber-700 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group/badge"
                >
                  {/* Badge Background Animation */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-100/50 to-transparent"
                    animate={{ x: [-100, 100] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  
                  <Crown className="h-3 w-3 mr-1 text-amber-600 relative z-10" />
                  <span className="relative z-10 font-semibold">Pro</span>
                  
                  {/* Sparkle Effect on Badge */}
                  <motion.div
                    className="absolute top-0 right-0 w-1 h-1 bg-amber-400 rounded-full"
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: 0.5
                    }}
                  />
                </Badge>
              </motion.div>
            </Link>
            
            {/* Ambient Background Effect */}
            <motion.div
              className="absolute -inset-4 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10"
              animate={{
                background: [
                  'radial-gradient(circle at 0% 50%, hsl(var(--primary) / 0.05) 0%, transparent 50%)',
                  'radial-gradient(circle at 100% 50%, hsl(var(--primary) / 0.05) 0%, transparent 50%)',
                  'radial-gradient(circle at 0% 50%, hsl(var(--primary) / 0.05) 0%, transparent 50%)'
                ]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Enhanced Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => {
              const IconComponent = item.icon;
              const active = isActive(item.path);
              
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={cn(
                      "relative group flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-300 hover:scale-105",
                      active 
                        ? "text-primary bg-primary/10 shadow-sm" 
                        : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                    )}
                  >
                    <IconComponent className="h-4 w-4 transition-all duration-300 group-hover:scale-110" />
                    <span className="text-sm font-semibold">{item.label}</span>
                    
                    {item.badge && (
                      <Badge variant="destructive" className="text-xs px-1.5 py-0.5 ml-1">
                        {item.badge}
                      </Badge>
                    )}
                    
                    {/* Enhanced active indicator */}
                    <motion.span 
                      className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-primary to-primary/60 rounded-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: active ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {/* Hover tooltip */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.description}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Center Actions - Search & Quick Access */}
          <div className="hidden md:flex items-center space-x-2">
            {/* Enhanced Search */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSearch(!showSearch)}
                className="relative hover:bg-primary/5 transition-all duration-300"
              >
                <Search className="h-4 w-4" />
                <span className="ml-2 text-xs hidden xl:block text-muted-foreground">
                  Search
                </span>
                <kbd className="ml-2 hidden xl:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </Button>

              {/* Search Dropdown */}
              <AnimatePresence>
                {showSearch && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-xl shadow-2xl p-4 z-50"
                  >
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        ref={searchRef}
                        placeholder="Search services, pages..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleSearch(searchQuery);
                          }
                        }}
                        className="pl-10 pr-4 py-2 border-0 focus:ring-2 focus:ring-primary/20 bg-muted/50"
                        onFocus={() => setIsSearchFocused(true)}
                        onBlur={() => setIsSearchFocused(false)}
                      />
                    </div>
                    
                    {searchQuery && (
                      <div className="mt-3 space-y-1 max-h-60 overflow-y-auto">
                        {filteredActions.length > 0 ? (
                          filteredActions.map((action, index) => (
                            <motion.button
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              onClick={() => {
                                navigate(action.path);
                                setShowSearch(false);
                                setSearchQuery('');
                              }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-primary/5 transition-colors duration-200 flex items-center justify-between group"
                            >
                              <div>
                                <div className="font-medium text-sm">{action.label}</div>
                                <div className="text-xs text-muted-foreground capitalize">{action.category}</div>
                              </div>
                              <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
                            </motion.button>
                          ))
                        ) : (
                          <div className="text-center py-6 text-muted-foreground text-sm">
                            No results found
                          </div>
                        )}
                      </div>
                    )}
                    
                    {!searchQuery && (
                      <div className="mt-3 space-y-2">
                        <div className="text-xs font-medium text-muted-foreground mb-2">Quick Actions</div>
                        {quickActions.slice(0, 3).map((action, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              navigate(action.path);
                              setShowSearch(false);
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-primary/5 transition-colors duration-200 text-sm"
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Notifications */}
            <div className="hidden md:block">
              <Button variant="ghost" size="sm" className="relative hover:bg-primary/5">
                <Bell className="h-4 w-4" />
                {notifications > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 hover:bg-red-500">
                    {notifications}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Cart */}
            <div className="hidden md:block">
              <CartButton variant="header" />
            </div>

            {/* Auth Section */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/01.png" alt="@user" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">{userProfile?.displayName || currentUser?.displayName || 'User'}</p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {userProfile?.email || currentUser?.email || 'No email'}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Heart className="mr-2 h-4 w-4" />
                    <span>Favorites</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={async () => {
                      try {
                        await logout();
                        navigate('/');
                      } catch (error) {
                        console.error('Logout error:', error);
                        toast.error('Failed to log out');
                      }
                    }}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="font-medium hover:bg-primary/5">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300">
                      <Zap className="mr-2 h-4 w-4" />
                      Get Started
                    </Button>
                  </motion.div>
                </Link>
              </div>
            )}

            {/* Enhanced Mobile Menu Button with Animation */}
            <div className="lg:hidden">
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <motion.button
                    className="relative h-10 w-10 p-2 rounded-lg transition-colors duration-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 touch-target"
                    whileTap={{ scale: 0.95 }}
                    aria-label="Toggle menu"
                  >
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <motion.span
                        className="block h-0.5 w-5 bg-foreground mb-1"
                        animate={{
                          rotate: isMenuOpen ? 45 : 0,
                          y: isMenuOpen ? 6 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      />
                      <motion.span
                        className="block h-0.5 w-5 bg-foreground mb-1"
                        animate={{
                          opacity: isMenuOpen ? 0 : 1,
                        }}
                        transition={{ duration: 0.2 }}
                      />
                      <motion.span
                        className="block h-0.5 w-5 bg-foreground"
                        animate={{
                          rotate: isMenuOpen ? -45 : 0,
                          y: isMenuOpen ? -6 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                  </motion.button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <SheetHeader className="text-left">
                    <SheetTitle className="flex items-center space-x-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <span>Scalix Creative</span>
                    </SheetTitle>
                    <SheetDescription>
                      Your one-stop digital solution hub
                    </SheetDescription>
                  </SheetHeader>
                  
                  <div className="mt-8 space-y-4">
                    {/* Mobile Search */}
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search services..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleSearch(searchQuery);
                            setIsMenuOpen(false);
                          }
                        }}
                      />
                    </div>

                    {/* Mobile Navigation */}
                    <nav className="space-y-2">
                      {navItems.map((item) => {
                        const IconComponent = item.icon;
                        const active = isActive(item.path);
                        
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={(e) => {
                              handleNavClick(item, e);
                              setIsMenuOpen(false);
                            }}
                            className={cn(
                              "flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-300",
                              active 
                                ? "text-primary bg-primary/10" 
                                : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                            )}
                          >
                            <IconComponent className="h-5 w-5" />
                            <div className="flex-1">
                              <div className="font-semibold">{item.label}</div>
                              <div className="text-xs text-muted-foreground">{item.description}</div>
                            </div>
                            {item.badge && (
                              <Badge variant="secondary" className="text-xs">
                                {item.badge}
                              </Badge>
                            )}
                          </Link>
                        );
                      })}
                    </nav>

                    {/* Mobile Auth */}
                    <div className="pt-4 border-t border-border space-y-3">
                      {!isAuthenticated ? (
                        <>
                          <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                            <Button variant="outline" className="w-full justify-start" size="lg">
                              <User className="mr-2 h-4 w-4" />
                              Login
                            </Button>
                          </Link>
                          <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                            <Button className="w-full justify-start" size="lg">
                              <Zap className="mr-2 h-4 w-4" />
                              Get Started
                            </Button>
                          </Link>
                        </>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center space-x-3 px-4 py-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={userProfile?.photoURL || currentUser?.photoURL || undefined} />
                              <AvatarFallback>
                                {(userProfile?.displayName || currentUser?.displayName || 'U').charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{userProfile?.displayName || currentUser?.displayName || 'User'}</div>
                              <div className="text-sm text-muted-foreground">{userProfile?.email || currentUser?.email || 'No email'}</div>
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={async () => {
                              try {
                                await logout();
                                setIsMenuOpen(false);
                                navigate('/');
                              } catch (error) {
                                console.error('Logout error:', error);
                                toast.error('Failed to log out');
                              }
                            }}
                          >
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                          </Button>
                        </div>
                      )}
                    </div>

                    {/* Mobile Quick Stats */}
                    <div className="pt-4 border-t border-border">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-primary/5 rounded-lg">
                          <div className="text-lg font-bold text-primary">500+</div>
                          <div className="text-xs text-muted-foreground">Happy Clients</div>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="text-lg font-bold text-green-600">24hr</div>
                          <div className="text-xs text-muted-foreground">Fast Delivery</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;