# Common Components Library

A collection of reusable, atomic React components built with TypeScript, Tailwind CSS, and modern libraries.

## Components Overview

### 🏷️ SectionHeader
A standardized section header with eyebrow text, title, and subtitle.

**Props:**
- `eyebrow?: string` - Small text above the title
- `title: string` - Main heading text (required)
- `subtitle?: string` - Description text below the title

**Usage:**
```tsx
<SectionHeader
  eyebrow="About Us"
  title="We Build Amazing Products"
  subtitle="Creating digital experiences that matter"
/>
```

### 🔢 AnimatedCounter
An animated counter that uses IntersectionObserver and Framer Motion for smooth counting animations.

**Props:**
- `endValue: number` - Target number to count to
- `duration?: number` - Animation duration in seconds (default: 2)
- `delay?: number` - Delay before animation starts (default: 0)
- `prefix?: string` - Text/symbol before the number
- `suffix?: string` - Text/symbol after the number
- `className?: string` - Additional CSS classes

**Usage:**
```tsx
<AnimatedCounter
  endValue={1000}
  suffix="+"
  prefix="$"
  duration={2.5}
  className="text-3xl font-bold"
/>
```

### 💬 TestimonialCarousel
A responsive carousel for displaying testimonials using Swiper.

**Props:**
- `testimonials: Testimonial[]` - Array of testimonial objects
- `autoplay?: boolean` - Enable autoplay (default: true)
- `showNavigation?: boolean` - Show navigation arrows (default: true)
- `showPagination?: boolean` - Show pagination dots (default: true)
- `slidesPerView?: number` - Number of slides visible (default: 1)
- `spaceBetween?: number` - Space between slides in px (default: 30)

**Testimonial Type:**
```tsx
type Testimonial = {
  id: string | number;
  name: string;
  role?: string;
  company?: string;
  content: string;
  avatar?: string;
  rating?: number;
}
```

**Usage:**
```tsx
<TestimonialCarousel
  testimonials={testimonials}
  slidesPerView={2}
  autoplay={true}
/>
```

### 🎴 ServiceCard
A card component for services with 3D hover effects and animations.

**Props:**
- `title: string` - Service title
- `price: string` - Service price
- `image: string` - Service image URL
- `tags: string[]` - Array of service tags
- `description?: string` - Service description
- `buttonText?: string` - CTA button text (default: "Learn More")
- `onButtonClick?: () => void` - Button click handler

**Usage:**
```tsx
<ServiceCard
  title="Web Development"
  price="$2,999"
  image="/service-image.jpg"
  tags={["React", "TypeScript", "Tailwind"]}
  description="Complete web application development"
  onButtonClick={() => console.log('Service selected')}
/>
```

### ❓ FAQAccordion
An accessible FAQ accordion built with Radix UI.

**Props:**
- `items: FAQItem[]` - Array of FAQ items
- `allowMultiple?: boolean` - Allow multiple items to be open (default: false)
- `className?: string` - Additional CSS classes

**FAQItem Type:**
```tsx
type FAQItem = {
  id: string;
  question: string;
  answer: string;
}
```

**Usage:**
```tsx
<FAQAccordion
  items={faqItems}
  allowMultiple={false}
/>
```

### 🏷️ Badge
A versatile badge component with multiple variants and sizes.

**Variants:** `default`, `secondary`, `destructive`, `outline`, `success`, `warning`, `info`
**Sizes:** `sm`, `default`, `lg`

**Usage:**
```tsx
<Badge variant="success" size="lg">
  Completed
</Badge>
```

### ⏳ Skeleton
Loading skeleton components for various UI elements.

**Components:**
- `Skeleton` - Basic skeleton
- `SkeletonText` - Text line skeletons
- `SkeletonCard` - Card skeleton
- `SkeletonAvatar` - Avatar skeleton
- `SkeletonButton` - Button skeleton

**Usage:**
```tsx
<SkeletonCard />
<SkeletonText lines={3} />
<SkeletonAvatar size="lg" />
```

### ❌ ErrorFallback & ErrorBoundary
Error handling components for graceful error states.

**ErrorFallback Props:**
- `error?: Error` - Error object
- `resetError?: () => void` - Function to reset error state
- `title?: string` - Error title
- `description?: string` - Error description
- `showRetry?: boolean` - Show retry button

**Usage:**
```tsx
<ErrorBoundary fallback={ErrorFallback}>
  <YourComponent />
</ErrorBoundary>

<ErrorFallback
  title="Something went wrong"
  description="Please try again later"
  showRetry={true}
/>
```

### 🪟 Modal
A flexible modal dialog built with Radix UI Dialog.

**Props:**
- `open?: boolean` - Control modal visibility
- `onOpenChange?: (open: boolean) => void` - Open state change handler
- `title?: string` - Modal title
- `description?: string` - Modal description
- `children: React.ReactNode` - Modal content
- `trigger?: React.ReactNode` - Trigger element
- `footer?: React.ReactNode` - Modal footer content
- `size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'` - Modal size

**Usage:**
```tsx
<Modal
  title="Confirm Action"
  description="Are you sure you want to proceed?"
  footer={
    <>
      <ModalButton variant="outline">Cancel</ModalButton>
      <ModalButton>Confirm</ModalButton>
    </>
  }
>
  <p>Modal content goes here</p>
</Modal>
```

### 🍞 Toast
Toast notifications using react-toastify with a custom hook.

**useToast Hook Methods:**
- `showToast(message, options?)` - Generic toast
- `showSuccess(message, options?)` - Success toast
- `showError(message, options?)` - Error toast
- `showInfo(message, options?)` - Info toast
- `showWarning(message, options?)` - Warning toast

**Usage:**
```tsx
// Add Toast component to your app root
<Toast />

// Use the hook in components
const { showSuccess, showError } = useToast();

showSuccess("Operation completed successfully!");
showError("Something went wrong!");
```

## Installation & Setup

1. **Install required dependencies:**
```bash
npm install framer-motion swiper react-toastify @radix-ui/react-accordion @radix-ui/react-dialog class-variance-authority clsx tailwind-merge lucide-react
```

2. **Import components:**
```tsx
import {
  SectionHeader,
  AnimatedCounter,
  TestimonialCarousel,
  ServiceCard,
  FAQAccordion,
  Badge,
  Skeleton,
  ErrorFallback,
  Modal,
  Toast,
  useToast
} from '@/components/common';
```

3. **Add Toast to your app root:**
```tsx
import { Toast } from '@/components/common';

function App() {
  return (
    <div>
      <YourAppContent />
      <Toast />
    </div>
  );
}
```

## Styling

All components use Tailwind CSS classes and CSS custom properties for theming. The components are designed to work with your existing design system and can be easily customized.

## Accessibility

- All components follow WAI-ARIA guidelines
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- Semantic HTML structure

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- React 18+
- TypeScript support included
