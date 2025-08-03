import React from 'react';
import { ActivityDashboard } from '@/components/activity';
import { useAuth } from '@/contexts/AuthContext';

const ActivityTracking: React.FC = () => {
  const { currentUser } = useAuth();

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Activity Tracking</h1>
        <p className="text-muted-foreground">
          Comprehensive activity tracking with order history, downloads, support tickets, and data export functionality.
        </p>
      </div>

      <ActivityDashboard userId={currentUser?.uid} />
    </div>
  );
};

export default ActivityTracking;
