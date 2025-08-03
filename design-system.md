# Design System Documentation

A comprehensive design system for modern web applications built with Tailwind CSS and TypeScript.

## 🎨 Color Palette

### Primary Brand Colors
Our primary color palette uses a sophisticated pink theme with excellent contrast ratios and accessibility.

| Color | HSL | Hex | Usage |
|-------|-----|-----|-------|
| Primary-50 | `328 100% 96%` | `#FDF2F8` | Very light backgrounds |
| Primary-100 | `326 78% 90%` | `#FCE7F3` | Light backgrounds, hover states |
| Primary-200 | `326 85% 81%` | `#FBCFE8` | Subtle accents |
| Primary-300 | `327 87% 70%` | `#F9A8D4` | Muted components |
| Primary-400 | `329 86% 59%` | `#F472B6` | Secondary actions |
| Primary-500 | `330 81% 52%` | `#EC4899` | Primary actions |
| **Primary-600** | `333 71% 51%` | `#DB2777` | **Main brand color** |
| Primary-700 | `335 78% 42%` | `#BE185D` | Hover states |
| Primary-800 | `336 84% 35%` | `#9D174D` | Active states |
| Primary-900 | `336 69% 30%` | `#831843` | High contrast text |

### Neutral Scale
A carefully crafted neutral palette for text, borders, and surfaces.

| Color | HSL | Hex | Usage |
|-------|-----|-----|-------|
| Neutral-50 | `0 0% 98%` | `#FAFAFA` | Light backgrounds |
| Neutral-100 | `220 14% 96%` | `#F4F4F5` | Card backgrounds |
| Neutral-200 | `220 13% 91%` | `#E4E4E7` | Borders, dividers |
| Neutral-300 | `220 9% 81%` | `#C7C7CD` | Strong borders |
| Neutral-400 | `220 9% 66%` | `#A1A1AA` | Placeholder text |
| Neutral-500 | `220 9% 46%` | `#737373` | Muted text |
| Neutral-600 | `220 14% 32%` | `#4A4A52` | Body text |
| Neutral-700 | `220 17% 26%` | `#37373F` | Headings |
| Neutral-800 | `222 22% 17%` | `#252529` | Dark text |
| Neutral-900 | `222.2 84% 4.9%` | `#0A0A0B` | Highest contrast |

### Semantic Colors
Consistent colors for communicating state and feedback.

#### Success (Green)
- **Success-50**: `138 76% 97%` (#F0FDF4) - Light backgrounds
- **Success-100**: `141 84% 93%` (#DCFCE7) - Subtle backgrounds
- **Success-500**: `142 76% 36%` (#16A34A) - Primary success
- **Success-600**: `142 72% 29%` (#15803D) - Success hover

#### Warning (Yellow)
- **Warning-50**: `55 92% 95%` (#FEFCE8) - Light backgrounds
- **Warning-100**: `55 91% 88%` (#FEF3C7) - Subtle backgrounds
- **Warning-500**: `45 93% 47%` (#EAB308) - Primary warning
- **Warning-600**: `43 96% 56%` (#CA8A04) - Warning hover

#### Error (Red)
- **Error-50**: `0 86% 97%` (#FEF2F2) - Light backgrounds
- **Error-100**: `0 93% 94%` (#FEE2E2) - Subtle backgrounds
- **Error-500**: `0 84% 60%` (#EF4444) - Primary error
- **Error-600**: `0 72% 51%` (#DC2626) - Error hover

#### Info (Blue)
- **Info-50**: `214 100% 97%` (#EFF6FF) - Light backgrounds
- **Info-100**: `214 95% 93%` (#DBEAFE) - Subtle backgrounds
- **Info-500**: `217 91% 60%` (#3B82F6) - Primary info
- **Info-600**: `221 83% 53%` (#2563EB) - Info hover

### Accent Colors
- **Accent Purple**: `262 83% 58%` (#8B5CF6)
- **Accent Blue**: `217 91% 60%` (#3B82F6)
- **Accent Teal**: `173 80% 40%` (#14B8A6)

## 📝 Typography

### Font Stack
We use a modern font stack optimized for readability and performance:

```css
/* Display Font (Headlines, Hero sections) */
font-family: 'Poppins', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif';

/* Body Font (UI, body text) */
font-family: 'Inter', 'Poppins', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif';

/* Monospace (Code, data) */
font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', 'Courier New', 'monospace';
```

### Font Weights
| Weight | Value | Usage |
|--------|-------|-------|
| Thin | 100 | Decorative text |
| ExtraLight | 200 | Large display text |
| Light | 300 | Subtle text |
| Normal | 400 | Body text |
| Medium | 500 | Emphasized text |
| Semibold | 600 | Subheadings |
| Bold | 700 | Headings |
| ExtraBold | 800 | Strong emphasis |
| Black | 900 | Maximum impact |

### Type Scale
| Size | rem | px | Line Height | Usage |
|------|-----|----|-----------|---------|
| xs | 0.75rem | 12px | 1rem | Captions, labels |
| sm | 0.875rem | 14px | 1.25rem | Small text |
| base | 1rem | 16px | 1.5rem | Body text |
| lg | 1.125rem | 18px | 1.75rem | Large body |
| xl | 1.25rem | 20px | 1.75rem | Small headings |
| 2xl | 1.5rem | 24px | 2rem | Headings |
| 3xl | 1.875rem | 30px | 2.25rem | Large headings |
| 4xl | 2.25rem | 36px | 2.5rem | Display text |
| 5xl | 3rem | 48px | 1 | Hero text |

### Typography Utilities
```css
.text-display  /* Poppins, bold, tight tracking */
.text-body     /* Inter font family */
.text-gradient /* Primary gradient text */
.text-gradient-accent /* Accent gradient text */
```

## 🎨 Gradients

Beautiful gradients for modern UI elements:

### Primary Gradients
```css
/* Primary Brand Gradient */
--gradient-primary: linear-gradient(135deg, hsl(330 81% 52%) 0%, hsl(333 71% 51%) 50%, hsl(335 78% 42%) 100%);

/* Hero Section Gradient */
--gradient-hero: linear-gradient(135deg, hsl(330 81% 52%) 0%, hsl(262 83% 58%) 50%, hsl(217 91% 60%) 100%);

/* Accent Gradient */
--gradient-accent: linear-gradient(135deg, hsl(262 83% 58%) 0%, hsl(217 91% 60%) 100%);
```

### Utility Gradients
```css
/* Card Gradient */
--gradient-card: linear-gradient(145deg, hsl(0 0% 100%) 0%, hsl(220 14% 98%) 100%);

/* Feature Gradient */
--gradient-feature: linear-gradient(145deg, hsl(328 100% 96%) 0%, hsl(326 78% 90%) 100%);

/* Glass Effect */
--gradient-glass: linear-gradient(145deg, hsl(0 0% 100% / 0.1) 0%, hsl(0 0% 100% / 0.05) 100%);
```

## 🔵 Elevation System (Shadows)

A cohesive shadow system for depth and hierarchy:

| Level | CSS Variable | Value | Usage |
|-------|-------------|-------|-------|
| **XS** | `--shadow-xs` | `0 1px 2px 0 hsl(0 0% 0% / 0.05)` | Subtle borders |
| **SM** | `--shadow-sm` | `0 1px 3px 0 hsl(0 0% 0% / 0.1), 0 1px 2px -1px hsl(0 0% 0% / 0.1)` | Cards, buttons |
| **MD** | `--shadow-md` | `0 4px 6px -1px hsl(0 0% 0% / 0.1), 0 2px 4px -2px hsl(0 0% 0% / 0.1)` | Dropdowns |
| **LG** | `--shadow-lg` | `0 10px 15px -3px hsl(0 0% 0% / 0.1), 0 4px 6px -4px hsl(0 0% 0% / 0.1)` | Modals |
| **XL** | `--shadow-xl` | `0 20px 25px -5px hsl(0 0% 0% / 0.1), 0 8px 10px -6px hsl(0 0% 0% / 0.1)` | Large elements |
| **2XL** | `--shadow-2xl` | `0 25px 50px -12px hsl(0 0% 0% / 0.25)` | Maximum depth |

### Branded Shadows
```css
/* Primary Shadow */
--shadow-primary: 0 4px 14px -2px hsl(var(--primary) / 0.2);

/* Primary Large Shadow */
--shadow-primary-lg: 0 10px 30px -5px hsl(var(--primary) / 0.25);
```

## 📐 Border Radius Scale

Consistent border radius for modern, cohesive interfaces:

| Size | Value | Usage |
|------|-------|-------|
| **XS** | `4px` | Small elements, tags |
| **SM** | `6px` | Buttons, inputs |
| **MD** | `8px` | Cards, panels |
| **LG** | `12px` | Large cards (default) |
| **XL** | `16px` | Prominent elements |
| **2XL** | `24px` | Hero sections |
| **Full** | `9999px` | Pills, badges |

## 🏗️ Spacing Scale

A harmonious spacing system based on 4px increments:

| Token | Value | rem | Usage |
|-------|-------|-----|-------|
| `0.5` | 2px | 0.125rem | Fine adjustments |
| `1` | 4px | 0.25rem | Small gaps |
| `2` | 8px | 0.5rem | Compact spacing |
| `3` | 12px | 0.75rem | Standard spacing |
| `4` | 16px | 1rem | Base spacing |
| `6` | 24px | 1.5rem | Medium spacing |
| `8` | 32px | 2rem | Large spacing |
| `12` | 48px | 3rem | Section spacing |
| `16` | 64px | 4rem | Major spacing |
| `24` | 96px | 6rem | Layout spacing |

## 🎭 Motion & Transitions

### Timing Functions
```css
/* Smooth - General purpose */
.ease-smooth { transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }

/* Spring - Playful interactions */
.ease-spring { transition-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1.275); }

/* Bounce - Attention-grabbing */
.ease-bounce { transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55); }

/* Subtle - Minimal motion */
.ease-subtle { transition-timing-function: cubic-bezier(0.645, 0.045, 0.355, 1); }
```

### Duration Scale
| Duration | Usage |
|----------|-------|
| `75ms` | Micro-interactions |
| `150ms` | Quick transitions |
| `200ms` | Standard transitions |
| `300ms` | Moderate transitions |
| `500ms` | Slower transitions |
| `700ms` | Complex animations |

### Motion Utilities
```css
.motion-smooth  /* 300ms smooth transition */
.motion-spring  /* 300ms spring transition */
.motion-bounce  /* 300ms bounce transition */
.motion-subtle  /* 300ms subtle transition */
```

## 🧩 Component System

### Cards
```css
.card-base         /* Basic card with border */
.card-elevated     /* Card with shadow */
.card-interactive  /* Hover effects, transitions */
.card-enhanced     /* Gradient background, blur */
.card-glass        /* Glass morphism effect */
```

### Buttons
```css
.btn-base       /* Base button styles */
.btn-primary    /* Primary brand button */
.btn-secondary  /* Secondary button */
.btn-ghost      /* Minimal button */
.btn-enhanced   /* Enhanced with shimmer effect */
```

### Surfaces
```css
.surface-base     /* Basic surface */
.surface-elevated /* With shadow */
.surface-floating /* High elevation */
```

### Status Components
```css
.status-success  /* Success state styling */
.status-warning  /* Warning state styling */
.status-error    /* Error state styling */
.status-info     /* Info state styling */
```

## 🎨 Glass Effects

Modern glass morphism effects:

```css
.glass-effect  /* Standard glass effect */
.glass-strong  /* More pronounced effect */
.glass-subtle  /* Minimal glass effect */
```

## ♿ Accessibility

### Focus States
```css
.focus-ring       /* Standard focus ring */
.focus-ring-inset /* Inset focus ring */
```

### Color Contrast
All color combinations meet WCAG 2.1 AA standards:
- Primary colors on white backgrounds: ✅ AA compliant
- Semantic colors with appropriate contrast ratios
- Focus indicators with sufficient visibility

## 📱 Responsive Design

The design system is fully responsive with container padding that adapts:

```css
.container {
  padding: 1rem;     /* Default */
  padding: 2rem;     /* sm and up */
  padding: 4rem;     /* lg and up */
  padding: 5rem;     /* xl and up */
  padding: 6rem;     /* 2xl and up */
}
```

## 🚀 Usage Examples

### Typography
```tsx
<h1 className="text-display text-4xl text-primary">Hero Title</h1>
<p className="text-body text-lg text-neutral-600">Body paragraph</p>
<span className="text-gradient text-2xl font-bold">Gradient Text</span>
```

### Cards
```tsx
<div className="card-interactive p-6 space-y-4">
  <h3 className="text-display text-xl">Card Title</h3>
  <p className="text-body text-neutral-600">Card content</p>
</div>
```

### Buttons
```tsx
<button className="btn-primary px-6 py-3 text-base font-medium">
  Primary Action
</button>
<button className="btn-secondary px-6 py-3 text-base font-medium">
  Secondary Action
</button>
```

### Status Indicators
```tsx
<div className="status-success px-3 py-2 rounded-md text-sm font-medium">
  Success message
</div>
```

---

## 🔧 Development Notes

- All colors use HSL format for consistent theming
- CSS custom properties enable easy theme switching
- Tailwind config extends the default scale
- All components support dark mode (when implemented)
- Font loading is optimized with preconnect and display=swap

**Last Updated**: December 2024  
**Version**: 1.0.0
