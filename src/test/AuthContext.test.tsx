import { describe, it, vi, expect } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';

// Mock Firebase and other dependencies
vi.mock('@/lib/firebase', () => ({
  auth: {
    currentUser: null,
  },
  db: {},
  analytics: {},
}));

vi.mock('firebase/auth', () => ({
  signInWithEmailAndPassword: vi.fn(() => Promise.resolve({ user: { email: 'test@example.com' } })),
  createUserWithEmailAndPassword: vi.fn(),
  signInWithPopup: vi.fn(),
  GoogleAuthProvider: vi.fn(),
  signOut: vi.fn(),
  onAuthStateChanged: vi.fn((auth, callback) => {
    // Simulate async auth state change with no user
    setTimeout(() => callback(null), 0);
    return () => {}; // unsubscribe function
  }),
  updateProfile: vi.fn(),
  sendPasswordResetEmail: vi.fn(),
  sendEmailVerification: vi.fn(),
  updatePassword: vi.fn(),
  reauthenticateWithCredential: vi.fn(),
  EmailAuthProvider: vi.fn(),
  deleteUser: vi.fn(),
}));

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(),
  setDoc: vi.fn(),
  getDoc: vi.fn(),
  updateDoc: vi.fn(),
  collection: vi.fn(),
  query: vi.fn(),
  where: vi.fn(),
  getDocs: vi.fn(),
  serverTimestamp: vi.fn(),
  increment: vi.fn(),
  addDoc: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

// Mock other services
vi.mock('@/services/sessionService', () => ({
  default: {
    getInstance: vi.fn(() => ({
      createSession: vi.fn(),
      endSession: vi.fn(),
      getSession: vi.fn(),
    }))
  }
}));

vi.mock('@/services/logger', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
    debug: vi.fn(),
  }
}));

vi.mock('@/utils/errorHandling', () => ({
  safeAsync: vi.fn(async (fn) => {
    try {
      const result = await fn();
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error };
    }
  }),
  withRetry: vi.fn(async (fn) => {
    try {
      const result = await fn();
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error };
    }
  }),
  handleFirebaseError: vi.fn((error) => error),
  AuthenticationError: class AuthenticationError extends Error {},
  ValidationError: class ValidationError extends Error {},
  useErrorHandler: vi.fn(() => ({ handleError: vi.fn() })),
}));

// Test component that uses the auth context
function TestComponent() {
  const auth = useAuth();
  
  return (
    <div>
      <div data-testid="loading">{auth.loading ? 'Loading' : 'Not Loading'}</div>
      <div data-testid="user">{auth.currentUser ? 'User Logged In' : 'No User'}</div>
      <div data-testid="is-admin">{auth.isAdmin() ? 'Admin' : 'Not Admin'}</div>
      <button 
        data-testid="login-btn" 
        onClick={() => auth.login('test@example.com', 'password')}
      >
        Login
      </button>
      <button 
        data-testid="logout-btn" 
        onClick={() => auth.logout()}
      >
        Logout
      </button>
    </div>
  );
}

describe('AuthContext', () => {
  it('should provide auth context values', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Check initial state
    expect(screen.getByTestId('user')).toHaveTextContent('No User');
    expect(screen.getByTestId('is-admin')).toHaveTextContent('Not Admin');
    
    // Wait for loading to finish
    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('Not Loading');
    });
  });

  it('should have login function available', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const loginButton = screen.getByTestId('login-btn');
    expect(loginButton).toBeInTheDocument();
    
    // Should not throw when clicked
    fireEvent.click(loginButton);
  });

  it('should have logout function available', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const logoutButton = screen.getByTestId('logout-btn');
    expect(logoutButton).toBeInTheDocument();
    
    // Should not throw when clicked
    fireEvent.click(logoutButton);
  });

  it('should handle useAuth outside provider', () => {
    // This should throw an error
    expect(() => {
      render(<TestComponent />);
    }).toThrow('useAuth must be used within an AuthProvider');
  });
});
