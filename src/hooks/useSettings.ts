import { useState, useEffect, useCallback } from 'react';
import { getFirestore, setDoc, doc, getDoc, onSnapshot } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { getAuth } from 'firebase/auth';
import { toast } from 'sonner';

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
}

export interface PrivacySettings {
  visibility: 'public' | 'private' | 'friends';
  dataSharing: boolean;
  analyticsTracking: boolean;
  profileIndexing: boolean;
}

export interface CustomizationSettings {
  themeColors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    border: string;
  };
  dashboardLayout: 'grid' | 'list' | 'cards' | 'columns' | 'masonry';
  quickActions: Array<{
    id: string;
    label: string;
    icon: string;
    action: string;
    visible: boolean;
    order: number;
    color?: string;
    size?: 'sm' | 'md' | 'lg';
  }>;
  widgets: Array<{
    id: string;
    title: string;
    type: string;
    size: 'small' | 'medium' | 'large' | 'full';
    position: { x: number; y: number };
    visible: boolean;
    resizable: boolean;
    movable: boolean;
    settings?: Record<string, any>;
  }>;
}

export interface UserSettings {
  theme: string;
  language: string;
  notifications: NotificationSettings;
  privacy: PrivacySettings;
  customization: CustomizationSettings;
  updatedAt?: string;
}

const defaultSettings: UserSettings = {
  theme: 'light',
  language: 'en',
  notifications: {
    email: false,
    push: false,
    sms: false
  },
  privacy: {
    visibility: 'public',
    dataSharing: false,
    analyticsTracking: true,
    profileIndexing: true
  }
};

export const useSettings = () => {
  const [user] = useAuthState(getAuth());
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const db = getFirestore();

  // Get user-specific document path
  const getDocumentPath = useCallback(() => {
    if (user?.uid) {
      return `users/${user.uid}/settings/preferences`;
    }
    return 'settings/user-settings'; // Fallback for non-authenticated users
  }, [user]);

  // Load settings from Firestore
  const loadSettings = useCallback(async () => {
    if (!db) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const docPath = getDocumentPath();
      const userSettings = await getDoc(doc(db, docPath));
      
      if (userSettings.exists()) {
        const data = userSettings.data() as UserSettings;
        setSettings({
          ...defaultSettings,
          ...data
        });
      } else {
        // Initialize with default settings for new users
        setSettings(defaultSettings);
      }
    } catch (err) {
      console.error('Error loading settings:', err);
      setError('Failed to load settings');
      toast.error('Failed to load settings');
    } finally {
      setIsLoading(false);
    }
  }, [db, getDocumentPath]);

  // Save settings to Firestore
  const saveSettings = useCallback(async (newSettings?: Partial<UserSettings>) => {
    if (!db) return false;
    
    setIsSaving(true);
    setError(null);
    
    try {
      const docPath = getDocumentPath();
      const settingsToSave = newSettings || settings;
      
      await setDoc(doc(db, docPath), {
        ...settingsToSave,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      
      if (newSettings) {
        setSettings(prev => ({ ...prev, ...newSettings }));
      }
      
      toast.success('Settings saved successfully!');
      return true;
    } catch (err) {
      console.error('Error saving settings:', err);
      setError('Failed to save settings');
      toast.error('Failed to save settings');
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [db, getDocumentPath, settings]);

  // Update specific settings
  const updateNotifications = useCallback((key: keyof NotificationSettings, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value }
    }));
  }, []);

  const updatePrivacy = useCallback((key: keyof PrivacySettings, value: boolean | string) => {
    setSettings(prev => ({
      ...prev,
      privacy: { ...prev.privacy, [key]: value }
    }));
  }, []);

  const updateTheme = useCallback((theme: string) => {
    setSettings(prev => ({ ...prev, theme }));
  }, []);

  const updateLanguage = useCallback((language: string) => {
    setSettings(prev => ({ ...prev, language }));
  }, []);

  // Set up real-time listener for settings changes
  useEffect(() => {
    if (!db) return;
    
    const docPath = getDocumentPath();
    const unsubscribe = onSnapshot(
      doc(db, docPath),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data() as UserSettings;
          setSettings(prev => ({ ...prev, ...data }));
        }
      },
      (err) => {
        console.error('Error listening to settings changes:', err);
      }
    );

    return () => unsubscribe();
  }, [db, getDocumentPath]);

  // Load settings on component mount
  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  // Auto-save settings with debounce
  const [saveTimeout, setSaveTimeout] = useState<NodeJS.Timeout | null>(null);
  
  const autoSave = useCallback((newSettings: Partial<UserSettings>) => {
    if (saveTimeout) {
      clearTimeout(saveTimeout);
    }
    
    const timeout = setTimeout(() => {
      saveSettings(newSettings);
    }, 1000); // Debounce for 1 second
    
    setSaveTimeout(timeout);
  }, [saveTimeout, saveSettings]);

  return {
    settings,
    isLoading,
    isSaving,
    error,
    saveSettings,
    updateNotifications,
    updatePrivacy,
    updateTheme,
    updateLanguage,
    autoSave,
    loadSettings
  };
};
