import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Mail, Send, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { newsletterSchema, NewsletterData } from "@/lib/validations";
import { subscribeToNewsletter } from "@/api/contactApi";

interface NewsletterSubscriptionProps {
  title?: string;
  description?: string;
  className?: string;
  variant?: "default" | "compact" | "inline";
}

const NewsletterSubscription: React.FC<NewsletterSubscriptionProps> = ({
  title = "Stay Updated",
  description = "Subscribe to our newsletter for the latest insights, tips, and updates on digital marketing and web development.",
  className = "",
  variant = "default",
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterData) => {
    setIsSubmitting(true);
    
    try {
      const response = await subscribeToNewsletter(data);
      
      if (response.success) {
        toast.success(response.message, {
          description: "You'll receive our latest updates and insights!",
          duration: 5000,
        });
        setIsSubscribed(true);
        reset();
      } else {
        if (response.error === 'duplicate_email') {
          toast.info(response.message, {
            description: "You're already part of our community!",
            duration: 4000,
          });
        } else {
          toast.error(response.message, {
            description: response.error || "Please try again later.",
            duration: 4000,
          });
        }
      }
    } catch (error) {
      toast.error("Something went wrong", {
        description: "Please try again later.",
        duration: 4000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Compact variant for footers or sidebars
  if (variant === "compact") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`space-y-4 ${className}`}
      >
        <div>
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        
        {isSubscribed ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 text-green-600 dark:text-green-400"
          >
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm font-medium">Thanks for subscribing!</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div className="space-y-2">
              <Input
                placeholder="Your first name"
                {...register("firstName")}
                className={errors.firstName ? "border-destructive" : ""}
              />
              {errors.firstName && (
                <p className="text-xs text-destructive">{errors.firstName.message}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Your email address"
                {...register("email")}
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
            
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full"
              size="sm"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                  Subscribing...
                </>
              ) : (
                <>
                  <Mail className="mr-2 h-3 w-3" />
                  Subscribe
                </>
              )}
            </Button>
          </form>
        )}
      </motion.div>
    );
  }

  // Inline variant for integration into other components
  if (variant === "inline") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`${className}`}
      >
        {isSubscribed ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 text-green-600 dark:text-green-400 justify-center py-4"
          >
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">Thanks for subscribing!</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1">
              <Input
                placeholder="First name"
                {...register("firstName")}
                className={errors.firstName ? "border-destructive" : ""}
              />
            </div>
            <div className="flex-1">
              <Input
                type="email"
                placeholder="Email address"
                {...register("email")}
                className={errors.email ? "border-destructive" : ""}
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Subscribe
                </>
              )}
            </Button>
          </form>
        )}
        
        {(errors.firstName || errors.email) && (
          <div className="mt-2 text-sm text-destructive">
            {errors.firstName?.message || errors.email?.message}
          </div>
        )}
      </motion.div>
    );
  }

  // Default card variant
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <Card className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        
        <CardHeader className="relative">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">{title}</CardTitle>
              <CardDescription className="text-base mt-1">
                {description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative">
          {isSubscribed ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="text-center py-8"
            >
              <CheckCircle className="h-16 w-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Welcome to our community!</h3>
              <p className="text-muted-foreground">
                You'll receive our latest insights and updates directly in your inbox.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="newsletter-firstName">First Name *</Label>
                  <Input
                    id="newsletter-firstName"
                    placeholder="John"
                    {...register("firstName")}
                    className={errors.firstName ? "border-destructive" : ""}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-destructive">{errors.firstName.message}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="newsletter-email">Email Address *</Label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    placeholder="john@example.com"
                    {...register("email")}
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Subscribe to Newsletter
                  </>
                )}
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default NewsletterSubscription;
