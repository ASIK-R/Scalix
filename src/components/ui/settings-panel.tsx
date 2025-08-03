import React, { useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Button } from './button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';
import { Switch } from './switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { Label } from './label';
import { Separator } from './separator';
import { Moon, Sun, Globe, Bell, Shield, Save, Loader2, AlertCircle } from 'lucide-react';
import { useSettings } from '../../hooks/useSettings';
import { Alert, AlertDescription } from './alert';
import { useI18n } from '../../contexts/i18nContext';

const SettingsPanel = () => {
  const { theme, setTheme } = useTheme();
  const { t, availableLanguages, setLanguage: setI18nLanguage } = useI18n();
  const {
    settings,
    isLoading,
    isSaving,
    error,
    saveSettings,
    updateNotifications,
    updatePrivacy,
    updateLanguage
  } = useSettings();

  // Sync i18n language with settings
  useEffect(() => {
    if (settings.language) {
      setI18nLanguage(settings.language);
    }
  }, [settings.language, setI18nLanguage]);


  const handleSave = async () => {
    await saveSettings();
  };

  const handleThemeChange = (checked: boolean) => {
    const newTheme = checked ? 'dark' : 'light';
    setTheme(newTheme);
  };

  const handleLanguageChange = (newLanguage: string) => {
    updateLanguage(newLanguage);
    setI18nLanguage(newLanguage);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">{t('settings.loadingSettings')}</span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{t('settings.title')}</h1>
        <p className="text-muted-foreground">
          {t('settings.description')}
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            {t('settings.appearance.title')}
          </CardTitle>
          <CardDescription>
            {t('settings.appearance.description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="theme-toggle">{t('settings.appearance.darkMode')}</Label>
              <p className="text-sm text-muted-foreground">
                {t('settings.appearance.darkModeDescription')}
              </p>
            </div>
            <Switch
              id="theme-toggle"
              checked={theme === 'dark'}
              onCheckedChange={handleThemeChange}
            />
          </div>
        </CardContent>
      </Card>

      {/* Language Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            {t('settings.language.title')}
          </CardTitle>
          <CardDescription>
            {t('settings.language.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="language-select">{t('settings.language.selectLanguage')}</Label>
            <Select value={settings.language} onValueChange={handleLanguageChange}>
              <SelectTrigger id="language-select" className="w-full">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {availableLanguages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    <span className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            {t('settings.notifications.title')}
          </CardTitle>
          <CardDescription>
            {t('settings.notifications.description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t('settings.notifications.email')}</Label>
              <p className="text-sm text-muted-foreground">
                {t('settings.notifications.emailDescription')}
              </p>
            </div>
            <Switch
              checked={settings.notifications.email}
              onCheckedChange={(checked) => updateNotifications('email', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t('settings.notifications.push')}</Label>
              <p className="text-sm text-muted-foreground">
                {t('settings.notifications.pushDescription')}
              </p>
            </div>
            <Switch
              checked={settings.notifications.push}
              onCheckedChange={(checked) => updateNotifications('push', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t('settings.notifications.sms')}</Label>
              <p className="text-sm text-muted-foreground">
                {t('settings.notifications.smsDescription')}
              </p>
            </div>
            <Switch
              checked={settings.notifications.sms}
              onCheckedChange={(checked) => updateNotifications('sms', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            {t('settings.privacy.title')}
          </CardTitle>
          <CardDescription>
            {t('settings.privacy.description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="profile-visibility">{t('settings.privacy.profileVisibility')}</Label>
            <Select
              value={settings.privacy.visibility}
              onValueChange={(value) => updatePrivacy('visibility', value)}
            >
              <SelectTrigger id="profile-visibility">
                <SelectValue placeholder="Select visibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">🌍 {t('common.public')}</SelectItem>
                <SelectItem value="friends">👥 {t('common.friends')}</SelectItem>
                <SelectItem value="private">🔒 {t('common.private')}</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              {t('settings.privacy.profileVisibilityDescription')}
            </p>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t('settings.privacy.dataSharing')}</Label>
              <p className="text-sm text-muted-foreground">
                {t('settings.privacy.dataSharingDescription')}
              </p>
            </div>
            <Switch
              checked={settings.privacy.dataSharing}
              onCheckedChange={(checked) => updatePrivacy('dataSharing', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t('settings.privacy.analyticsTracking')}</Label>
              <p className="text-sm text-muted-foreground">
                {t('settings.privacy.analyticsTrackingDescription')}
              </p>
            </div>
            <Switch
              checked={settings.privacy.analyticsTracking}
              onCheckedChange={(checked) => updatePrivacy('analyticsTracking', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>{t('settings.privacy.profileIndexing')}</Label>
              <p className="text-sm text-muted-foreground">
                {t('settings.privacy.profileIndexingDescription')}
              </p>
            </div>
            <Switch
              checked={settings.privacy.profileIndexing}
              onCheckedChange={(checked) => updatePrivacy('profileIndexing', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button onClick={handleSave} disabled={isSaving} size="lg">
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {t('settings.saving')}
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              {t('settings.save')}
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default SettingsPanel;
