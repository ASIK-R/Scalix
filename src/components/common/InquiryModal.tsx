import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { X, Send, Loader2, MessageSquare } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { inquiryFormSchema, InquiryFormData } from "@/lib/validations";
import { submitInquiryForm } from "@/api/contactApi";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName?: string;
}

const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose, serviceName }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      service: serviceName || "",
    },
  });

  const watchedBudget = watch("budget");
  const watchedTimeline = watch("timeline");

  const onSubmit = async (data: InquiryFormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await submitInquiryForm(data);
      
      if (response.success) {
        toast.success(response.message, {
          description: "We'll contact you within 2 business days!",
          duration: 5000,
        });
        reset();
        onClose();
      } else {
        toast.error(response.message, {
          description: response.error || "Please check your information and try again.",
          duration: 4000,
        });
      }
    } catch (error) {
      toast.error("Something went wrong", {
        description: "Please try again or contact us directly.",
        duration: 4000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const budgetOptions = [
    { value: "under-1k", label: "Under $1,000" },
    { value: "1k-5k", label: "$1,000 - $5,000" },
    { value: "5k-10k", label: "$5,000 - $10,000" },
    { value: "10k-plus", label: "$10,000+" },
    { value: "custom", label: "Let's discuss" },
  ];

  const timelineOptions = [
    { value: "asap", label: "ASAP" },
    { value: "1-month", label: "Within 1 month" },
    { value: "3-months", label: "Within 3 months" },
    { value: "6-months", label: "Within 6 months" },
    { value: "flexible", label: "Flexible timeline" },
  ];

  const serviceOptions = [
    "Web Development",
    "E-commerce",
    "Mobile App",
    "SEO Optimization",
    "Social Media Marketing",
    "Content Marketing",
    "Branding & Design",
    "Digital Strategy",
    "Custom Solution",
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <MessageSquare className="h-6 w-6 text-primary" />
            Service Inquiry
          </DialogTitle>
          <DialogDescription>
            Tell us about your project and we'll get back to you with a personalized proposal.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name and Email Row */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="inquiry-name">Full Name *</Label>
              <Input
                id="inquiry-name"
                placeholder="John Doe"
                {...register("name")}
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="inquiry-email">Email Address *</Label>
              <Input
                id="inquiry-email"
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

          {/* Phone and Service Row */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="inquiry-phone">Phone Number</Label>
              <Input
                id="inquiry-phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                {...register("phone")}
                className={errors.phone ? "border-destructive" : ""}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="inquiry-service">Service Needed *</Label>
              <Select 
                value={watch("service")} 
                onValueChange={(value) => setValue("service", value)}
              >
                <SelectTrigger className={errors.service ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service && (
                <p className="text-sm text-destructive">{errors.service.message}</p>
              )}
            </div>
          </div>

          {/* Budget and Timeline Row */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="inquiry-budget">Budget Range *</Label>
              <Select 
                value={watchedBudget} 
                onValueChange={(value) => setValue("budget", value as "under-1k" | "1k-5k" | "5k-10k" | "10k-plus" | "custom")}
              >
                <SelectTrigger className={errors.budget ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  {budgetOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.budget && (
                <p className="text-sm text-destructive">{errors.budget.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="inquiry-timeline">Timeline *</Label>
              <Select 
                value={watchedTimeline} 
                onValueChange={(value) => setValue("timeline", value as "asap" | "1-month" | "3-months" | "6-months" | "flexible")}
              >
                <SelectTrigger className={errors.timeline ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
                <SelectContent>
                  {timelineOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.timeline && (
                <p className="text-sm text-destructive">{errors.timeline.message}</p>
              )}
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="inquiry-message">Project Details *</Label>
            <Textarea
              id="inquiry-message"
              placeholder="Tell us about your project requirements, goals, and any specific features you need..."
              rows={4}
              {...register("message")}
              className={errors.message ? "border-destructive" : ""}
            />
            {errors.message && (
              <p className="text-sm text-destructive">{errors.message.message}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="order-2 sm:order-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="order-1 sm:order-2 flex-1"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Submit Inquiry
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default InquiryModal;
