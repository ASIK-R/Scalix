import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import AuthSection from './AuthSection';
import DashboardContent from './DashboardContent';
import ProfileSection from './ProfileSection';
import LoadingSpinner from './LoadingSpinner';

interface UserDashboardProps {
  className?: string;
  defaultView?: 'dashboard' | 'profile' | 'auth';
}

const UserDashboard: React.FC<UserDashboardProps> = ({ 
  className,
  defaultView = 'dashboard'
}) => {
  const { currentUser, userProfile, loading } = useAuth();
  const [activeView, setActiveView] = useState<'dashboard' | 'profile' | 'auth'>(defaultView);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize the dashboard once auth state is determined
  useEffect(() => {
    if (!loading) {
      // If user is not authenticated, show auth section
      if (!currentUser) {
        setActiveView('auth');
      } else {
        // If user is authenticated, show the requested view or dashboard
        setActiveView(defaultView === 'auth' ? 'dashboard' : defaultView);
      }
      setIsInitialized(true);
    }
  }, [loading, currentUser, defaultView]);

  // Add a timeout to prevent infinite loading
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isInitialized) {
        console.warn('Dashboard initialization timeout - forcing initialization');
        setIsInitialized(true);
        setActiveView('auth');
      }
    }, 5000); // 5 second timeout

    return () => clearTimeout(timeout);
  }, [isInitialized]);

  // Show loading spinner while auth state is being determined
  if (loading || !isInitialized) {
    return <LoadingSpinner />;
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: {
        duration: 0.3
      }
    }
  };

  const renderContent = () => {
    if (!currentUser) {
      return (
        <AuthSection 
          onAuthSuccess={() => setActiveView('dashboard')}
        />
      );
    }

    switch (activeView) {
      case 'profile':
        return (
          <ProfileSection 
            user={currentUser}
            userProfile={userProfile}
            onBackToDashboard={() => setActiveView('dashboard')}
          />
        );
      case 'dashboard':
      default:
        return (
          <DashboardContent 
            user={currentUser}
            userProfile={userProfile}
            onViewProfile={() => setActiveView('profile')}
          />
        );
    }
  };

  return (
    <div className={cn(
      "min-h-screen bg-gradient-to-br from-background via-muted/20 to-background",
      className
    )}>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentUser?.uid || 'anonymous'}-${activeView}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="min-h-screen"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default UserDashboard;
