import { z } from "zod";

// Contact form validation schema
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine((phone) => !phone || phone.length >= 10, {
      message: "Phone number must be at least 10 digits",
    }),
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(100, "Subject must be less than 100 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

// Inquiry modal validation schema
export const inquiryFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine((phone) => !phone || phone.length >= 10, {
      message: "Phone number must be at least 10 digits",
    }),
  service: z
    .string()
    .min(1, "Please select a service"),
  budget: z
    .enum(["under-1k", "1k-5k", "5k-10k", "10k-plus", "custom"], {
      required_error: "Please select a budget range",
    }),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message must be less than 500 characters"),
  timeline: z
    .enum(["asap", "1-month", "3-months", "6-months", "flexible"], {
      required_error: "Please select a timeline",
    }),
});

// Newsletter subscription validation schema
export const newsletterSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(30, "First name must be less than 30 characters"),
});

// Type exports
export type ContactFormData = z.infer<typeof contactFormSchema>;
export type InquiryFormData = z.infer<typeof inquiryFormSchema>;
export type NewsletterData = z.infer<typeof newsletterSchema>;
