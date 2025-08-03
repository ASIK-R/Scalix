import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  User, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  sendEmailVerification,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  deleteUser,
  AuthError
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  serverTimestamp,
  increment
} from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { toast } from 'sonner';
import SessionService from '@/services/sessionService';
import {
  safeAsync,
  handleFirebaseError,
  AuthenticationError,
  ValidationError,
  withRetry,
  useErrorHandler
} from '@/utils/errorHandling';
import { logger } from '@/services/logger';

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'user' | 'admin';
  preferences: {
    darkMode: boolean;
    language: string;
  };
  createdAt: Date;
  lastLogin: Date;
}

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (data: Partial<UserProfile>) => Promise<void>;
  makeUserAdmin: (email: string) => Promise<void>;
  isAdmin: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const googleProvider = new GoogleAuthProvider();

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const createUserProfile = async (user: User, additionalData: Partial<UserProfile> = {}) => {
    const result = await safeAsync(async () => {
      logger.info('Creating user profile', {
        component: 'AuthContext',
        action: 'createUserProfile',
        userId: user.uid,
        email: user.email
      });

      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc || !userDoc.exists()) {
        const { displayName, email, photoURL } = user;
        
        // Check if this is the designated admin email or UID
        const adminEmails = ['begomj70@gmail.com', 'admin@test.com', 'test@admin.com', 'asik141491@gmail.com'];
        const adminUIDs = ['kCCzkVvWkmbhm8bsTjL0rMiKGtP2'];
        const isDesignatedAdmin = adminEmails.includes(email || '') || adminUIDs.includes(user.uid);
        
        const profileData: UserProfile = {
          uid: user.uid,
          email: email || '',
          displayName: displayName || additionalData.displayName || 'Developer',
          photoURL: photoURL || undefined,
          role: isDesignatedAdmin ? 'admin' : 'user',
          preferences: {
            darkMode: false,
            language: 'en'
          },
          createdAt: new Date(),
          lastLogin: new Date(),
          ...additionalData
        };

        await setDoc(userDocRef, profileData);
        setUserProfile(profileData);
        
        logger.info('User profile created successfully', {
          component: 'AuthContext',
          action: 'createUserProfile',
          userId: user.uid,
          role: profileData.role
        });
        
        return profileData;
      } else {
        const existingProfile = userDoc.data() as UserProfile;
        
        // Check if this is the designated admin email or UID and promote if needed
        const adminEmails = ['begomj70@gmail.com', 'admin@test.com', 'test@admin.com', 'asik141491@gmail.com'];
        const adminUIDs = ['kCCzkVvWkmbhm8bsTjL0rMiKGtP2'];
        const isDesignatedAdmin = adminEmails.includes(user.email || '') || adminUIDs.includes(user.uid);
        const shouldPromoteToAdmin = isDesignatedAdmin && existingProfile.role !== 'admin';
        
        // Update last login and role if needed
        const updatedProfile = {
          ...existingProfile,
          lastLogin: new Date(),
          ...(shouldPromoteToAdmin && { role: 'admin' as const })
        };
        
        await setDoc(userDocRef, updatedProfile, { merge: true });
        setUserProfile(updatedProfile);
        
        if (shouldPromoteToAdmin) {
          toast.success('Welcome back, Admin! 👑');
          logger.info('User promoted to admin', {
            component: 'AuthContext',
            action: 'createUserProfile',
            userId: user.uid
          });
        }
        
        return updatedProfile;
      }
    }, handleFirebaseError);

    if (!result.success) {
      logger.error('Failed to create user profile', {
        component: 'AuthContext',
        action: 'createUserProfile',
        userId: user.uid
      }, result.error);
      toast.error('Error setting up profile');
      throw result.error;
    }

    return result.data;
  };

  const login = async (email: string, password: string) => {
    const result = await withRetry(
      async () => {
        logger.info('User login attempt', {
          component: 'AuthContext',
          action: 'login',
          email
        });

        // Validate input
        if (!email || !password) {
          throw new ValidationError('Email and password are required');
        }

        const result = await signInWithEmailAndPassword(auth, email, password);
        await createUserProfile(result.user);
        
        // Create session
        const sessionService = SessionService.getInstance();
        await sessionService.createSession(result.user);
        
        logger.info('User login successful', {
          component: 'AuthContext',
          action: 'login',
          userId: result.user.uid
        });
        
        toast.success(`Welcome back! 👋`);
        return result;
      },
      {
        maxAttempts: 3,
        delay: 1000,
        shouldRetry: (error) => !(error instanceof AuthenticationError)
      }
    );

    if (!result.success) {
      const appError = handleFirebaseError(result.error);
      logger.error('User login failed', {
        component: 'AuthContext',
        action: 'login',
        email
      }, appError);
      toast.error(appError.message);
      throw appError;
    }
  };

  const signup = async (email: string, password: string, displayName: string) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName });
      await createUserProfile(result.user, { displayName });
      toast.success(`Welcome to Flowblox, ${displayName}! 🚀`);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Signup failed';
      toast.error(errorMessage);
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await createUserProfile(result.user);
      toast.success(`Welcome ${result.user.displayName}! Ready to Flow? 💨`);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Google login failed';
      toast.error(errorMessage);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUserProfile(null);
      toast.success('Logged out successfully');
      
      // End session
      const sessionService = SessionService.getInstance();
      await sessionService.endSession();

    } catch (error: unknown) {
      toast.error('Logout failed');
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success('Password reset email sent!');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Password reset failed';
      toast.error(errorMessage);
      throw error;
    }
  };

  const updateUserProfile = async (data: Partial<UserProfile>) => {
    if (!currentUser || !userProfile) return;

    try {
      const userDocRef = doc(db, 'users', currentUser.uid);
      const updatedData = { ...data, lastLogin: new Date() };
      await setDoc(userDocRef, updatedData, { merge: true });
      setUserProfile({ ...userProfile, ...updatedData });
      toast.success('Profile updated');
    } catch (error: unknown) {
      toast.error('Failed to update profile');
      throw error;
    }
  };

  const makeUserAdmin = async (email: string) => {
    // Check if current user is admin
    if (!userProfile || userProfile.role !== 'admin') {
      throw new Error('Only admins can promote users');
    }

    try {
      // Find user by email
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('email', '==', email));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        throw new Error('User not found');
      }

      const userDoc = querySnapshot.docs[0];
      const userDocRef = doc(db, 'users', userDoc.id);
      
      await setDoc(userDocRef, { role: 'admin' }, { merge: true });
      toast.success(`User ${email} has been made admin`);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update user role';
      toast.error(errorMessage);
      throw error;
    }
  };

  const isAdmin = (): boolean => {
    console.log('🔥 isAdmin check:', {
      userProfile: userProfile,
      role: userProfile?.role,
      currentUser: currentUser?.email
    });
    
    // Check if user is authenticated first
    if (!currentUser || !userProfile) {
      console.log('🔥 No authenticated user or profile');
      return false;
    }
    
    // Temporary bypass for testing - remove in production
    if (process.env.NODE_ENV === 'development') {
      const testAdminBypass = localStorage.getItem('testAdminBypass');
      if (testAdminBypass === 'true') {
        console.log('🔥 Admin bypass enabled');
        return true;
      }
    }
    
    const isAdminRole = userProfile?.role === 'admin';
    console.log('🔥 Final admin check result:', isAdminRole);
    return isAdminRole;
  };
  
  // Helper function to manually set admin bypass for testing
  const enableAdminBypass = () => {
    localStorage.setItem('testAdminBypass', 'true');
    toast.success('Admin bypass enabled for testing!');
  };
  
  const disableAdminBypass = () => {
    localStorage.removeItem('testAdminBypass');
    toast.success('Admin bypass disabled!');
  };

  useEffect(() => {
    console.log('🔥 AuthContext: Setting up auth state listener');
    
    // Set a backup timeout to ensure loading doesn't get stuck
    const timeoutId = setTimeout(() => {
      console.warn('🔥 AuthContext: Auth timeout - forcing loading to false');
      setLoading(false);
      toast.error('Authentication check timed out. You can still browse as a guest.');
    }, 3000); // 3 second timeout
    
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log('🔥 AuthContext: Auth state changed', { user: user?.email || 'null' });
      
      try {
        if (user) {
          console.log('🔥 AuthContext: User found, creating profile');
          setCurrentUser(user);
          await createUserProfile(user);
          console.log('🔥 AuthContext: Profile created/loaded');
        } else {
          console.log('🔥 AuthContext: No user, clearing state');
          setCurrentUser(null);
          setUserProfile(null);
        }
      } catch (error) {
        console.error('🔥 AuthContext: Error in auth state change:', error);
        // Even if there's an error, we should stop loading
        setCurrentUser(null);
        setUserProfile(null);
      } finally {
        console.log('🔥 AuthContext: Setting loading to false');
        clearTimeout(timeoutId);
        setLoading(false);
      }
    });

    return () => {
      clearTimeout(timeoutId);
      if (unsubscribe && typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, []);

  const value: AuthContextType = {
    currentUser,
    userProfile,
    loading,
    login,
    signup,
    loginWithGoogle,
    logout,
    resetPassword,
    updateUserProfile,
    makeUserAdmin,
    isAdmin
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
