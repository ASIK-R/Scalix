import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import TestimonialCard from "@/components/common/TestimonialCard";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  ShoppingCart, Clock, CheckCircle2, Users, Smile, Star, ArrowLeft, Share2, Heart, 
  MessageCircle, Phone, Mail, MapPin, Calendar, Award, TrendingUp, Zap, Shield,
  Download, FileText, Image, Video, Package, Truck, CreditCard, Headphones,
  ThumbsUp, Eye, Copy, ChevronRight, ChevronDown, AlertCircle, Info,
  Sparkles, Timer, Flame, Globe, BookOpen, PenTool, Code, Briefcase
} from "lucide-react";
import assignmentImage from "@/assets/assignment-service.jpg";
import { testimonials } from "@/constants/testimonials";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// Enhanced service data structure
const serviceData = {
  "spz01": {
    id: "spz01",
    title: "Assignment Copy Print (100 pcs)",
    subtitle: "Professional bulk printing with premium binding",
    description: "High-quality assignment printing service with professional binding, perfect for academic submissions and presentations.",
    price: "৳250",
    originalPrice: "৳350",
    discount: 29,
    rating: 4.9,
    reviewCount: 127,
    deliveryTime: "Same day",
    category: "Academic",
    image: assignmentImage,
    gallery: [assignmentImage, assignmentImage, assignmentImage],
    features: [
      "High-quality printing on premium paper",
      "Professional spiral or comb binding",
      "100 copies included in base price",
      "Same-day delivery available",
      "Color or black & white options",
      "Multiple paper sizes (A4, A3, Legal)"
    ],
    includes: [
      { icon: FileText, text: "PDF formatting & printing" },
      { icon: Package, text: "Professional binding" },
      { icon: Truck, text: "Fast delivery" },
      { icon: Shield, text: "Quality guarantee" }
    ],
    deliveryOptions: [
      { type: "Standard", time: "Same day", price: "Free" },
      { type: "Express", time: "2-4 hours", price: "৳50" },
      { type: "Pickup", time: "Anytime", price: "Free" }
    ],
    faqs: [
      {
        q: "What paper quality do you use?",
        a: "We use premium 80GSM paper for all assignments, ensuring crisp text and professional appearance."
      },
      {
        q: "Can I get different binding options?",
        a: "Yes! We offer spiral binding, comb binding, and thermal binding options at no extra cost."
      },
      {
        q: "Do you offer urgent printing?",
        a: "Absolutely! We can complete orders within 2-4 hours for urgent requirements with express service."
      },
      {
        q: "What if I need more than 100 copies?",
        a: "Additional copies are available at ৳2 per page. Bulk discounts apply for orders over 500 copies."
      }
    ],
    specifications: {
      "Paper Quality": "80GSM Premium",
      "Binding Options": "Spiral, Comb, Thermal",
      "Color Options": "Color & B/W",
      "File Formats": "PDF, DOC, PPT",
      "Max Pages": "500 per copy",
      "Delivery": "Same day"
    },
    seller: {
      name: "DigitalPink Printing",
      rating: 4.8,
      completedOrders: 1250,
      responseTime: "Within 1 hour",
      memberSince: "2020"
    },
    badges: ["trending", "bestseller", "fast-delivery"]
  }
};

const assignmentTestimonials = testimonials.filter(t => t.content.toLowerCase().includes("assignment"));

const ServiceDetails = () => {
  const { serviceId } = useParams();
  const [notes, setNotes] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [deliveryOption, setDeliveryOption] = useState("standard");
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    urgency: "standard",
    notes: ""
  });
  
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  
  // Get service data (fallback to default if not found)
  const service = serviceData[serviceId || "spz01"] || serviceData["spz01"];
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-40 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
          {/* Breadcrumb Navigation */}
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 text-sm text-muted-foreground mb-8"
          >
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{service.title}</span>
          </motion.nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Enhanced Hero Section */}
              <motion.div
                ref={heroRef}
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="bg-card rounded-3xl p-8 shadow-xl border border-border/50 backdrop-blur-sm"
              >
                {/* Service Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.badges?.map((badge, index) => (
                    <motion.div
                      key={badge}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      <Badge 
                        variant={badge === "trending" ? "destructive" : badge === "bestseller" ? "default" : "secondary"}
                        className="capitalize"
                      >
                        {badge === "trending" && <TrendingUp className="h-3 w-3 mr-1" />}
                        {badge === "bestseller" && <Award className="h-3 w-3 mr-1" />}
                        {badge === "fast-delivery" && <Zap className="h-3 w-3 mr-1" />}
                        {badge.replace("-", " ")}
                      </Badge>
                    </motion.div>
                  ))}
                </div>

                {/* Image Gallery */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-4">
                    <motion.div 
                      className="relative overflow-hidden rounded-2xl group"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={service.gallery[selectedImage]}
                        alt={service.title}
                        className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                    
                    {/* Thumbnail Gallery */}
                    <div className="flex gap-2">
                      {service.gallery.map((img, index) => (
                        <motion.button
                          key={index}
                          onClick={() => setSelectedImage(index)}
                          className={`relative overflow-hidden rounded-lg border-2 transition-all ${
                            selectedImage === index ? 'border-primary' : 'border-transparent'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <img src={img} alt={`View ${index + 1}`} className="w-16 h-16 object-cover" />
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Service Info */}
                  <div className="space-y-6">
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                        {service.title}
                      </h1>
                      <p className="text-lg text-muted-foreground mb-4">{service.subtitle}</p>
                      
                      {/* Rating & Reviews */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < Math.floor(service.rating) 
                                  ? 'text-warning fill-current' 
                                  : 'text-muted-foreground'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold text-foreground">{service.rating}</span>
                        <span className="text-muted-foreground">({service.reviewCount} reviews)</span>
                      </div>

                      {/* Pricing */}
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-3xl font-bold text-primary">{service.price}</span>
                        {service.originalPrice && (
                          <>
                            <span className="text-xl text-muted-foreground line-through">{service.originalPrice}</span>
                            <Badge variant="destructive" className="text-xs">
                              {service.discount}% OFF
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex gap-3">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setIsLiked(!isLiked)}
                            className={isLiked ? 'text-red-500 border-red-200' : ''}
                          >
                            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{isLiked ? 'Remove from wishlist' : 'Add to wishlist'}</p>
                        </TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="icon">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Share this service</p>
                        </TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Quick preview</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Tabs Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-4 mb-8">
                    <TabsTrigger value="overview" className="flex items-center gap-2">
                      <Info className="h-4 w-4" />
                      Overview
                    </TabsTrigger>
                    <TabsTrigger value="details" className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Details
                    </TabsTrigger>
                    <TabsTrigger value="reviews" className="flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      Reviews
                    </TabsTrigger>
                    <TabsTrigger value="faq" className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      FAQ
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6">
                    <Card className="p-6">
                      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-success" />
                        What's Included
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {service.includes.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                          >
                            <item.icon className="h-5 w-5 text-primary" />
                            <span className="font-medium">{item.text}</span>
                          </motion.div>
                        ))}
                      </div>
                    </Card>

                    <Card className="p-6">
                      <h3 className="text-xl font-semibold mb-4">Service Features</h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2 className="h-4 w-4 text-success mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </Card>
                  </TabsContent>

                  <TabsContent value="details" className="space-y-6">
                    <Card className="p-6">
                      <h3 className="text-xl font-semibold mb-4">Specifications</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(service.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                            <span className="font-medium text-muted-foreground">{key}:</span>
                            <span className="font-semibold">{value}</span>
                          </div>
                        ))}
                      </div>
                    </Card>

                    <Card className="p-6">
                      <h3 className="text-xl font-semibold mb-4">Delivery Options</h3>
                      <div className="space-y-3">
                        {service.deliveryOptions.map((option, index) => (
                          <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                            <div>
                              <span className="font-semibold">{option.type}</span>
                              <p className="text-sm text-muted-foreground">{option.time}</p>
                            </div>
                            <Badge variant={option.price === "Free" ? "success" : "secondary"}>
                              {option.price}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </TabsContent>

                  <TabsContent value="reviews" className="space-y-6">
                    <Card className="p-6">
                      <h3 className="text-xl font-semibold mb-6">Customer Reviews</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {assignmentTestimonials.length > 0 ? assignmentTestimonials.map((t, i) => (
                          <TestimonialCard key={i} {...t} />
                        )) : testimonials.slice(0, 4).map((t, i) => (
                          <TestimonialCard key={i} {...t} />
                        ))}
                      </div>
                    </Card>
                  </TabsContent>

                  <TabsContent value="faq" className="space-y-6">
                    <Card className="p-6">
                      <h3 className="text-xl font-semibold mb-6">Frequently Asked Questions</h3>
                      <Accordion type="single" collapsible className="w-full">
                        {service.faqs.map((faq, i) => (
                          <AccordionItem value={faq.q} key={i}>
                            <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </Card>
                  </TabsContent>
                </Tabs>
              </motion.div>
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:col-span-1">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="sticky top-8 space-y-6"
              >
                {/* Order Form */}
                <Card className="p-6 border-primary/20 shadow-lg">
                  <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5 text-primary" />
                    Place Your Order
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Quantity Selector */}
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <div className="flex items-center gap-2 mt-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                          -
                        </Button>
                        <Input 
                          id="quantity"
                          type="number" 
                          value={quantity} 
                          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                          className="text-center"
                        />
                        <Button 
                          variant="outline" 
                          size="icon" 
                          onClick={() => setQuantity(quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    {/* Delivery Option */}
                    <div>
                      <Label htmlFor="delivery">Delivery Option</Label>
                      <Select value={deliveryOption} onValueChange={setDeliveryOption}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select delivery option" />
                        </SelectTrigger>
                        <SelectContent>
                          {service.deliveryOptions.map((option) => (
                            <SelectItem key={option.type.toLowerCase()} value={option.type.toLowerCase()}>
                              {option.type} - {option.time} ({option.price})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Special Requirements */}
                    <div>
                      <Label htmlFor="notes">Special Requirements (Optional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Any specific requirements or notes..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-2"
                        rows={3}
                      />
                    </div>

                    <Separator />

                    {/* Price Summary */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Service Price:</span>
                        <span>{service.price}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Quantity:</span>
                        <span>x{quantity}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Delivery:</span>
                        <span>{service.deliveryOptions.find(o => o.type.toLowerCase() === deliveryOption)?.price || "Free"}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total:</span>
                        <span className="text-primary">{service.price}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <Dialog open={showOrderForm} onOpenChange={setShowOrderForm}>
                        <DialogTrigger asChild>
                          <Button className="w-full" size="lg">
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Order Now
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>Complete Your Order</DialogTitle>
                            <DialogDescription>
                              Fill in your details to place the order.
                            </DialogDescription>
                          </DialogHeader>
                          {/* Order form content would go here */}
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="name">Full Name</Label>
                              <Input id="name" placeholder="Enter your full name" />
                            </div>
                            <div>
                              <Label htmlFor="email">Email</Label>
                              <Input id="email" type="email" placeholder="Enter your email" />
                            </div>
                            <div>
                              <Label htmlFor="phone">Phone</Label>
                              <Input id="phone" placeholder="Enter your phone number" />
                            </div>
                            <Button className="w-full" onClick={() => setShowOrderForm(false)}>
                              <CheckCircle2 className="mr-2 h-4 w-4" />
                              Confirm Order
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm">
                          <MessageCircle className="mr-2 h-4 w-4" />
                          Chat
                        </Button>
                        <Button variant="outline" size="sm">
                          <Phone className="mr-2 h-4 w-4" />
                          Call
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Seller Info */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Service Provider
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/placeholder-avatar.jpg" />
                        <AvatarFallback>DP</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{service.seller.name}</p>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-warning fill-current" />
                          <span className="text-xs text-muted-foreground">{service.seller.rating} rating</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Orders Completed:</span>
                        <span className="font-medium">{service.seller.completedOrders}+</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Response Time:</span>
                        <span className="font-medium">{service.seller.responseTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Member Since:</span>
                        <span className="font-medium">{service.seller.memberSince}</span>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Trust Indicators */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Why Choose Us
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-success" />
                      <span className="text-sm">100% Money Back Guarantee</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="h-5 w-5 text-primary" />
                      <span className="text-sm">Secure Payment Processing</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Headphones className="h-5 w-5 text-accent" />
                      <span className="text-sm">24/7 Customer Support</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-warning" />
                      <span className="text-sm">Quality Assurance</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Back to Services */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 text-center"
          >
            <Link to="/services">
              <Button variant="outline" className="rounded-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to All Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default ServiceDetails; 