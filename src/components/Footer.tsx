import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Sparkles, Heart, ArrowRight, Send, Globe, Twitter, Linkedin, Github, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Handle newsletter subscription logic here
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const quickLinks = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  const serviceCategories = [
    { label: "Assignment Copy", href: "/services/assignment" },
    { label: "Web Development", href: "/services/web-dev" },
    { label: "Poster Design", href: "/services/design" },
    { label: "Content Writing", href: "/services/content" },
    { label: "Academic Support", href: "/services/academic" },
    { label: "Resume Writing", href: "/services/resume" },
  ];

  const companyLinks = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Support Center", href: "/support" },
    { label: "Career", href: "/career" },
    { label: "Blog", href: "/blog" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/scalixcreative", label: "Facebook", color: "hover:bg-blue-600" },
    { icon: Instagram, href: "https://instagram.com/scalixcreative", label: "Instagram", color: "hover:bg-pink-600" },
    { icon: Twitter, href: "https://twitter.com/scalixcreative", label: "Twitter", color: "hover:bg-blue-500" },
    { icon: Linkedin, href: "https://linkedin.com/company/scalixcreative", label: "LinkedIn", color: "hover:bg-blue-700" },
    { icon: Youtube, href: "https://youtube.com/@scalixcreative", label: "YouTube", color: "hover:bg-red-600" },
    { icon: Github, href: "https://github.com/scalixcreative", label: "GitHub", color: "hover:bg-gray-800" },
  ];

  return (
    <footer className="bg-feature-gradient border-t border-border/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content - Enhanced Sitemap */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-4">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-xl font-bold text-gradient hover:scale-105 transition-transform duration-300"
            >
              <Sparkles className="h-5 w-5 text-primary" />
              <span>Scalix Creative</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Empowering students and startups with quality digital services. 
              Fast delivery, affordable prices, exceptional results.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Heart className="h-4 w-4 text-primary" />
              <span>Made with love by students</span>
            </div>
            
            {/* Enhanced Social Links */}
            <div className="flex flex-wrap gap-2 pt-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-lg bg-primary/10 text-primary hover:text-white transition-all duration-300 hover:scale-110 transform ${social.color}`}
                    aria-label={social.label}
                    title={social.label}
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center space-x-2">
              <Globe className="h-4 w-4 text-primary" />
              <span>Navigation</span>
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    className="text-muted-foreground hover:text-primary transition-all duration-300 text-sm hover:translate-x-1 inline-flex items-center space-x-2 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center space-x-2">
              <Briefcase className="h-4 w-4 text-primary" />
              <span>Services</span>
            </h3>
            <ul className="space-y-2">
              {serviceCategories.map((service) => (
                <li key={service.label}>
                  <Link 
                    to={service.href} 
                    className="text-muted-foreground hover:text-primary transition-all duration-300 text-sm hover:translate-x-1 inline-flex items-center space-x-2 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Company */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>Contact</span>
              </h3>
              <div className="space-y-3">
                <a 
                  href="mailto:hello@scalixcreative.com" 
                  className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="group-hover:underline">hello@scalixcreative.com</span>
                </a>
                <a 
                  href="tel:+8801XXXXXXXX" 
                  className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="group-hover:underline">+880 1XXX-XXXXXX</span>
                </a>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Dhaka, Bangladesh</span>
                </div>
              </div>
            </div>
            
            {/* Company Links */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Company</h3>
              <ul className="space-y-2">
                {companyLinks.slice(0, 4).map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.href} 
                      className="text-muted-foreground hover:text-primary transition-all duration-300 text-sm hover:translate-x-1 inline-flex items-center space-x-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Enhanced Newsletter Section */}
        <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 mb-8 border border-primary/20 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
          <div className="absolute top-4 right-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
          
          <div className="text-center space-y-6 relative z-10">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-2">
              <Send className="h-4 w-4" />
              <span className="text-sm font-semibold">Newsletter</span>
            </div>
            
            <h3 className="text-2xl font-bold text-foreground">Stay in the Loop</h3>
            <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Get exclusive updates on new services, student discounts, productivity tips, and special offers delivered straight to your inbox.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary" />
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 py-3 bg-background/80 border-primary/20 focus:border-primary focus:ring-primary/20 transition-all duration-300"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="px-8 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/25"
                disabled={isSubscribed}
              >
                {isSubscribed ? (
                  <span className="flex items-center space-x-2">
                    <Heart className="h-4 w-4" />
                    <span>Subscribed!</span>
                  </span>
                ) : (
                  <span className="flex items-center space-x-2">
                    <Send className="h-4 w-4" />
                    <span>Subscribe</span>
                  </span>
                )}
              </Button>
            </form>
            
            <p className="text-xs text-muted-foreground">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-border/50">
          <div className="text-sm text-muted-foreground mb-2 md:mb-0">
            © 2024 Scalix Creative. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors duration-300">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-muted-foreground hover:text-primary transition-colors duration-300">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;