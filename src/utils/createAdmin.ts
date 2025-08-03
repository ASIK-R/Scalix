import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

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

export const createAdminUser = async (email: string, password: string, displayName: string) => {
  try {
    console.log('Creating admin user...');
    
    // Create the user account
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    
    // Update the display name
    await updateProfile(user, { displayName });
    
    // Create the user profile with admin role
    const profileData: UserProfile = {
      uid: user.uid,
      email: email,
      displayName: displayName,
      photoURL: undefined,
      role: 'admin', // Set as admin
      preferences: {
        darkMode: false,
        language: 'en'
      },
      createdAt: new Date(),
      lastLogin: new Date()
    };
    
    // Save to Firestore
    const userDocRef = doc(db, 'users', user.uid);
    await setDoc(userDocRef, profileData);
    
    console.log('Admin user created successfully!');
    console.log('Email:', email);
    console.log('UID:', user.uid);
    console.log('Role: admin');
    
    return { success: true, user, profile: profileData };
  } catch (error) {
    console.error('Error creating admin user:', error);
    return { success: false, error };
  }
};

// Function to promote existing user to admin
export const promoteToAdmin = async (userEmail: string) => {
  try {
    // This would need to be called by an existing admin or through Firebase Admin SDK
    console.log(`Promoting ${userEmail} to admin...`);
    // Implementation would require finding the user and updating their role
    // This is a placeholder for the actual implementation
  } catch (error) {
    console.error('Error promoting user to admin:', error);
  }
};
