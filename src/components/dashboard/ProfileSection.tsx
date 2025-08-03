import React from 'react';
import { User } from 'firebase/auth';
import { UserProfile } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

interface ProfileSectionProps {
  user: User;
  userProfile: UserProfile | null;
  onBackToDashboard: () => void;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ user, userProfile, onBackToDashboard }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Profile of {userProfile?.displayName || 'User'}</h2>
      <p className="mb-6">Manage your profile settings below.</p>
      <div className="space-y-4">
        <p>Email: {userProfile?.email || 'N/A'}</p>
        <p>Role: {userProfile?.role || 'N/A'}</p>
        <p>Preferences:</p>
        <ul className="list-disc list-inside text-sm text-muted-foreground">
          <li>Dark mode: {userProfile?.preferences.darkMode ? 'Enabled' : 'Disabled'}</li>
          <li>Language: {userProfile?.preferences.language}</li>
        </ul>
      </div>
      <Button onClick={onBackToDashboard} className="mt-6">
        Back to Dashboard
      </Button>
    </div>
  );
};

export default ProfileSection;
