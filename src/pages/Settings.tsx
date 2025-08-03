import React from 'react';
import SettingsPanel from '../components/ui/settings-panel';
import { ThemeProvider } from '../contexts/ThemeProvider';
import { I18nProvider } from '../contexts/i18nContext';
import { Toaster } from '../components/ui/sonner';

const SettingsPage: React.FC = () => {
  return (
    <ThemeProvider>
      <I18nProvider>
        <div className="min-h-screen bg-background">
          <div className="container mx-auto py-8">
            <SettingsPanel />
          </div>
          <Toaster />
        </div>
      </I18nProvider>
    </ThemeProvider>
  );
};

export default SettingsPage;
