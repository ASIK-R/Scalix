import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, PenTool, Briefcase, Search, Clock, Star, CheckCircle2, ShoppingCart, Eye, MessageCircle, Heart, Filter, ArrowRight, TrendingUp, Users, Award, Zap, Sparkles, ChevronDown, Play, Quote, X, MoreHorizontal, Flame, Timer, ThumbsUp, SortAsc, Moon, Sun, Grid3X3, List, ChevronUp } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { ResponsiveGrid, ResponsiveContainer, ResponsiveFlex } from "@/components/common/ResponsiveGrid";
import { TouchButton, TouchTabs, HorizontalScroll } from "@/components/common/TouchFriendly";
import { useIsMobile } from "@/hooks/use-mobile";

const Services = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedFilters, setSelectedFilters] = useState(["All"]);
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState("grid");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const isMobile = useIsMobile();
  
  // Mouse parallax for interactive elements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const xSpring = useSpring(mouseX, { stiffness: 100, damping: 15 });
  const ySpring = useSpring(mouseY, { stiffness: 100, damping: 15 });
  const x = useTransform(xSpring, [-0.5, 0.5], [-10, 10]);
  const y = useTransform(ySpring, [-0.5, 0.5], [-10, 10]);
  
  const handleMouseMove = useCallback((event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((event.clientX - centerX) / rect.width);
    mouseY.set((event.clientY - centerY) / rect.height);
  }, [mouseX, mouseY]);

  const serviceCategories = [
    {
      title: "Academic Services",
      icon: <Code className="h-6 w-6 text-primary" />,
      category: "Academic",
      services: [
        {
          id: "spz01",
          title: "Assignment Copy Print (100 pcs)",
          description: "Bulk assignment printing, PDF to paper with professional binding",
          price: "৳250",
          features: ["High-quality printing", "Professional binding", "100 copies included", "Same-day service"],
          image: "/src/assets/assignment-service.jpg",
          deliveryTime: "Same day",
          popular: true,
          rating: 4.9,
          reviewCount: 127,
          ordersToday: 15,
          testimonial: {
            text: "Excellent print quality and fast delivery!",
            author: "Sarah M.",
            rating: 5
          },
          badges: ["trending", "limited"],
          availableSlots: 3
        },
        {
          id: "spz03",
          title: "Thesis Abstract Writing",
          description: "Professional abstract writing for BSc final thesis paper",
          price: "৳350",
          features: ["Professional writing", "Academic standards", "Plagiarism-free", "2 revisions included"],
          image: "/src/assets/content-writing.jpg",
          deliveryTime: "2-3 days",
          popular: false
        },
        {
          id: "aca01",
          title: "Complete Assignment Solution",
          description: "Full programming assignments with source code and documentation",
          price: "৳500-2000",
          features: ["Complete source code", "Detailed documentation", "Comments included", "Testing included"],
          image: "/src/assets/assignment-service.jpg",
          deliveryTime: "1-3 days",
          popular: true
        },
        {
          id: "aca02",
          title: "Research Paper Writing",
          description: "Academic research papers with proper citations and formatting",
          price: "৳1000-3000",
          features: ["IEEE/APA format", "Proper citations", "Plagiarism check", "Bibliography included"],
          image: "/src/assets/content-writing.jpg",
          deliveryTime: "5-7 days",
          popular: false
        }
      ]
    },
    {
      title: "Design Services",
      icon: <PenTool className="h-6 w-6 text-primary" />,
      category: "Design",
      services: [
        {
          id: "spz02",
          title: "Academic Poster PDF (A3)",
          description: "Professional A3/A2 academic poster design for presentations",
          price: "৳300",
          features: ["A3/A2 size options", "High-resolution PDF", "Academic layout", "Print-ready format"],
          image: "/src/assets/poster-design.jpg",
          deliveryTime: "1-2 days",
          popular: true
        },
        {
          id: "des01",
          title: "Logo Design Package",
          description: "Professional logo design with multiple concepts and variations",
          price: "৳800-2500",
          features: ["3-5 concepts", "Vector files", "Multiple formats", "Brand guidelines"],
          image: "/src/assets/poster-design.jpg",
          deliveryTime: "3-5 days",
          popular: true
        },
        {
          id: "des02",
          title: "Social Media Graphics",
          description: "Eye-catching social media posts and story designs",
          price: "৳150-500",
          features: ["Multiple platforms", "Branded design", "High resolution", "Source files included"],
          image: "/src/assets/poster-design.jpg",
          deliveryTime: "1 day",
          popular: false
        },
        {
          id: "des03",
          title: "Business Card Design",
          description: "Professional business card design with print specifications",
          price: "৳400-800",
          features: ["Double-sided design", "Print-ready files", "Multiple layouts", "QR code integration"],
          image: "/src/assets/poster-design.jpg",
          deliveryTime: "1-2 days",
          popular: false
        }
      ]
    },
    {
      title: "Web Development",
      icon: <Briefcase className="h-6 w-6 text-primary" />,
      category: "Web",
      services: [
        {
          id: "web01",
          title: "Portfolio Website",
          description: "Professional portfolio website with modern design",
          price: "৳3000-8000",
          features: ["Responsive design", "Contact forms", "SEO optimized", "Admin panel"],
          image: "/src/assets/web-development.jpg",
          deliveryTime: "5-10 days",
          popular: true
        },
        {
          id: "web02",
          title: "Business Website",
          description: "Complete business website with CMS and e-commerce features",
          price: "৳8000-20000",
          features: ["CMS integration", "E-commerce ready", "Payment gateway", "Analytics setup"],
          image: "/src/assets/web-development.jpg",
          deliveryTime: "10-15 days",
          popular: true
        },
        {
          id: "web03",
          title: "Landing Page Design",
          description: "High-converting landing page for marketing campaigns",
          price: "৳2000-5000",
          features: ["Conversion optimized", "Mobile responsive", "Fast loading", "A/B testing ready"],
          image: "/src/assets/web-development.jpg",
          deliveryTime: "3-5 days",
          popular: false
        }
      ]
    },
    {
      title: "Content & Writing",
      icon: <Search className="h-6 w-6 text-primary" />,
      category: "Content",
      services: [
        {
          id: "con01",
          title: "SEO Article Writing",
          description: "Search engine optimized articles and blog posts",
          price: "৳300-1200",
          features: ["SEO optimized", "Keyword research", "Engaging content", "Plagiarism-free"],
          image: "/src/assets/content-writing.jpg",
          deliveryTime: "2-4 days",
          popular: true
        },
        {
          id: "con02",
          title: "Product Descriptions",
          description: "Compelling product descriptions for e-commerce",
          price: "৳100-300",
          features: ["Persuasive copy", "SEO friendly", "Brand voice", "Multiple variants"],
          image: "/src/assets/content-writing.jpg",
          deliveryTime: "1-2 days",
          popular: false
        },
        {
          id: "con03",
          title: "Resume & CV Writing",
          description: "Professional resume and CV writing with ATS optimization",
          price: "৳800-1500",
          features: ["ATS optimized", "Professional format", "Industry-specific", "Cover letter included"],
          image: "/src/assets/content-writing.jpg",
          deliveryTime: "2-3 days",
          popular: true
        }
      ]
    }
  ];

  const filters = ["All", "Academic", "Design", "Web", "Content"];

  const filteredCategories = activeFilter === "All" 
    ? serviceCategories 
    : serviceCategories.filter(cat => cat.category === activeFilter);

  const [isLoaded, setIsLoaded] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: <Users className="h-6 w-6" />, number: "500+", label: "Happy Clients" },
    { icon: <CheckCircle2 className="h-6 w-6" />, number: "1000+", label: "Projects Completed" },
    { icon: <Award className="h-6 w-6" />, number: "99%", label: "Success Rate" },
    { icon: <Clock className="h-6 w-6" />, number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
        {/* Enhanced Hero Section with Interactive Elements */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16 relative overflow-hidden"
          onMouseMove={handleMouseMove}
        >
          {/* Interactive Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div 
              style={{ x, y }}
              className="absolute top-10 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse" 
            />
            <motion.div 
              style={{ x: useTransform(x, [0, 1], [0, -0.5]), y: useTransform(y, [0, 1], [0, -0.5]) }}
              className="absolute top-20 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-pulse delay-1000" 
            />
            
            {/* Additional floating elements */}
            <motion.div 
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute top-32 right-1/3 w-4 h-4 bg-primary/20 rounded-full"
            />
            <motion.div 
              animate={{ 
                rotate: [360, 0],
                scale: [1, 0.8, 1]
              }}
              transition={{ 
                duration: 15, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute bottom-20 left-1/3 w-6 h-6 bg-accent/15 rounded-full"
            />
          </div>
          
          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-accent/10 text-primary px-6 py-3 rounded-full text-sm font-medium mb-8 border border-primary/20 backdrop-blur-sm"
            >
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>Your One-Stop Digital Powerhouse</span>
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <Zap className="h-4 w-4" />
              </motion.div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent leading-tight"
            >
              Solutions That
              <br />
              <span className="relative">
                Drive Results
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="absolute bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8"
            >
              From academic excellence to business growth - we deliver premium digital solutions 
              that exceed expectations. <span className="text-primary font-semibold">500+ satisfied clients</span> trust our expertise.
            </motion.p>
            
            {/* Dual CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
            >
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      size="lg" 
                      className="group relative overflow-hidden bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-primary/25 transition-all duration-300"
                      onClick={() => {
                        document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <span className="relative z-10 flex items-center">
                        <Eye className="mr-2 h-5 w-5" />
                        Explore Services
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.6 }}
                      />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Browse our complete service catalog</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="group border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary/10 px-8 py-4 rounded-full font-bold text-lg backdrop-blur-sm transition-all duration-300"
                    >
                      <span className="flex items-center">
                        <MessageCircle className="mr-2 h-5 w-5" />
                        Get Free Quote
                        <Sparkles className="ml-2 h-5 w-5 group-hover:animate-pulse" />
                      </span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Get personalized pricing for your project</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </motion.div>
            
            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>Money Back Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-warning fill-current" />
                <span>4.9/5 Rating</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          ref={statsRef}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: statsVisible ? 1 : 0, y: statsVisible ? 0 : 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-border/50"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: statsVisible ? 1 : 0.8, opacity: statsVisible ? 1 : 0 }}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Advanced Filter and Sort Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-12"
          id="services-section"
        >
          {/* Filter Controls */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-8 p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50">
            {/* Multi-tag Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Filter className="h-4 w-4" />
                <span>Filter by:</span>
              </div>
              {filters.map((filter) => {
                const isActive = selectedFilters.includes(filter);
                return (
                  <TooltipProvider key={filter}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant={isActive ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            if (filter === "All") {
                              setSelectedFilters(["All"]);
                              setActiveFilter("All");
                            } else {
                              const newFilters = selectedFilters.includes("All")
                                ? [filter]
                                : selectedFilters.includes(filter)
                                ? selectedFilters.filter(f => f !== filter)
                                : [...selectedFilters.filter(f => f !== "All"), filter];
                              
                              if (newFilters.length === 0) {
                                setSelectedFilters(["All"]);
                                setActiveFilter("All");
                              } else {
                                setSelectedFilters(newFilters);
                                setActiveFilter(newFilters[0]);
                              }
                            }
                          }}
                          className={`rounded-full transition-all duration-300 ${
                            isActive 
                              ? "bg-primary text-primary-foreground shadow-lg scale-105" 
                              : "hover:bg-primary/10 hover:border-primary/50"
                          }`}
                        >
                          <span className="flex items-center gap-1">
                            {filter}
                            {isActive && filter !== "All" && (
                              <X className="h-3 w-3 ml-1" />
                            )}
                          </span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Filter services by {filter.toLowerCase()}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                );
              })}
            </div>
            
            {/* Sort and View Controls */}
            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <SortAsc className="h-4 w-4 text-muted-foreground" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="delivery">Fastest Delivery</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {/* View Mode Toggle */}
              <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-lg">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant={viewMode === "grid" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setViewMode("grid")}
                        className="h-8 w-8 p-0"
                      >
                        <Grid3X3 className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Grid view</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant={viewMode === "list" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setViewMode("list")}
                        className="h-8 w-8 p-0"
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>List view</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              
              {/* Dark Mode Toggle */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className="h-8 w-8 p-0"
                    >
                      {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Toggle {isDarkMode ? 'light' : 'dark'} mode</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          
          {/* Active Filters Display */}
          {selectedFilters.length > 1 || (selectedFilters.length === 1 && selectedFilters[0] !== "All") && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-3 mb-6 p-4 bg-primary/5 rounded-lg border border-primary/20"
            >
              <span className="text-sm font-medium text-primary">Active filters:</span>
              <div className="flex flex-wrap gap-2">
                {selectedFilters.filter(f => f !== "All").map((filter) => (
                  <Badge
                    key={filter}
                    variant="secondary"
                    className="bg-primary/10 text-primary border-primary/30 cursor-pointer hover:bg-primary/20 transition-colors"
                    onClick={() => {
                      const newFilters = selectedFilters.filter(f => f !== filter);
                      if (newFilters.length === 0) {
                        setSelectedFilters(["All"]);
                        setActiveFilter("All");
                      } else {
                        setSelectedFilters(newFilters);
                        setActiveFilter(newFilters[0]);
                      }
                    }}
                  >
                    {filter}
                    <X className="h-3 w-3 ml-1" />
                  </Badge>
                ))}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedFilters(["All"]);
                  setActiveFilter("All");
                }}
                className="text-xs text-muted-foreground hover:text-primary"
              >
                Clear all
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Service Categories */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeFilter} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            {filteredCategories.map((category, categoryIndex) => (
              <motion.section 
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
              >
                <motion.div 
                  className="flex items-center space-x-3 mb-6"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: categoryIndex * 0.1 + 0.2, duration: 0.5 }}
                >
                  {category.icon}
                  <h2 className="text-2xl font-semibold text-foreground">{category.title}</h2>
                </motion.div>
                
                <ResponsiveGrid
                  cols={{ xs: 1, sm: 2, md: 2, lg: 3, xl: 3 }}
                  gap={{ xs: 4, md: 6 }}
                  className={isMobile ? "px-4" : ""}
                >
                  {category.services.map((service, serviceIndex) => (
                    <motion.div
                      key={serviceIndex}
                      initial={{ opacity: 0, y: 50, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ 
                        delay: categoryIndex * 0.1 + serviceIndex * 0.1, 
                        duration: 0.6,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{ 
                        y: -8, 
                        scale: 1.02,
                        transition: { duration: 0.2 } 
                      }}
                      onHoverStart={() => setHoveredCard(service.id)}
                      onHoverEnd={() => setHoveredCard(null)}
                    >
                      <Card className="group relative overflow-hidden bg-card-gradient border-0 shadow-card hover:shadow-hover transition-all duration-500 cursor-pointer h-full">
                        {/* Decorative elements */}
                        <div className="absolute -top-2 -right-2 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors duration-500" />
                        <div className="absolute -bottom-2 -left-2 w-20 h-20 bg-accent/5 rounded-full blur-xl group-hover:bg-accent/10 transition-colors duration-500" />
                        
                        <CardHeader className="p-0 relative">
                          <div className="relative overflow-hidden rounded-t-lg">
                            {/* Image with advanced hover effects */}
                            <img
                              src={service.image}
                              alt={service.title}
                              loading="lazy"
                              className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700 ease-out filter group-hover:brightness-110"
                            />
                            
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                            
                            {/* Dynamic Badges */}
                            <div className="absolute top-3 left-3 flex flex-col gap-2">
                              {service.popular && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ delay: 0.2 }}
                                  className="relative"
                                >
                                  <div className="absolute inset-0 bg-accent rounded-full blur-md opacity-60" />
                                  <Badge variant="default" className="relative bg-accent/95 text-white backdrop-blur-sm border border-white/20 shadow-lg animate-pulse">
                                    <Star className="mr-1 h-3 w-3 fill-current" /> Popular
                                  </Badge>
                                </motion.div>
                              )}
                              
                              {service.badges?.includes("trending") && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ delay: 0.4 }}
                                  className="relative"
                                >
                                  <div className="absolute inset-0 bg-orange-500 rounded-full blur-md opacity-60" />
                                  <Badge className="relative bg-orange-500/95 text-white backdrop-blur-sm border border-white/20 shadow-lg">
                                    <TrendingUp className="mr-1 h-3 w-3" /> Trending
                                  </Badge>
                                </motion.div>
                              )}
                              
                              {service.badges?.includes("limited") && service.availableSlots && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ delay: 0.6 }}
                                  className="relative"
                                >
                                  <div className="absolute inset-0 bg-red-500 rounded-full blur-md opacity-60" />
                                  <Badge className="relative bg-red-500/95 text-white backdrop-blur-sm border border-white/20 shadow-lg animate-bounce">
                                    <Timer className="mr-1 h-3 w-3" /> Only {service.availableSlots} left
                                  </Badge>
                                </motion.div>
                              )}
                            </div>
                            
                            {/* Enhanced price badge with glow */}
                            <div className="absolute top-3 right-3">
                              <div className="relative">
                                <div className="absolute inset-0 bg-primary rounded-full blur-lg opacity-40 group-hover:opacity-70 transition-opacity duration-300" />
                                <div className="relative bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold shadow-button backdrop-blur-sm">
                                  {service.price}
                                </div>
                              </div>
                            </div>
                            
                            {/* Enhanced delivery time with better design */}
                            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white py-3 px-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-4 w-4" />
                                  <span className="font-medium">{service.deliveryTime}</span>
                                </div>
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                  <Button size="sm" variant="secondary" className="h-7 text-xs bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm">
                                    <Eye className="mr-1 h-3 w-3" /> Preview
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="p-6 space-y-4 relative">
                          {/* Service header with ID and rating */}
                          <div className="flex items-center justify-between">
                            <div className="text-xs text-muted-foreground font-mono bg-muted/50 px-2 py-1 rounded-md">
                              ID: <span className="text-primary font-semibold">{service.id}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-3 w-3 fill-warning text-warning" />
                              <span className="text-xs text-muted-foreground font-medium">4.8</span>
                            </div>
                          </div>
                          
                          <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors duration-300">
                            {service.title}
                          </CardTitle>
                          
                          <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                            {service.description}
                          </CardDescription>
                          
                          {/* Enhanced features list */}
                          <div className="space-y-3">
                            <h4 className="text-sm font-semibold text-foreground flex items-center">
                              <CheckCircle2 className="mr-2 h-4 w-4 text-success" />
                              What's included:
                            </h4>
                            <ul className="space-y-2">
                              {service.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start text-xs text-muted-foreground">
                                  <div className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 mr-3 flex-shrink-0" />
                                  <span className="leading-relaxed">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          {/* Enhanced action buttons */}
                          <div className="pt-4 space-y-3">
                            <Button 
                              variant="pink" 
                              className="w-full group-hover:shadow-button transition-all duration-300 font-semibold relative overflow-hidden h-12"
                            >
                              <span className="relative z-10 flex items-center justify-center">
                                <ShoppingCart className="mr-2 h-4 w-4" />
                                Order Now - {service.price}
                              </span>
                              <div className="absolute inset-0 bg-white/15 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                            </Button>
                            
                            {/* Secondary actions */}
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm" className="flex-1 text-xs h-9">
                                <MessageCircle className="mr-1 h-3 w-3" />
                                Chat Now
                              </Button>
                              <Button variant="ghost" size="sm" className="flex-1 text-xs h-9">
                                <Heart className="mr-1 h-3 w-3" />
                                Save
                              </Button>
                              <Button variant="ghost" size="sm" className="px-3">
                                <Star className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                        
                        {/* Animated border effect */}
                        <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/30 transition-colors duration-500 pointer-events-none" />
                        
                        {/* Subtle corner accent */}
                        <div className="absolute top-0 right-0 w-0 h-0 border-l-[30px] border-b-[30px] border-l-transparent border-b-primary/5 group-hover:border-b-primary/10 transition-colors duration-300" />
                      </Card>
                    </motion.div>
                ))}
                </ResponsiveGrid>
            </motion.section>
          ))}
        </motion.div>
        </AnimatePresence>

        {/* CTA Section */}
        <div className="text-center mt-16 py-12 bg-muted/30 rounded-2xl">
          <h3 className="text-2xl font-bold text-foreground mb-4">Need a Custom Service?</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Don't see exactly what you need? Contact us for a custom quote tailored to your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg">Contact via Messenger</Button>
            <Button variant="pink" size="lg">WhatsApp Us</Button>
          </div>
        </div>
    </div>
  );
};

export default Services;