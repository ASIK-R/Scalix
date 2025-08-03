import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Code2, 
  GitBranch, 
  Users, 
  Star, 
  Shield, 
  Zap, 
  Award, 
  Globe, 
  Terminal, 
  Github,
  Lock,
  CheckCircle2,
  TrendingUp,
  Coffee,
  Brain,
  Heart,
  ExternalLink,
  ArrowRight,
  Play,
  Sparkles,
  Target,
  Clock,
  MapPin,
  Calendar,
  Quote
} from "lucide-react";
import { useState, useEffect } from "react";

const About = () => {
  const [animatedText, setAnimatedText] = useState("");
  const [currentCodeIndex, setCurrentCodeIndex] = useState(0);

  // Animated code snippets
  const codeSnippets = [
    `// Building the future, one line at a time
const innovation = {
  years: 5,
  projects: 1200,
  developers: 50,
  impact: "global"
};

console.log("Empowering developers worldwide!");`,
    
    `// Open source contributions
const contributions = await getContributions();
const impact = contributions.reduce((acc, curr) => 
  acc + curr.starsReceived + curr.forksCount, 0
);

// Code quality is our DNA
if (codeQuality >= 0.98) {
  deployToProduction();
}`,

    `// Security-first development
const securityStandards = {
  iso27001: true,
  ssl: "A+ rating",
  dataEncryption: "AES-256",
  compliance: ["GDPR", "SOC2"]
};

validateSecurity(securityStandards);`
  ];

  // Typing animation effect
  useEffect(() => {
    const typeCode = () => {
      const currentCode = codeSnippets[currentCodeIndex];
      let i = 0;
      const interval = setInterval(() => {
        setAnimatedText(currentCode.slice(0, i));
        i++;
        if (i > currentCode.length) {
          clearInterval(interval);
          setTimeout(() => {
            setCurrentCodeIndex((prev) => (prev + 1) % codeSnippets.length);
          }, 3000);
        }
      }, 50);
    };

    typeCode();
  }, [currentCodeIndex]);

  // Developer metrics
  const devMetrics = [
    {
      icon: <Code2 className="h-8 w-8 text-blue-500" />,
      value: "5+",
      label: "Years of Innovation",
      description: "Continuous evolution in tech",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600"
    },
    {
      icon: <GitBranch className="h-8 w-8 text-green-500" />,
      value: "1,200+",
      label: "Projects Delivered",
      description: "99.2% code quality score",
      bgColor: "bg-green-50",
      textColor: "text-green-600"
    },
    {
      icon: <Github className="h-8 w-8 text-purple-500" />,
      value: "500+",
      label: "Open Source Contributions",
      description: "Active community involvement",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600"
    },
    {
      icon: <Globe className="h-8 w-8 text-orange-500" />,
      value: "50K+",
      label: "Community Reach",
      description: "Developers worldwide",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600"
    },
    {
      icon: <Shield className="h-8 w-8 text-red-500" />,
      value: "A+",
      label: "Security Rating",
      description: "ISO 27001 certified",
      bgColor: "bg-red-50",
      textColor: "text-red-600"
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-500" />,
      value: "24ms",
      label: "Avg Response Time",
      description: "Lightning-fast APIs",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-600"
    }
  ];

  // Tech stack
  const techStack = [
    { name: "React", level: 98, color: "bg-blue-500" },
    { name: "Node.js", level: 95, color: "bg-green-500" },
    { name: "TypeScript", level: 92, color: "bg-blue-600" },
    { name: "Python", level: 88, color: "bg-yellow-500" },
    { name: "Docker", level: 85, color: "bg-cyan-500" },
    { name: "AWS", level: 90, color: "bg-orange-500" }
  ];

  // Developer testimonials
  const devTestimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Full-Stack Developer",
      company: "Tech Startup",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: "Their code quality is exceptional. Clean, maintainable, and well-documented. A true testament to software craftsmanship.",
      rating: 5,
      techUsed: ["React", "Node.js", "MongoDB"]
    },
    {
      name: "Alex Rodriguez",
      role: "DevOps Engineer",
      company: "FinTech Corp",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: "Impressive security standards and deployment practices. Their infrastructure setup is enterprise-grade.",
      rating: 5,
      techUsed: ["Docker", "Kubernetes", "AWS"]
    },
    {
      name: "Maya Patel",
      role: "AI/ML Engineer",
      company: "DataTech Solutions",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: "Outstanding problem-solving skills and innovative approaches to complex algorithms. Highly recommended!",
      rating: 5,
      techUsed: ["Python", "TensorFlow", "FastAPI"]
    }
  ];

  // Brand timeline
  const timeline = [
    {
      year: "2020",
      title: "Foundation",
      description: "Founded as a digital innovation lab with a mission to empower developers",
      icon: <Sparkles className="h-5 w-5" />
    },
    {
      year: "2022",
      title: "Growth & Recognition",
      description: "Expanded our team and gained recognition in the developer community",
      icon: <TrendingUp className="h-5 w-5" />
    },
    {
      year: "2024",
      title: "Global Impact",
      description: "Serving developers worldwide with enterprise-grade solutions",
      icon: <Target className="h-5 w-5" />
    }
  ];

  // Trust badges
  const trustBadges = [
    { name: "ISO 27001", description: "Information Security", verified: true },
    { name: "SSL A+", description: "Security Rating", verified: true },
    { name: "Open Source", description: "Verified Contributor", verified: true },
    { name: "SOC 2", description: "Security Compliance", verified: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      
      {/* Hero Section with Animated Code - Responsive */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-12 sm:py-16 lg:py-20 overflow-hidden">
        {/* Background Effects - Responsive sizes */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 sm:space-y-8 text-center lg:text-left"
            >
              <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50 inline-flex">
                <Terminal className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                <span className="text-xs sm:text-sm">Developer-First Approach</span>
              </Badge>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                Code.
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  Create.
                </span>
                <br />
                Conquer.
              </h1>
              
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Where innovation meets execution. We're not just developers – we're architects of the digital future, 
                crafting solutions that scale, secure, and inspire.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-sm sm:text-base">
                  <Github className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Explore Our Code
                </Button>
                <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 text-sm sm:text-base">
                  <Users className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Join Dev Community
                </Button>
              </div>

              {/* Quick Stats - Responsive layout */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 pt-6 sm:pt-8">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-400">99.2%</div>
                  <div className="text-xs sm:text-sm text-gray-400">Code Quality</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-green-400">1,200+</div>
                  <div className="text-xs sm:text-sm text-gray-400">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-purple-400">50K+</div>
                  <div className="text-xs sm:text-sm text-gray-400">Developers</div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Animated Code */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-lg p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-400 text-sm ml-2">~/scalix/innovation.js</span>
                </div>
                <pre className="text-green-400 font-mono text-sm leading-relaxed overflow-hidden">
                  <code>{animatedText}</code>
                  <span className="animate-pulse">|</span>
                </pre>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-blue-500 text-white p-3 rounded-lg shadow-lg">
                <Code2 className="h-6 w-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-purple-500 text-white p-3 rounded-lg shadow-lg">
                <GitBranch className="h-6 w-6" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Developer Metrics Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-600 border-blue-200">
              <TrendingUp className="mr-2 h-4 w-4" />
              Performance Metrics
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Numbers That Define Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our commitment to quality isn't just words – it's measurable, verifiable, and constantly improving.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {devMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <Card className={`${metric.bgColor} border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full`}>
                  <CardContent className="p-6 sm:p-8 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full shadow-md mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                      {metric.icon}
                    </div>
                    <div className={`text-2xl sm:text-3xl lg:text-4xl font-bold ${metric.textColor} mb-2`}>
                      {metric.value}
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                      {metric.label}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      {metric.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-purple-100 text-purple-600 border-purple-200">
                <Zap className="mr-2 h-4 w-4" />
                Technology Stack
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Powered by Cutting-Edge Tech
              </h2>
              <p className="text-xl text-gray-600">
                We leverage the best tools and frameworks to deliver exceptional results.
              </p>
            </div>

            <div className="space-y-6">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-24 text-right font-semibold text-gray-700">
                    {tech.name}
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tech.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                      className={`h-full ${tech.color} rounded-full relative`}
                    >
                      <div className="absolute right-2 top-0 bottom-0 flex items-center text-white text-xs font-semibold">
                        {tech.level}%
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Developer Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-green-100 text-green-600 border-green-200">
              <Heart className="mr-2 h-4 w-4" />
              Developer Testimonials
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Fellow Developers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real feedback from developers and tech professionals who've worked with us.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {devTestimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full shadow-lg hover:shadow-xl transition-all duration-300 border-0">
                  <CardContent className="p-8">
                    {/* Rating */}
                    <div className="flex mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Content */}
                    <blockquote className="text-gray-700 mb-6 leading-relaxed">
                      "{testimonial.content}"
                    </blockquote>

                    {/* Profile */}
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div>
                        <div className="font-semibold text-gray-900">{testimonial.name}</div>
                        <div className="text-sm text-gray-600">{testimonial.role}</div>
                        <div className="text-sm text-blue-600">{testimonial.company}</div>
                      </div>
                    </div>

                    {/* Tech Stack Used */}
                    <div className="flex flex-wrap gap-2">
                      {testimonial.techUsed.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-600 border-blue-200">
              <Clock className="mr-2 h-4 w-4" />
              Our Journey
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Growing With Our Community
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From innovation lab to global impact – our journey of empowering developers
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 transform -translate-x-1/2" />
              
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-center mb-16 ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  }`}
                >
                  {/* Timeline node */}
                  <div className="absolute left-1/2 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center transform -translate-x-1/2 shadow-lg border-4 border-gray-50 z-10">
                    <div className="text-white">
                      {item.icon}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <Card className={`max-w-sm p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-0 ${
                    index % 2 === 0 ? 'mr-8' : 'ml-8'
                  }`}>
                    <CardContent className="p-0">
                      <Badge className="mb-3 bg-blue-500 text-white">
                        {item.year}
                      </Badge>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-red-100 text-red-600 border-red-200">
              <Shield className="mr-2 h-4 w-4" />
              Security & Compliance
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Enterprise-Grade Security Standards
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your data and projects are protected by industry-leading security measures and compliance standards.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center group"
              >
                <Card className="p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-green-100 bg-green-50">
                  <CardContent className="p-0">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                      {badge.verified ? (
                        <CheckCircle2 className="h-8 w-8" />
                      ) : (
                        <Lock className="h-8 w-8" />
                      )}
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{badge.name}</h3>
                    <p className="text-sm text-gray-600">{badge.description}</p>
                    {badge.verified && (
                      <Badge className="mt-3 bg-green-500 text-white">
                        Verified
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <Badge className="mb-6 bg-white/20 text-white border-white/30">
              <Coffee className="mr-2 h-4 w-4" />
              Ready to Collaborate?
            </Badge>

            <h2 className="text-5xl font-bold mb-6">
              Let's Build Something Amazing Together
            </h2>

            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of developers and companies who trust us to deliver exceptional results. 
              Your next breakthrough project starts here.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4">
                <Github className="mr-2 h-5 w-5" />
                Explore Our Repositories
              </Button>
              
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold px-8 py-4">
                <Users className="mr-2 h-5 w-5" />
                Join Developer Community
              </Button>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white/80">
              <div className="flex items-center justify-center gap-2 hover:text-white transition-colors cursor-pointer">
                <ExternalLink className="h-4 w-4" />
                <span>Documentation</span>
              </div>
              <div className="flex items-center justify-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </div>
              <div className="flex items-center justify-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Users className="h-4 w-4" />
                <span>Community</span>
              </div>
              <div className="flex items-center justify-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Brain className="h-4 w-4" />
                <span>Blog</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
