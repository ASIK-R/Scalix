import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: {
				DEFAULT: '1rem',
				sm: '2rem',
				lg: '4rem',
				xl: '5rem',
				'2xl': '6rem',
			},
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			/* === TYPOGRAPHY === */
			fontFamily: {
				// Display font for headings and hero sections
				display: ['Poppins', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
				// Body font for regular text and UI
				body: ['Inter', 'Poppins', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
				// Default sans-serif stack
				sans: ['Inter', 'Poppins', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
				// Monospace for code
				mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', 'Courier New', 'monospace'],
			},
			fontSize: {
				'xs': ['0.75rem', { lineHeight: '1rem' }],
				'sm': ['0.875rem', { lineHeight: '1.25rem' }],
				'base': ['1rem', { lineHeight: '1.5rem' }],
				'lg': ['1.125rem', { lineHeight: '1.75rem' }],
				'xl': ['1.25rem', { lineHeight: '1.75rem' }],
				'2xl': ['1.5rem', { lineHeight: '2rem' }],
				'3xl': ['1.875rem', { lineHeight: '2.25rem' }],
				'4xl': ['2.25rem', { lineHeight: '2.5rem' }],
				'5xl': ['3rem', { lineHeight: '1' }],
				'6xl': ['3.75rem', { lineHeight: '1' }],
				'7xl': ['4.5rem', { lineHeight: '1' }],
				'8xl': ['6rem', { lineHeight: '1' }],
				'9xl': ['8rem', { lineHeight: '1' }],
			},
			fontWeight: {
				thin: '100',
				extralight: '200',
				light: '300',
				normal: '400',
				medium: '500',
				semibold: '600',
				bold: '700',
				extrabold: '800',
				black: '900',
			},

			/* === COLORS === */
			colors: {
				// Core system colors
				border: 'hsl(var(--border))',
				'border-strong': 'hsl(var(--border-strong))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				surface: 'hsl(var(--surface))',
				'surface-variant': 'hsl(var(--surface-variant))',

				// Neutral color scale
				neutral: {
					50: 'hsl(var(--neutral-50))',
					100: 'hsl(var(--neutral-100))',
					200: 'hsl(var(--neutral-200))',
					300: 'hsl(var(--neutral-300))',
					400: 'hsl(var(--neutral-400))',
					500: 'hsl(var(--neutral-500))',
					600: 'hsl(var(--neutral-600))',
					700: 'hsl(var(--neutral-700))',
					800: 'hsl(var(--neutral-800))',
					900: 'hsl(var(--neutral-900))',
				},

				// Primary brand colors with full scale
				primary: {
					50: 'hsl(var(--primary-50))',
					100: 'hsl(var(--primary-100))',
					200: 'hsl(var(--primary-200))',
					300: 'hsl(var(--primary-300))',
					400: 'hsl(var(--primary-400))',
					500: 'hsl(var(--primary-500))',
					600: 'hsl(var(--primary-600))',
					700: 'hsl(var(--primary-700))',
					800: 'hsl(var(--primary-800))',
					900: 'hsl(var(--primary-900))',
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					hover: 'hsl(var(--primary-hover))',
					active: 'hsl(var(--primary-active))',
				},

				// Secondary colors
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
					hover: 'hsl(var(--secondary-hover))',
					active: 'hsl(var(--secondary-active))',
				},

				// Accent colors
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
					purple: 'hsl(var(--accent-purple))',
					blue: 'hsl(var(--accent-blue))',
					teal: 'hsl(var(--accent-teal))',
				},

				// Semantic colors with scales
				success: {
					50: 'hsl(var(--success-50))',
					100: 'hsl(var(--success-100))',
					500: 'hsl(var(--success-500))',
					600: 'hsl(var(--success-600))',
					DEFAULT: 'hsl(var(--success))',
					foreground: 'hsl(var(--success-foreground))',
				},

				warning: {
					50: 'hsl(var(--warning-50))',
					100: 'hsl(var(--warning-100))',
					500: 'hsl(var(--warning-500))',
					600: 'hsl(var(--warning-600))',
					DEFAULT: 'hsl(var(--warning))',
					foreground: 'hsl(var(--warning-foreground))',
				},

				error: {
					50: 'hsl(var(--error-50))',
					100: 'hsl(var(--error-100))',
					500: 'hsl(var(--error-500))',
					600: 'hsl(var(--error-600))',
					DEFAULT: 'hsl(var(--error-500))',
					foreground: 'hsl(var(--error-foreground))',
				},

				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},

				info: {
					50: 'hsl(var(--info-50))',
					100: 'hsl(var(--info-100))',
					500: 'hsl(var(--info-500))',
					600: 'hsl(var(--info-600))',
					DEFAULT: 'hsl(var(--info))',
					foreground: 'hsl(var(--info-foreground))',
				},

				// Muted colors
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},

				// Card colors
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
					variant: 'hsl(var(--card-variant))',
				},

				// Popover colors
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},

				// Sidebar colors
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))',
				},
			},

			/* === SPACING SCALE === */
			spacing: {
				'px': '1px',
				'0': '0px',
				'0.5': '0.125rem',   // 2px
				'1': '0.25rem',     // 4px
				'1.5': '0.375rem',  // 6px
				'2': '0.5rem',      // 8px
				'2.5': '0.625rem',  // 10px
				'3': '0.75rem',     // 12px
				'3.5': '0.875rem',  // 14px
				'4': '1rem',        // 16px
				'5': '1.25rem',     // 20px
				'6': '1.5rem',      // 24px
				'7': '1.75rem',     // 28px
				'8': '2rem',        // 32px
				'9': '2.25rem',     // 36px
				'10': '2.5rem',     // 40px
				'11': '2.75rem',    // 44px
				'12': '3rem',       // 48px
				'14': '3.5rem',     // 56px
				'16': '4rem',       // 64px
				'20': '5rem',       // 80px
				'24': '6rem',       // 96px
				'28': '7rem',       // 112px
				'32': '8rem',       // 128px
				'36': '9rem',       // 144px
				'40': '10rem',      // 160px
				'44': '11rem',      // 176px
				'48': '12rem',      // 192px
				'52': '13rem',      // 208px
				'56': '14rem',      // 224px
				'60': '15rem',      // 240px
				'64': '16rem',      // 256px
				'72': '18rem',      // 288px
				'80': '20rem',      // 320px
				'96': '24rem',      // 384px
				// Safe area insets for mobile devices
				'safe-top': 'env(safe-area-inset-top)',
				'safe-bottom': 'env(safe-area-inset-bottom)',
				'safe-left': 'env(safe-area-inset-left)',
				'safe-right': 'env(safe-area-inset-right)',
			},

			/* === BORDER RADIUS SCALE === */
			borderRadius: {
				none: '0px',
				xs: 'var(--radius-xs)',     // 4px
				sm: 'var(--radius-sm)',     // 6px
				md: 'var(--radius-md)',     // 8px
				lg: 'var(--radius-lg)',     // 12px
				xl: 'var(--radius-xl)',     // 16px
				'2xl': 'var(--radius-2xl)', // 24px
				full: 'var(--radius-full)', // 9999px
				// Legacy support
				DEFAULT: 'var(--radius)',
			},

			/* === GRADIENTS === */
			backgroundImage: {
				// New gradient system
				'gradient-primary': 'var(--gradient-primary)',
				'gradient-secondary': 'var(--gradient-secondary)',
				'gradient-accent': 'var(--gradient-accent)',
				'gradient-hero': 'var(--gradient-hero)',
				'gradient-card': 'var(--gradient-card)',
				'gradient-feature': 'var(--gradient-feature)',
				'gradient-glass': 'var(--gradient-glass)',
				
				// Legacy gradient support
				'pink-gradient': 'var(--pink-gradient)',
				'hero-gradient': 'var(--hero-gradient)',
				'feature-gradient': 'var(--feature-gradient)',
				'card-gradient': 'var(--card-gradient)',
			},

			/* === ELEVATION (SHADOWS) === */
			boxShadow: {
				// New elevation system
				xs: 'var(--shadow-xs)',
				sm: 'var(--shadow-sm)',
				md: 'var(--shadow-md)',
				lg: 'var(--shadow-lg)',
				xl: 'var(--shadow-xl)',
				'2xl': 'var(--shadow-2xl)',
				inner: 'var(--shadow-inner)',
				primary: 'var(--shadow-primary)',
				'primary-lg': 'var(--shadow-primary-lg)',
				
				// Legacy shadow support
				card: 'var(--card-shadow)',
				hover: 'var(--hover-shadow)',
				button: 'var(--button-shadow)',
				header: 'var(--header-shadow)',
				focus: 'var(--focus-shadow)',
				none: 'none',
			},

			/* === TRANSITIONS & MOTION === */
			transitionDuration: {
				'75': '75ms',
				'100': '100ms',
				'150': '150ms',
				'200': '200ms',
				'300': '300ms',
				'500': '500ms',
				'700': '700ms',
				'1000': '1000ms',
			},
			transitionTimingFunction: {
				'ease-spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
				'ease-smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
				'ease-bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
				'ease-subtle': 'cubic-bezier(0.645, 0.045, 0.355, 1)',
			},

			/* === ENHANCED KEYFRAMES === */
			keyframes: {
				// Accordion animations
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' },
				},
				
				// Enhanced animations
				'fade-in': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
				'fade-up': {
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'fade-down': {
					'0%': { opacity: '0', transform: 'translateY(-10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'slide-in-right': {
					'0%': { opacity: '0', transform: 'translateX(100%)' },
					'100%': { opacity: '1', transform: 'translateX(0)' },
				},
				'slide-in-left': {
					'0%': { opacity: '0', transform: 'translateX(-100%)' },
					'100%': { opacity: '1', transform: 'translateX(0)' },
				},
				'scale-in': {
					'0%': { opacity: '0', transform: 'scale(0.9)' },
					'100%': { opacity: '1', transform: 'scale(1)' },
				},
				'bounce-gentle': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-4px)' },
				},
				'pulse-glow': {
					'0%, 100%': { 
						opacity: '1',
						boxShadow: '0 0 0 0 hsl(var(--primary) / 0.4)'
					},
					'50%': { 
						opacity: '0.8',
						boxShadow: '0 0 0 10px hsl(var(--primary) / 0)'
					},
				},
				'shimmer': {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(100%)' },
				},
				// Mobile-specific keyframes
				'slide-up': {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'slide-down': {
					'0%': { opacity: '0', transform: 'translateY(-20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'bounce-in': {
					'0%': { opacity: '0', transform: 'scale(0.3)' },
					'50%': { opacity: '1', transform: 'scale(1.05)' },
					'70%': { transform: 'scale(0.9)' },
					'100%': { opacity: '1', transform: 'scale(1)' },
				},
			},

			/* === ENHANCED ANIMATIONS === */
			animation: {
				// Accordion animations
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				
				// Enhanced animations
				'fade-in': 'fade-in 0.5s ease-smooth',
				'fade-up': 'fade-up 0.5s ease-smooth',
				'fade-down': 'fade-down 0.5s ease-smooth',
				'slide-in-right': 'slide-in-right 0.3s ease-smooth',
				'slide-in-left': 'slide-in-left 0.3s ease-smooth',
				'scale-in': 'scale-in 0.3s ease-spring',
				'bounce-gentle': 'bounce-gentle 2s ease-in-out infinite',
				'pulse-glow': 'pulse-glow 2s ease-smooth infinite',
				'shimmer': 'shimmer 2s linear infinite',
				
				// Mobile-specific animations
				'slide-up': 'slide-up 0.3s ease-out',
				'slide-down': 'slide-down 0.3s ease-out',
				'bounce-in': 'bounce-in 0.5s ease-out',
				
				// Preset delay animations
				'fade-up-delay-100': 'fade-up 0.5s ease-smooth 0.1s both',
				'fade-up-delay-200': 'fade-up 0.5s ease-smooth 0.2s both',
				'fade-up-delay-300': 'fade-up 0.5s ease-smooth 0.3s both',
				'fade-up-delay-400': 'fade-up 0.5s ease-smooth 0.4s both',
				'fade-up-delay-500': 'fade-up 0.5s ease-smooth 0.5s both',
			},
		}
	},
	plugins: [
		// eslint-disable-next-line @typescript-eslint/no-require-imports
		require("tailwindcss-animate")
	],
} satisfies Config;
