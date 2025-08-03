import React, { useState } from "react";
import {
  SectionHeader,
  AnimatedCounter,
  TestimonialCarousel,
  ServiceCard,
  FAQAccordion,
  Badge,
  Skeleton,
  SkeletonCard,
  ErrorFallback,
  Modal,
  ModalButton,
  Toast,
  useToast,
} from "./index";

// Example data
const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "CEO",
    company: "Tech Corp",
    content: "This service has transformed our business completely. Highly recommended!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Marketing Director",
    company: "Growth Inc",
    content: "Amazing results and excellent customer support. We're very satisfied.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5c5?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Mike Johnson",
    role: "CTO",
    company: "Innovation Labs", 
    content: "The technical implementation is flawless. Great attention to detail.",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  },
];

const faqItems = [
  {
    id: "1",
    question: "What is included in your service?",
    answer: "Our service includes comprehensive support, regular updates, and 24/7 monitoring to ensure optimal performance.",
  },
  {
    id: "2", 
    question: "How long does implementation take?",
    answer: "Implementation typically takes 2-4 weeks depending on the complexity of your requirements and current setup.",
  },
  {
    id: "3",
    question: "Do you offer support after launch?",
    answer: "Yes, we provide ongoing support and maintenance packages to ensure your solution continues to perform optimally.",
  },
];

const ComponentExamples: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { showSuccess, showError, showInfo } = useToast();

  return (
    <div className="p-8 space-y-12 max-w-6xl mx-auto">
      <Toast />
      
      {/* Section Header */}
      <div>
        <SectionHeader
          eyebrow="Components Library"
          title="Reusable Components Showcase"
          subtitle="A collection of beautiful, accessible, and customizable React components"
        />
      </div>

      {/* Animated Counter */}
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Animated Counter</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <AnimatedCounter
              endValue={1000}
              suffix="+"
              className="text-3xl font-bold text-primary"
            />
            <p className="text-muted-foreground mt-2">Happy Clients</p>
          </div>
          <div className="text-center">
            <AnimatedCounter
              endValue={50}
              suffix="M"
              prefix="$"
              className="text-3xl font-bold text-success"
              delay={0.2}
            />
            <p className="text-muted-foreground mt-2">Revenue Generated</p>
          </div>
          <div className="text-center">
            <AnimatedCounter
              endValue={99}
              suffix="%"
              className="text-3xl font-bold text-info"
              delay={0.4}
            />
            <p className="text-muted-foreground mt-2">Client Satisfaction</p>
          </div>
        </div>
      </div>

      {/* Service Card */}
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Service Card with 3D Hover</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard
            title="Web Development"
            price="$2,999"
            image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop"
            tags={["React", "TypeScript", "Tailwind"]}
            description="Complete web application development with modern technologies"
            onButtonClick={() => showInfo("Service card clicked!")}
          />
          <ServiceCard
            title="Mobile App"
            price="$4,999"
            image="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop"
            tags={["React Native", "iOS", "Android"]}
            description="Cross-platform mobile application development"
            onButtonClick={() => showInfo("Mobile app service selected!")}
          />
        </div>
      </div>

      {/* Testimonial Carousel */}
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Testimonial Carousel</h3>
        <TestimonialCarousel testimonials={testimonials} />
      </div>

      {/* FAQ Accordion */}
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">FAQ Accordion</h3>
        <FAQAccordion items={faqItems} />
      </div>

      {/* Badges */}
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Badges</h3>
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="destructive">Error</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </div>

      {/* Skeletons */}
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Loading Skeletons</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium mb-2">Card Skeleton</h4>
            <SkeletonCard />
          </div>
          <div>
            <h4 className="text-sm font-medium mb-2">Various Skeletons</h4>
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-8 w-24" />
              <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[200px]" />
                  <Skeleton className="h-4 w-[160px]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal and Toast Examples */}
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Modal and Toast Examples</h3>
        <div className="space-x-4">
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Open Modal
          </button>
          <button
            onClick={() => showSuccess("Success message!")}
            className="px-4 py-2 bg-success text-success-foreground rounded-md hover:bg-success/90"
          >
            Show Success Toast
          </button>
          <button
            onClick={() => showError("Error message!")}
            className="px-4 py-2 bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90"
          >
            Show Error Toast
          </button>
        </div>

        <Modal
          open={modalOpen}
          onOpenChange={setModalOpen}
          title="Example Modal"
          description="This is an example modal dialog using Radix UI."
          footer={
            <>
              <ModalButton variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </ModalButton>
              <ModalButton onClick={() => setModalOpen(false)}>
                Confirm
              </ModalButton>
            </>
          }
        >
          <p className="text-muted-foreground">
            This is the modal content. You can put any content here including forms,
            images, or other components.
          </p>
        </Modal>
      </div>

      {/* Error Fallback */}
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Error Fallback</h3>
        <ErrorFallback
          title="Example Error State"
          description="This is how errors are displayed to users"
          showRetry={false}
        />
      </div>
    </div>
  );
};

export default ComponentExamples;
