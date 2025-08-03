import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Users, 
  MapPin, 
  Clock, 
  Heart, 
  FileText, 
  UserCheck, 
  Star, 
  Play, 
  PhoneCall, 
  MessageCircle, 
  Mail, 
  Calendar,
  Award,
  Shield,
  Zap,
  Target,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Quote,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";

const About = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Trust metrics with animated counters
  const trustMetrics = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      value: "500+",
      label: "Projects Completed",
      description: "Successful deliveries",
      color: "bg-blue-50 border-blue-200"
    },
    {
      icon: <MapPin className="h-8 w-8 text-success" />,
      value: "15+",
      label: "Cities Served",
      description: "Across Bangladesh",
      color: "bg-green-50 border-green-200"
    },
    {
      icon: <Clock className="h-8 w-8 text-warning" />,
      value: "24-48hr",
      label: "Delivery Time",
      description: "Lightning fast",
      color: "bg-orange-50 border-orange-200"
    },
    {
      icon: <Heart className="h-8 w-8 text-destructive" />,
      value: "98.7%",
      label: "Satisfaction Rate",
      description: "Happy clients",
      color: "bg-red-50 border-red-200"
    },
    {
      icon: <FileText className="h-8 w-8 text-info" />,
      value: "800+",
      label: "Files Delivered",
      description: "Professional work",
      color: "bg-purple-50 border-purple-200"
    },
    {
      icon: <UserCheck className="h-8 w-8 text-primary" />,
      value: "8+",
      label: "Team Members",
      description: "Expert professionals",
      color: "bg-indigo-50 border-indigo-200"
    }
  ];

  // Enhanced testimonials with more details
  const testimonials = [
    {
      name: "Farhan Ahmed",
      role: "CSE Student, BUET",
      service: "Data Structure Assignment",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: "Got my data structure assignment completed perfectly! The code was clean, well-documented, and delivered 6 hours before the deadline. Absolutely saved my semester!",
      date: "December 2024"
    },
    {
      name: "Nusrat Jahan",
      role: "Startup Founder",
      service: "Complete Branding Package",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: "The branding package exceeded all expectations! Logo, business cards, social media kit - everything was cohesive and professional. My startup looks amazing now.",
      date: "January 2025"
    },
    {
      name: "Rafiq Hassan",
      role: "Marketing Manager",
      service: "Social Media Content",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: "Their social media designs helped us increase engagement by 300%! Professional quality at student-friendly prices. Highly recommend for any business.",
      date: "November 2024"
    }
  ];

  // Brand timeline
  const timeline = [
    {
      year: "2023",
      title: "Public Agency Established",
      description: "Founded as a digital service agency to support students and businesses nationwide",
      icon: <Sparkles className="h-5 w-5" />
    },
    {
      year: "2024",
      title: "500+ Projects Delivered",
      description: "Expanded services across Bangladesh, serving students and entrepreneurs",
      icon: <TrendingUp className="h-5 w-5" />
    },
    {
      year: "2025",
      title: "Nationwide Service Network",
      description: "Comprehensive digital solutions for academic, creative, and professional needs",
      icon: <Target className="h-5 w-5" />
    }
  ];

  // Team members
  const teamMembers = [
    {
      name: "Development Team",
      role: "Technical Solutions",
      bio: "Expert developers delivering quality web and mobile applications",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=300&fit=crop&crop=center",
      skills: ["Full-Stack Development", "Mobile Apps", "System Architecture"]
    },
    {
      name: "Creative Team",
      role: "Design & Branding",
      bio: "Creative professionals specializing in visual identity and user experience",
      image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=300&h=300&fit=crop&crop=center",
      skills: ["Graphic Design", "Branding", "UI/UX Design"]
    },
    {
      name: "Content Team",
      role: "Academic & Professional Writing",
      bio: "Experienced writers and researchers for academic and business content",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=300&fit=crop&crop=center",
      skills: ["Academic Writing", "Research", "Content Strategy"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section with Video Background */}
      <section className="relative bg-hero-gradient text-primary-foreground py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-80 md:h-80 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        {/* Video background placeholder */}
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=1080&fit=crop" 
            alt="Team workspace" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <Badge className="mb-4 sm:mb-6 bg-white/20 text-white border-white/30 text-xs sm:text-sm">
            <Award className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
            Trusted Digital Agency
          </Badge>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
            <span className="block">Built by Students.</span>
            <span className="block text-white/90">Trusted by Startups.</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 opacity-90 max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            We deliver academic, creative, and professional services with speed and soul.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 px-4 sm:px-0">
            <Link to="/services" className="w-full sm:w-auto">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 font-semibold">
                Submit an Order
              </Button>
            </Link>
            <Link to="/services" className="w-full sm:w-auto">
              <Button size="lg" variant="ghost" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 text-white hover:bg-white/10 border border-white/20">
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Agency Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Video/Image */}
              <div className="relative">
                <div className="relative bg-card rounded-3xl p-8 shadow-hover border border-border/50">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=400&fit=crop&crop=center"
                    alt="Our Agency Team"
                    className="w-full h-80 object-cover rounded-2xl"
                  />
                  
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-button hover:scale-110 transition-transform duration-300">
                      <Play className="h-8 w-8 ml-1" />
                    </button>
                  </div>
                  
                  {/* Agency badge */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-xl px-4 py-2 shadow-hover border border-border/50">
                    <div className="text-sm font-semibold text-foreground">Scalix Creative</div>
                    <div className="text-xs text-muted-foreground">Digital Agency</div>
                  </div>
                </div>
              </div>
              
              {/* Message */}
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
                  <Quote className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Our Mission</span>
                </div>
                
                <blockquote className="text-xl leading-relaxed text-foreground font-medium">
                  "We are a public digital agency committed to empowering students and businesses across Bangladesh. 
                  Our team delivers quality services nationwide — fast, affordable, and with genuine care for every client."
                </blockquote>
                
                <div className="flex items-center space-x-4 text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Established 2023</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">Nationwide, Bangladesh</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Metrics Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Proven Track Record
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Numbers That Build Trust
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real metrics from real clients across Bangladesh
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trustMetrics.map((metric, index) => (
              <Card key={index} className={`text-center p-6 hover:shadow-hover transition-all duration-300 hover:scale-105 border-2 ${metric.color}`}>
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-white rounded-full shadow-md">
                      {metric.icon}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{metric.value}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{metric.label}</h3>
                  <p className="text-muted-foreground text-sm">{metric.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Star className="mr-2 h-4 w-4" />
              Client Love
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real feedback from students and businesses we've helped
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="p-6 hover:shadow-hover transition-all duration-300 border border-border/50">
                  <CardContent className="pt-6">
                    {/* Profile */}
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                        <div className="text-muted-foreground text-xs">{testimonial.role}</div>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {testimonial.service}
                      </Badge>
                    </div>
                    
                    {/* Stars */}
                    <div className="flex mb-3">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    {/* Content */}
                    <blockquote className="text-sm text-muted-foreground mb-3 italic">
                      "{testimonial.content}"
                    </blockquote>
                    
                    {/* Date */}
                    <div className="text-xs text-muted-foreground">
                      {testimonial.date}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Timeline Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Clock className="mr-2 h-4 w-4" />
              Our Journey
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Growing With Our Community
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From helping classmates to serving the nation
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform -translate-x-1/2" />
              
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center mb-16 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  {/* Timeline node */}
                  <div className="absolute left-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center transform -translate-x-1/2 shadow-lg border-4 border-background">
                    <div className="text-primary-foreground">
                      {item.icon}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <Card className={`max-w-sm p-6 shadow-hover border border-border/50 ${index % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                    <CardContent className="pt-6">
                      <Badge className="mb-3 bg-primary text-primary-foreground">
                        {item.year}
                      </Badge>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Users className="mr-2 h-4 w-4" />
              Our Team
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet The Creators
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Students helping students achieve their goals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="p-6 hover:shadow-hover transition-all duration-300 text-center border border-border/50 group">
                <CardContent className="pt-6">
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto shadow-lg group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                  
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">
              <MessageCircle className="mr-2 h-4 w-4" />
              Get Started Today
            </Badge>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Ideas?
            </h2>
            
            <p className="text-xl mb-8 opacity-90">
              Join hundreds of satisfied clients who trust us with their projects
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Link to="/auth">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-4 font-semibold shadow-button hover:shadow-hover">
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Start Your Project
                </Button>
              </Link>
              
              <Button size="lg" variant="ghost" className="text-lg px-8 py-4 text-white hover:bg-white/10 border border-white/20">
                <PhoneCall className="mr-2 h-5 w-5" />
                Schedule a Call
              </Button>
            </div>
            
            <div className="flex justify-center items-center space-x-8 text-white/80">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>24-48hr Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>100% Satisfaction</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Expert Quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default About;
