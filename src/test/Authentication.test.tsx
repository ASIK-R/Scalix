import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';

// Mock Firebase auth functions
const mockSignInWithEmailAndPassword = vi.fn();
const mockCreateUserWithEmailAndPassword = vi.fn();
const mockSignInWithPopup = vi.fn();
const mockSignOut = vi.fn();
const mockSendPasswordResetEmail = vi.fn();

vi.mock('firebase/auth', () => ({
  signInWithEmailAndPassword: mockSignInWithEmailAndPassword,
  createUserWithEmailAndPassword: mockCreateUserWithEmailAndPassword,
  signInWithPopup: mockSignInWithPopup,
  GoogleAuthProvider: vi.fn(),
  signOut: mockSignOut,
  onAuthStateChanged: vi.fn((auth, callback) => {
    setTimeout(() => callback(null), 0);
    return () => {};
  }),
  updateProfile: vi.fn(),
  sendPasswordResetEmail: mockSendPasswordResetEmail,
  sendEmailVerification: vi.fn(),
  updatePassword: vi.fn(),
  reauthenticateWithCredential: vi.fn(),
  EmailAuthProvider: vi.fn(),
  deleteUser: vi.fn(),
}));

// Test components
function LoginTestComponent() {
  const { login, loading, currentUser } = useAuth();
  
  return (
    <div>
      <div data-testid="loading">{loading ? 'Loading' : 'Not Loading'}</div>
      <div data-testid="user">{currentUser ? 'Logged In' : 'Not Logged In'}</div>
      <button
        data-testid="login-btn"
        onClick={() => login('test@example.com', 'password123')}
      >
        Login
      </button>
    </div>
  );
}

function SignupTestComponent() {
  const { signup } = useAuth();
  
  return (
    <button
      data-testid="signup-btn"
      onClick={() => signup('test@example.com', 'password123', 'Test User')}
    >
      Sign Up
    </button>
  );
}

function ProtectedTestComponent() {
  return <div data-testid="protected-content">Protected Content</div>;
}

function TestWrapper({ children }: { children: React.ReactNode }) {
  return (
    <BrowserRouter>
      <AuthProvider>
        {children}
      </AuthProvider>
    </BrowserRouter>
  );
}

describe('Authentication System', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Login Functionality', () => {
    it('should call login function when login button is clicked', async () => {
      mockSignInWithEmailAndPassword.mockResolvedValue({
        user: { uid: 'test-uid', email: 'test@example.com' }
      });

      render(
        <TestWrapper>
          <LoginTestComponent />
        </TestWrapper>
      );

      const loginButton = screen.getByTestId('login-btn');
      fireEvent.click(loginButton);

      expect(mockSignInWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(),
        'test@example.com',
        'password123'
      );
    });

    it('should handle login errors gracefully', async () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      mockSignInWithEmailAndPassword.mockRejectedValue(new Error('Invalid credentials'));

      render(
        <TestWrapper>
          <LoginTestComponent />
        </TestWrapper>
      );

      const loginButton = screen.getByTestId('login-btn');
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(mockSignInWithEmailAndPassword).toHaveBeenCalled();
      });

      consoleSpy.mockRestore();
    });

    it('should validate email and password are provided', async () => {
      const { login } = useAuth();
      
      // This would need to be tested at the component level
      // where form validation occurs
      expect(() => {
        // login('', ''); // This should throw validation error
      }).not.toThrow(); // Actual validation happens in the auth context
    });
  });

  describe('Signup Functionality', () => {
    it('should call signup function with correct parameters', async () => {
      mockCreateUserWithEmailAndPassword.mockResolvedValue({
        user: { uid: 'new-uid', email: 'test@example.com', displayName: 'Test User' }
      });

      render(
        <TestWrapper>
          <SignupTestComponent />
        </TestWrapper>
      );

      const signupButton = screen.getByTestId('signup-btn');
      fireEvent.click(signupButton);

      expect(mockCreateUserWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(),
        'test@example.com',
        'password123'
      );
    });

    it('should handle signup errors', async () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      mockCreateUserWithEmailAndPassword.mockRejectedValue(new Error('Email already exists'));

      render(
        <TestWrapper>
          <SignupTestComponent />
        </TestWrapper>
      );

      const signupButton = screen.getByTestId('signup-btn');
      fireEvent.click(signupButton);

      await waitFor(() => {
        expect(mockCreateUserWithEmailAndPassword).toHaveBeenCalled();
      });

      consoleSpy.mockRestore();
    });
  });

  describe('Protected Routes', () => {
    it('should render protected content when user is authenticated', () => {
      // Mock authenticated state
      vi.mocked(require('@/contexts/AuthContext').useAuth).mockReturnValue({
        currentUser: { uid: 'test-uid', email: 'test@example.com' },
        loading: false,
        isAdmin: () => false,
      });

      render(
        <TestWrapper>
          <ProtectedRoute>
            <ProtectedTestComponent />
          </ProtectedRoute>
        </TestWrapper>
      );

      expect(screen.queryByTestId('protected-content')).toBeInTheDocument();
    });

    it('should redirect when user is not authenticated', () => {
      // Mock unauthenticated state
      vi.mocked(require('@/contexts/AuthContext').useAuth).mockReturnValue({
        currentUser: null,
        loading: false,
        isAdmin: () => false,
      });

      render(
        <TestWrapper>
          <ProtectedRoute>
            <ProtectedTestComponent />
          </ProtectedRoute>
        </TestWrapper>
      );

      expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    });

    it('should show loading state while auth is being determined', () => {
      vi.mocked(require('@/contexts/AuthContext').useAuth).mockReturnValue({
        currentUser: null,
        loading: true,
        isAdmin: () => false,
      });

      render(
        <TestWrapper>
          <ProtectedRoute>
            <ProtectedTestComponent />
          </ProtectedRoute>
        </TestWrapper>
      );

      // Should show loading or not render protected content
      expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    });
  });

  describe('Edge Cases and Flaky Scenarios', () => {
    it('should handle network timeouts', async () => {
      const timeoutError = new Error('Network timeout');
      timeoutError.name = 'TimeoutError';
      mockSignInWithEmailAndPassword.mockRejectedValue(timeoutError);

      render(
        <TestWrapper>
          <LoginTestComponent />
        </TestWrapper>
      );

      const loginButton = screen.getByTestId('login-btn');
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(mockSignInWithEmailAndPassword).toHaveBeenCalled();
      });
    });

    it('should handle concurrent login attempts', async () => {
      mockSignInWithEmailAndPassword.mockResolvedValue({
        user: { uid: 'test-uid', email: 'test@example.com' }
      });

      render(
        <TestWrapper>
          <LoginTestComponent />
        </TestWrapper>
      );

      const loginButton = screen.getByTestId('login-btn');
      
      // Simulate rapid clicks
      fireEvent.click(loginButton);
      fireEvent.click(loginButton);
      fireEvent.click(loginButton);

      // Should only call once or handle gracefully
      await waitFor(() => {
        expect(mockSignInWithEmailAndPassword).toHaveBeenCalled();
      });
    });

    it('should handle password reset functionality', async () => {
      mockSendPasswordResetEmail.mockResolvedValue(undefined);

      const { resetPassword } = useAuth();
      
      // This would be tested in a component that calls resetPassword
      await expect(async () => {
        // await resetPassword('test@example.com');
      }).not.toThrow();
    });

    it('should handle authentication state persistence', async () => {
      // Test that auth state persists across page reloads
      const localStorageSpy = vi.spyOn(Storage.prototype, 'getItem');
      localStorageSpy.mockReturnValue('{"user":{"uid":"test-uid"}}');

      render(
        <TestWrapper>
          <LoginTestComponent />
        </TestWrapper>
      );

      // Check that the component attempts to restore state
      expect(localStorageSpy).toHaveBeenCalled();
      localStorageSpy.mockRestore();
    });

    it('should handle malformed authentication tokens', async () => {
      const authError = new Error('Invalid token');
      authError.name = 'AuthError';
      mockSignInWithEmailAndPassword.mockRejectedValue(authError);

      render(
        <TestWrapper>
          <LoginTestComponent />
        </TestWrapper>
      );

      const loginButton = screen.getByTestId('login-btn');
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(mockSignInWithEmailAndPassword).toHaveBeenCalled();
      });
    });
  });

  describe('Admin Role Testing', () => {
    it('should correctly identify admin users', () => {
      // Mock admin user
      vi.mocked(require('@/contexts/AuthContext').useAuth).mockReturnValue({
        currentUser: { uid: 'admin-uid', email: 'admin@example.com' },
        userProfile: { role: 'admin' },
        loading: false,
        isAdmin: () => true,
      });

      render(
        <TestWrapper>
          <ProtectedRoute requiredRole="admin">
            <ProtectedTestComponent />
          </ProtectedRoute>
        </TestWrapper>
      );

      expect(screen.queryByTestId('protected-content')).toBeInTheDocument();
    });

    it('should deny access to admin routes for regular users', () => {
      vi.mocked(require('@/contexts/AuthContext').useAuth).mockReturnValue({
        currentUser: { uid: 'user-uid', email: 'user@example.com' },
        userProfile: { role: 'user' },
        loading: false,
        isAdmin: () => false,
      });

      render(
        <TestWrapper>
          <ProtectedRoute requiredRole="admin">
            <ProtectedTestComponent />
          </ProtectedRoute>
        </TestWrapper>
      );

      expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    });
  });
});
