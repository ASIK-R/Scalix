import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ShoppingCart, Clock, CreditCard, Truck, FileText, Zap, Users, Star, ArrowRight, CheckCircle, TrendingUp, Award, BarChart3, Target, MessageCircle, Eye, PlayCircle, Mail, Heart, Shield, Sparkles, Globe, Phone, MapPin, Calendar, Code, Palette, Lightbulb, BookOpen, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import assignmentImage from "@/assets/assignment-service.jpg";
import posterImage from "@/assets/poster-design.jpg";
import webdevImage from "@/assets/web-development.jpg";
import contentImage from "@/assets/content-writing.jpg";
import ServiceCard from "@/components/ServiceCard";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import TestimonialCarousel from "@/components/common/TestimonialCarousel";
import { useTopServices } from '@/api/servicesApi';
import { testimonials } from "@/constants/testimonials";
import AddToCartButton from "@/components/cart/AddToCartButton";
import AuthDebug from "@/components/AuthDebug";

const Index = () => {
  const { data: topServices, isLoading, error } = useTopServices();

  // Framer Motion animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const slideInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const slideInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const features = [
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Fast Delivery",
      description: "Most projects completed within 24-48 hours"
    },
    {
      icon: <CreditCard className="h-6 w-6 text-primary" />,
      title: "Manual bKash Payment",
      description: "Secure bKash transactions with human verification"
    },
    {
      icon: <Truck className="h-6 w-6 text-primary" />,
      title: "Real-Time Tracking",
      description: "Track your project progress every step of the way"
    },
    {
      icon: <FileText className="h-6 w-6 text-primary" />,
      title: "File Delivery",
      description: "Get your files via email, Drive, or WhatsApp"
    }
  ];

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading services.</div>;

  // Statistics data
  const statistics = [
    {
      value: "500+",
      label: "Happy Clients",
      description: "Satisfied students and businesses",
      icon: <Users className="h-6 w-6 text-primary" />,
      color: "bg-blue-50 border-blue-200"
    },
    {
      value: "1,200",
      label: "Projects Delivered",
      description: "Successfully completed assignments",
      icon: <CheckCircle className="h-6 w-6 text-success" />,
      color: "bg-green-50 border-green-200"
    },
    {
      value: "48hr",
      label: "Average Delivery",
      description: "Fast turnaround time",
      icon: <Clock className="h-6 w-6 text-warning" />,
      color: "bg-orange-50 border-orange-200"
    },
    {
      value: "24/7",
      label: "Support Available",
      description: "Always here to help",
      icon: <MessageCircle className="h-6 w-6 text-info" />,
      color: "bg-purple-50 border-purple-200"
    }
  ];

  const trustedBrands = [
    { name: "BUET", logo: "🎓" },
    { name: "NSU", logo: "🏫" },
    { name: "BRAC", logo: "📚" },
    { name: "IUB", logo: "🎯" },
    { name: "EWU", logo: "📖" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Authentication Debug - Remove this in production */}
      <AuthDebug />
      
      {/* Enhanced Fullscreen Hero Section with Video Background */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
        {/* Video Background with better mobile optimization */}
        <div className="absolute inset-0 w-full h-full">
          <video 
            className="w-full h-full object-cover opacity-70 md:opacity-100"
            autoPlay 
            loop 
            muted 
            playsInline
            poster="/images/hero-poster.jpg"
          >
            <source src="/videos/hero-background.mp4" type="video/mp4" />
            <source src="/videos/hero-background.webm" type="video/webm" />
          </video>
          {/* Enhanced gradient overlay for better mobile readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/90 via-blue-900/80 to-pink-900/90 md:from-purple-900/70 md:via-blue-900/60 md:to-pink-900/70"></div>
        </div>
        
        {/* Animated background decorations - Better mobile performance */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-20 h-20 sm:w-32 sm:h-32 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-3/4 left-3/4 w-16 h-16 sm:w-24 sm:h-24 md:w-48 md:h-48 lg:w-64 lg:h-64 bg-white/3 rounded-full blur-2xl animate-pulse delay-500" />
          <div className="absolute top-1/3 right-1/3 w-12 h-12 sm:w-20 sm:h-20 md:w-40 md:h-40 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-xl animate-pulse delay-300" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 text-white">
          {/* Animated badge with better mobile sizing */}
          <motion.div 
            className="inline-flex items-center space-x-2 bg-white/15 backdrop-blur-md rounded-full px-4 py-2 sm:px-6 sm:py-3 mb-6 sm:mb-8 border border-white/30 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400" />
            <span className="text-sm sm:text-base font-semibold">Trusted by 500+ Students & Startups</span>
          </motion.div>
          
          {/* Enhanced Main Tagline with improved mobile typography */}
          <motion.h1 
            className="font-bold mb-6 sm:mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent mb-2 sm:mb-4">
              Flowblox
            </span>
            <span className="block text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-white/95 px-2 sm:px-0">
              Your One-Stop Digital Solution Hub
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Get high-quality CSE assignments, stunning designs, professional branding, and more—all delivered fast and affordable for students & startups.
          </motion.p>
          
          {/* Enhanced CTA buttons with better mobile layout */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-8 sm:mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <button 
              onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-base sm:text-lg rounded-full hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-purple-500/30"
            >
              <span className="flex items-center justify-center">
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <Link to="/auth" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto px-8 py-4 text-base sm:text-lg font-semibold text-white bg-white/15 hover:bg-white/25 border-2 border-white/40 hover:border-white/60 backdrop-blur-md rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                Get Started Free
              </Button>
            </Link>
          </motion.div>
          
          {/* Trusted Client Logos Section - Enhanced mobile layout */}
          <motion.div 
            className="mb-8 sm:mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <p className="text-white/80 text-sm sm:text-base mb-4 sm:mb-6 font-medium">Trusted by students from top universities:</p>
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 md:gap-6 lg:gap-8">
              {trustedBrands.map((brand, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center space-x-2 bg-white/15 backdrop-blur-md rounded-xl px-3 py-2 sm:px-4 sm:py-3 border border-white/30 hover:bg-white/20 transition-all duration-300 shadow-sm"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-lg sm:text-xl md:text-2xl">{brand.logo}</span>
                  <span className="text-white font-semibold text-sm sm:text-base">{brand.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Enhanced Trust indicators with better mobile responsiveness */}
          <motion.div 
            className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 lg:gap-6 text-white/90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <div className="flex items-center space-x-2 sm:space-x-3 bg-white/15 backdrop-blur-md rounded-full px-3 py-2 sm:px-4 sm:py-3 border border-white/30 shadow-sm">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-400" />
              <span className="font-medium text-xs sm:text-sm lg:text-base">24-48hr Delivery</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 bg-white/15 backdrop-blur-md rounded-full px-3 py-2 sm:px-4 sm:py-3 border border-white/30 shadow-sm">
              <Award className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400" />
              <span className="font-medium text-xs sm:text-sm lg:text-base">Quality Guaranteed</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 bg-white/15 backdrop-blur-md rounded-full px-3 py-2 sm:px-4 sm:py-3 border border-white/30 shadow-sm">
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400" />
              <span className="font-medium text-xs sm:text-sm lg:text-base">Student-Friendly</span>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll down indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div className="flex flex-col items-center space-y-2">
            <span className="text-sm font-medium hidden sm:block">Discover More</span>
            <ArrowRight className="h-5 w-5 transform rotate-90" />
          </div>
        </motion.div>
      </section>

      {/* Trust-Building Stats Section with Animated Counters */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white overflow-hidden relative"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white/3 rounded-full blur-3xl animate-pulse delay-500" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/20">
              <Award className="h-5 w-5" />
              <span className="text-sm font-semibold">Our Impact</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Trusted by <span className="text-yellow-300">Thousands</span>
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Join the growing community of satisfied students and startups who trust us
            </p>
          </div>
          
          {/* Animated Stats Grid - Improved responsive layout */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
            {/* 10K+ Assignments Delivered */}
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
                <div className="mb-3 sm:mb-4">
                  <CheckCircle className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-green-400 mx-auto group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="mb-2">
<AnimatedCounter endValue={10000} suffix="+" className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white" />
                </div>
                <p className="text-white/80 font-medium text-sm sm:text-base lg:text-lg">Assignments Delivered</p>
                <p className="text-white/60 text-xs sm:text-sm mt-1 sm:mt-2 hidden sm:block">High-quality work guaranteed</p>
              </div>
            </div>
            
            {/* 500+ Satisfied Clients */}
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
                <div className="mb-3 sm:mb-4">
                  <Users className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-blue-400 mx-auto group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="mb-2">
<AnimatedCounter endValue={500} suffix="+" className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white" />
                </div>
                <p className="text-white/80 font-medium text-sm sm:text-base lg:text-lg">Satisfied Clients</p>
                <p className="text-white/60 text-xs sm:text-sm mt-1 sm:mt-2 hidden sm:block">Students & startups trust us</p>
              </div>
            </div>
            
            {/* 98% Repeat Rate */}
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
                <div className="mb-3 sm:mb-4">
                  <TrendingUp className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-yellow-400 mx-auto group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="mb-2">
<AnimatedCounter endValue={98} suffix="%" className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white" />
                </div>
                <p className="text-white/80 font-medium text-sm sm:text-base lg:text-lg">Repeat Rate</p>
                <p className="text-white/60 text-xs sm:text-sm mt-1 sm:mt-2 hidden sm:block">Clients come back to us</p>
              </div>
            </div>
            
            {/* 24/7 Support */}
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
                <div className="mb-3 sm:mb-4">
                  <Clock className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-purple-400 mx-auto group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="mb-2">
                  <span className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
                    24/7
                  </span>
                </div>
                <p className="text-white/80 font-medium text-sm sm:text-base lg:text-lg">Support Available</p>
                <p className="text-white/60 text-xs sm:text-sm mt-1 sm:mt-2 hidden sm:block">Always here to help you</p>
              </div>
            </div>
          </div>
          
          {/* Additional Trust Indicators */}
          <div className="mt-16 text-center">
            <div className="flex flex-wrap justify-center items-center gap-8 text-white/70">
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-yellow-400" />
                <span className="font-medium">Quality Guaranteed</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-400" />
                <span className="font-medium">Secure Payments</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-blue-400" />
                <span className="font-medium">Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-pink-400" />
                <span className="font-medium">Customer Love</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Enhanced Features Section */}
      <motion.section 
        className="py-16 bg-background"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Scalix Creative?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're built for students, by students. Here's what makes us different.
            </p>
          </div>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
            variants={staggerChildren}
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={scaleIn}>
                <Card className="card-enhanced text-center group cursor-pointer h-full">
                <CardContent className="pt-6 pb-6 sm:pt-8 sm:pb-6">
                  <div className="relative mb-4 sm:mb-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Enhanced Services Showcase */}
      <section id="services-section" className="py-20 bg-gradient-to-br from-muted/20 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-6">
              <Star className="h-4 w-4" />
              <span className="text-sm font-semibold">Popular Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our <span className="text-gradient">Top Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Professional digital solutions designed specifically for students and startups
            </p>
          </div>
          
          {/* Modern Service Cards Grid - Enhanced responsive layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 mb-12">
            {/* Assignment Writing Service */}
            <div className="group relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-blue-200 overflow-hidden h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FileText className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors">
                  Assignment Writing 📝
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed flex-grow">
                  High-quality CSE assignments, reports, and academic projects with proper documentation
                </p>
                <div className="mt-auto space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xl sm:text-2xl font-bold text-blue-600">৳500+</span>
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <AddToCartButton 
                    service={{
                      id: 'assignment-writing',
                      title: 'Assignment Writing',
                      price: '৳500+',
                      category: 'Academic',
                      description: 'High-quality CSE assignments, reports, and academic projects with proper documentation',
                      deliveryTime: '24-48 hours'
                    }}
                    variant="compact"
                  />
                </div>
              </div>
            </div>

            {/* Print & Design Service */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-purple-200 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-pink-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                  Print & Design 🖨️
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  Stunning posters, banners, business cards, and promotional materials for your brand
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">৳300+</span>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>

            {/* Academic Support Service */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-green-200 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  Academic Support 🎓
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  Thesis guidance, research papers, presentations, and academic consultation services
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">৳800+</span>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>

            {/* Resume & CV Service */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-orange-200 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 to-yellow-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                  Resume & CV Writing 📄
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  Professional resumes, cover letters, and LinkedIn optimization for job success
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-600">৳400+</span>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>
          </div>

          {/* Popular Services Grid from existing data */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {topServices && topServices.map((service, index) => (
              <div key={service.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/70 transition-all duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                      {service.price}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-semibold">Learn More</span>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Join thousands of satisfied students and startups who trust us with their digital needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/services">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8">
                    View All Services
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold px-8">
                    Get Started Today
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work - Process Section */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-6">
              <Lightbulb className="h-4 w-4" />
              <span className="text-sm font-semibold">Our Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              How We <span className="text-gradient">Deliver Excellence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our streamlined process ensures quality, speed, and satisfaction in every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            {/* Step 1 */}
            <motion.div 
              className="text-center group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <MessageCircle className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                  1
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Share Requirements</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Tell us about your project, deadline, and specific requirements through our simple contact form
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              className="text-center group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Calendar className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                  2
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Get Quote & Timeline</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Receive instant pricing and delivery timeline based on your project complexity and urgency
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              className="text-center group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Code className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                  3
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Work Begins</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our expert team starts working on your project with regular progress updates and communication
              </p>
            </motion.div>

            {/* Step 4 */}
            <motion.div 
              className="text-center group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <CheckCircle className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                  4
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Delivery & Support</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Get your completed project on time with free revisions and ongoing support as needed
              </p>
            </motion.div>
          </div>

          {/* Process Benefits */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Why Students Love Our Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-yellow-300 flex-shrink-0" />
                <span className="font-medium">Lightning-fast turnaround</span>
              </div>
              <div className="flex items-center space-x-3">
                <Eye className="h-6 w-6 text-yellow-300 flex-shrink-0" />
                <span className="font-medium">Complete transparency</span>
              </div>
              <div className="flex items-center space-x-3">
                <Heart className="h-6 w-6 text-yellow-300 flex-shrink-0" />
                <span className="font-medium">Personalized attention</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise & Skills Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-800 rounded-full px-4 py-2 mb-6">
              <Briefcase className="h-4 w-4" />
              <span className="text-sm font-semibold">Our Expertise</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Specialized in <span className="text-gradient">Student Success</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From CSE assignments to creative designs, we cover all your academic and professional needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Technical Skills */}
            <motion.div 
              className="group bg-gradient-to-br from-blue-50 to-blue-100/30 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-blue-100"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Code className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Programming & Development</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-700">Java, Python, C++, JavaScript</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-700">Web Development (React, Node.js)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-700">Database Design & Management</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-700">Data Structures & Algorithms</span>
                </div>
              </div>
            </motion.div>

            {/* Design Skills */}
            <motion.div 
              className="group bg-gradient-to-br from-purple-50 to-purple-100/30 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-purple-100"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Palette className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Creative Design</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                  <span className="text-sm text-gray-700">Logo & Brand Identity Design</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                  <span className="text-sm text-gray-700">Poster & Banner Creation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                  <span className="text-sm text-gray-700">UI/UX Design Principles</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                  <span className="text-sm text-gray-700">Print & Digital Media</span>
                </div>
              </div>
            </motion.div>

            {/* Academic Skills */}
            <motion.div 
              className="group bg-gradient-to-br from-green-50 to-green-100/30 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-green-100"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Academic Writing</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-700">Research & Documentation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-700">Technical Report Writing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-700">Thesis & Dissertation Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-700">Presentation Design</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* University Partnerships */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Trusted by Top Universities</h3>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Students from leading institutions choose us for their academic and professional projects
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
              {[
                { name: "BUET", students: "200+", emoji: "🎓" },
                { name: "NSU", students: "150+", emoji: "🏫" },
                { name: "BRAC", students: "180+", emoji: "📚" },
                { name: "IUB", students: "120+", emoji: "🎯" },
                { name: "EWU", students: "100+", emoji: "📖" }
              ].map((uni, index) => (
                <motion.div 
                  key={index}
                  className="text-center group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{uni.emoji}</div>
                  <div className="font-bold text-lg">{uni.name}</div>
                  <div className="text-sm text-gray-400">{uni.students} students</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 mb-6">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-semibold">Get in Touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Start Your <span className="text-gradient">Project?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Contact us today and let's bring your ideas to life with professional quality and student-friendly pricing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* WhatsApp Contact */}
            <motion.div 
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 group"
              whileHover={{ y: -5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">WhatsApp</h3>
              <p className="text-gray-600 mb-4">Quick responses & instant quotes</p>
              <a 
                href="https://wa.me/8801XXXXXXXXX" 
                className="inline-flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition-colors font-medium"
              >
                <span>Chat Now</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Email Contact */}
            <motion.div 
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100 group"
              whileHover={{ y: -5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Email</h3>
              <p className="text-gray-600 mb-4">Detailed project discussions</p>
              <a 
                href="mailto:info@flowblox.com" 
                className="inline-flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 transition-colors font-medium"
              >
                <span>Send Email</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Office Location */}
            <motion.div 
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100 group"
              whileHover={{ y: -5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Location</h3>
              <p className="text-gray-600 mb-4">Dhaka, Bangladesh</p>
              <div className="text-purple-600 font-medium">
                Available 24/7 Online
              </div>
            </motion.div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">🚨 Urgent Assignment Due Tomorrow?</h3>
            <p className="text-red-100 mb-6 max-w-2xl mx-auto">
              Don't panic! We specialize in last-minute deliveries. Contact us now for emergency support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+8801XXXXXXXXX" 
                className="bg-white text-red-600 px-8 py-3 rounded-full font-bold hover:bg-red-50 transition-colors inline-flex items-center justify-center space-x-2"
              >
                <Phone className="h-5 w-5" />
                <span>Call Now</span>
              </a>
              <a 
                href="https://wa.me/8801XXXXXXXXX?text=URGENT%20Assignment%20Help%20Needed" 
                className="bg-green-500 text-white px-8 py-3 rounded-full font-bold hover:bg-green-600 transition-colors inline-flex items-center justify-center space-x-2"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground">
              Real feedback from satisfied students and businesses
            </p>
          </div>
          
          <TestimonialCarousel 
            testimonials={testimonials} 
            autoplay={true}
            showNavigation={true}
            showPagination={true}
            slidesPerView={1}
            spaceBetween={20}
            className="testimonial-section"
          />
        </div>
      </section>
    </div>
  );
};

export default Index;
