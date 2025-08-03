import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface TranslationKey {
  [key: string]: string | TranslationKey;
}

interface Translations {
  [language: string]: TranslationKey;
}

interface I18nContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
  availableLanguages: { code: string; name: string; flag: string }[];
}

const translations: Translations = {
  en: {
    settings: {
      title: 'Settings',
      description: 'Manage your account preferences and privacy settings.',
      appearance: {
        title: 'Appearance',
        description: 'Customize how the interface looks and feels.',
        darkMode: 'Dark Mode',
        darkModeDescription: 'Toggle between light and dark themes'
      },
      language: {
        title: 'Language & Region',
        description: 'Choose your preferred language and regional settings.',
        selectLanguage: 'Language'
      },
      notifications: {
        title: 'Notifications',
        description: 'Configure how you want to receive notifications.',
        email: 'Email Notifications',
        emailDescription: 'Receive updates and notifications via email',
        push: 'Push Notifications',
        pushDescription: 'Get push notifications on your devices',
        sms: 'SMS Notifications',
        smsDescription: 'Receive important updates via SMS'
      },
      privacy: {
        title: 'Privacy & Security',
        description: 'Control your privacy settings and data sharing preferences.',
        profileVisibility: 'Profile Visibility',
        profileVisibilityDescription: 'Control who can view your profile information',
        dataSharing: 'Data Sharing',
        dataSharingDescription: 'Allow sharing of anonymized data for service improvement',
        analyticsTracking: 'Analytics Tracking',
        analyticsTrackingDescription: 'Help us improve by sharing usage analytics',
        profileIndexing: 'Profile Indexing',
        profileIndexingDescription: 'Allow search engines to index your public profile'
      },
      save: 'Save Settings',
      saving: 'Saving...',
      loadingSettings: 'Loading settings...'
    },
    common: {
      public: 'Public',
      private: 'Private',
      friends: 'Friends Only'
    }
  },
  es: {
    settings: {
      title: 'Configuración',
      description: 'Gestiona tus preferencias de cuenta y configuración de privacidad.',
      appearance: {
        title: 'Apariencia',
        description: 'Personaliza cómo se ve y se siente la interfaz.',
        darkMode: 'Modo Oscuro',
        darkModeDescription: 'Alterna entre temas claro y oscuro'
      },
      language: {
        title: 'Idioma y Región',
        description: 'Elige tu idioma preferido y configuración regional.',
        selectLanguage: 'Idioma'
      },
      notifications: {
        title: 'Notificaciones',
        description: 'Configura cómo quieres recibir notificaciones.',
        email: 'Notificaciones por Email',
        emailDescription: 'Recibe actualizaciones y notificaciones por email',
        push: 'Notificaciones Push',
        pushDescription: 'Recibe notificaciones push en tus dispositivos',
        sms: 'Notificaciones SMS',
        smsDescription: 'Recibe actualizaciones importantes por SMS'
      },
      privacy: {
        title: 'Privacidad y Seguridad',
        description: 'Controla tu configuración de privacidad y preferencias de compartir datos.',
        profileVisibility: 'Visibilidad del Perfil',
        profileVisibilityDescription: 'Controla quién puede ver la información de tu perfil',
        dataSharing: 'Compartir Datos',
        dataSharingDescription: 'Permitir compartir datos anónimos para mejorar el servicio',
        analyticsTracking: 'Seguimiento de Análisis',
        analyticsTrackingDescription: 'Ayúdanos a mejorar compartiendo análisis de uso',
        profileIndexing: 'Indexación del Perfil',
        profileIndexingDescription: 'Permitir que los motores de búsqueda indexen tu perfil público'
      },
      save: 'Guardar Configuración',
      saving: 'Guardando...',
      loadingSettings: 'Cargando configuración...'
    },
    common: {
      public: 'Público',
      private: 'Privado',
      friends: 'Solo Amigos'
    }
  },
  fr: {
    settings: {
      title: 'Paramètres',
      description: 'Gérez vos préférences de compte et paramètres de confidentialité.',
      appearance: {
        title: 'Apparence',
        description: 'Personnalisez l\'apparence de l\'interface.',
        darkMode: 'Mode Sombre',
        darkModeDescription: 'Basculer entre les thèmes clair et sombre'
      },
      language: {
        title: 'Langue et Région',
        description: 'Choisissez votre langue préférée et paramètres régionaux.',
        selectLanguage: 'Langue'
      },
      notifications: {
        title: 'Notifications',
        description: 'Configurez comment vous souhaitez recevoir les notifications.',
        email: 'Notifications Email',
        emailDescription: 'Recevoir des mises à jour et notifications par email',
        push: 'Notifications Push',
        pushDescription: 'Recevoir des notifications push sur vos appareils',
        sms: 'Notifications SMS',
        smsDescription: 'Recevoir des mises à jour importantes par SMS'
      },
      privacy: {
        title: 'Confidentialité et Sécurité',
        description: 'Contrôlez vos paramètres de confidentialité et préférences de partage de données.',
        profileVisibility: 'Visibilité du Profil',
        profileVisibilityDescription: 'Contrôlez qui peut voir les informations de votre profil',
        dataSharing: 'Partage de Données',
        dataSharingDescription: 'Autoriser le partage de données anonymisées pour améliorer le service',
        analyticsTracking: 'Suivi Analytique',
        analyticsTrackingDescription: 'Aidez-nous à nous améliorer en partageant les analyses d\'utilisation',
        profileIndexing: 'Indexation du Profil',
        profileIndexingDescription: 'Autoriser les moteurs de recherche à indexer votre profil public'
      },
      save: 'Enregistrer les Paramètres',
      saving: 'Enregistrement...',
      loadingSettings: 'Chargement des paramètres...'
    },
    common: {
      public: 'Public',
      private: 'Privé',
      friends: 'Amis Seulement'
    }
  }
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};

interface I18nProviderProps {
  children: ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const availableLanguages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'zh', name: '中文', flag: '🇨🇳' }
  ];

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage && availableLanguages.some(lang => lang.code === savedLanguage)) {
      setLanguage(savedLanguage);
    } else {
      // Detect browser language
      const browserLanguage = navigator.language.split('-')[0];
      if (availableLanguages.some(lang => lang.code === browserLanguage)) {
        setLanguage(browserLanguage);
      }
    }
  }, []);

  // Save language to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('preferred-language', language);
  }, [language]);

  const getNestedTranslation = (obj: TranslationKey, key: string): string => {
    const keys = key.split('.');
    let current = obj;
    
    for (const k of keys) {
      if (typeof current === 'object' && current[k] !== undefined) {
        current = current[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    return typeof current === 'string' ? current : key;
  };

  const t = (key: string): string => {
    const currentTranslations = translations[language] || translations.en;
    return getNestedTranslation(currentTranslations, key);
  };

  const value: I18nContextType = {
    language,
    setLanguage: (lang: string) => {
      if (availableLanguages.some(availableLang => availableLang.code === lang)) {
        setLanguage(lang);
      }
    },
    t,
    availableLanguages
  };

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
};
