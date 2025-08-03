import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import React from 'react';

// Mock the useIsMobile hook
const mockUseIsMobile = vi.fn();
vi.mock('@/hooks/use-mobile', () => ({
  useIsMobile: mockUseIsMobile,
}));

// Test responsive components
function ResponsiveTestComponent() {
  const isMobile = mockUseIsMobile();
  
  return (
    <div>
      <div data-testid="desktop-nav" className={`${isMobile ? 'hidden' : 'block'} md:block`}>
        Desktop Navigation
      </div>
      <div data-testid="mobile-nav" className={`${isMobile ? 'block' : 'hidden'} md:hidden`}>
        Mobile Navigation
      </div>
      <div data-testid="responsive-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </div>
    </div>
  );
}

// Mock window.matchMedia for responsive tests
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

describe('Responsive Layouts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset to a default viewport size before each test
    window.matchMedia = vi.fn().mockImplementation(query => ({
      matches: query === '(max-width: 767px)', // Default to mobile
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Mobile Layout', () => {
    it('should show mobile navigation on mobile devices', () => {
      mockUseIsMobile.mockReturnValue(true);

      render(<ResponsiveTestComponent />);

      expect(screen.getByTestId('mobile-nav')).toHaveClass('block');
      expect(screen.getByTestId('desktop-nav')).toHaveClass('hidden');
    });

    it('should adapt grid layout for mobile', () => {
      mockUseIsMobile.mockReturnValue(true);

      render(<ResponsiveTestComponent />);

      const grid = screen.getByTestId('responsive-grid');
      expect(grid).toHaveClass('grid-cols-1');
    });
  });

  describe('Desktop Layout', () => {
    it('should show desktop navigation on desktop devices', () => {
      mockUseIsMobile.mockReturnValue(false);

      render(<ResponsiveTestComponent />);

      expect(screen.getByTestId('desktop-nav')).toHaveClass('block');
      expect(screen.getByTestId('mobile-nav')).toHaveClass('hidden');
    });

    it('should use multi-column grid on desktop', () => {
      mockUseIsMobile.mockReturnValue(false);

      render(<ResponsiveTestComponent />);

      const grid = screen.getByTestId('responsive-grid');
      expect(grid).toHaveClass('md:grid-cols-2', 'lg:grid-cols-3');
    });
  });

  describe('Viewport Changes', () => {
    it('should respond to viewport size changes', () => {
      const { rerender } = render(<ResponsiveTestComponent />);

      // Start with desktop
      mockUseIsMobile.mockReturnValue(false);
      rerender(<ResponsiveTestComponent />);
      expect(screen.getByTestId('desktop-nav')).toHaveClass('block');

      // Switch to mobile
      mockUseIsMobile.mockReturnValue(true);
      rerender(<ResponsiveTestComponent />);
      expect(screen.getByTestId('mobile-nav')).toHaveClass('block');
    });
  });

  describe('Breakpoint Testing', () => {
    it('should handle tablet breakpoints correctly', () => {
      window.matchMedia = vi.fn().mockImplementation(query => ({
        matches: query === '(min-width: 768px)' && query !== '(min-width: 1024px)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      mockUseIsMobile.mockReturnValue(false);
      render(<ResponsiveTestComponent />);

      expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 768px)');
    });

    it('should handle large screen breakpoints', () => {
      window.matchMedia = vi.fn().mockImplementation(query => ({
        matches: query === '(min-width: 1024px)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      mockUseIsMobile.mockReturnValue(false);
      render(<ResponsiveTestComponent />);

      expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 1024px)');
    });
  });

  describe('Touch-Friendly Components', () => {
    it('should render touch-friendly buttons on mobile', () => {
      mockUseIsMobile.mockReturnValue(true);

      const TouchButton = ({ children }: { children: React.ReactNode }) => {
        const isMobile = mockUseIsMobile();
        return (
          <button 
            data-testid="touch-button"
            className={`${isMobile ? 'min-h-12 min-w-12' : 'min-h-8 min-w-8'} touch-manipulation`}
          >
            {children}
          </button>
        );
      };

      render(<TouchButton>Touch Me</TouchButton>);

      const button = screen.getByTestId('touch-button');
      expect(button).toHaveClass('min-h-12', 'min-w-12');
    });
  });

  describe('Screen Reader Compatibility', () => {
    it('should maintain accessibility across breakpoints', () => {
      mockUseIsMobile.mockReturnValue(true);

      const AccessibleComponent = () => {
        const isMobile = mockUseIsMobile();
        return (
          <nav 
            data-testid="accessible-nav"
            aria-label={isMobile ? 'Mobile navigation' : 'Desktop navigation'}
            role="navigation"
          >
            Navigation Content
          </nav>
        );
      };

      render(<AccessibleComponent />);

      const nav = screen.getByTestId('accessible-nav');
      expect(nav).toHaveAttribute('aria-label', 'Mobile navigation');
      expect(nav).toHaveAttribute('role', 'navigation');
    });
  });

  describe('Performance on Different Devices', () => {
    it('should conditionally load components based on device type', () => {
      const ConditionalComponent = () => {
        const isMobile = mockUseIsMobile();
        return (
          <div>
            {!isMobile && (
              <div data-testid="desktop-only">
                Desktop Heavy Component
              </div>
            )}
            {isMobile && (
              <div data-testid="mobile-optimized">
                Mobile Optimized Component
              </div>
            )}
          </div>
        );
      };

      // Test mobile
      mockUseIsMobile.mockReturnValue(true);
      const { rerender } = render(<ConditionalComponent />);
      expect(screen.getByTestId('mobile-optimized')).toBeInTheDocument();
      expect(screen.queryByTestId('desktop-only')).not.toBeInTheDocument();

      // Test desktop
      mockUseIsMobile.mockReturnValue(false);
      rerender(<ConditionalComponent />);
      expect(screen.getByTestId('desktop-only')).toBeInTheDocument();
      expect(screen.queryByTestId('mobile-optimized')).not.toBeInTheDocument();
    });
  });
});
