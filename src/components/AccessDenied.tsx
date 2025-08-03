import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';

interface AccessDeniedProps {
  /**
   * Custom title for the access denied message
   */
  title?: string;
  /**
   * Custom message explaining why access is denied
   */
  message?: string;
  /**
   * Required role that the user needs to access the resource
   */
  requiredRole?: 'user' | 'admin';
  /**
   * Whether to show the current user's role
   */
  showUserRole?: boolean;
  /**
   * Custom action buttons (replaces default buttons if provided)
   */
  customActions?: React.ReactNode;
  /**
   * Additional CSS classes for the container
   */
  className?: string;
}

const AccessDenied: React.FC<AccessDeniedProps> = ({
  title = "Access Denied",
  message,
  requiredRole = 'admin',
  showUserRole = true,
  customActions,
  className = ""
}) => {
  const { userProfile } = useAuth();

  const defaultMessage = requiredRole === 'admin' 
    ? "You need administrator privileges to access this page. Please contact your system administrator if you believe you should have access to this resource."
    : "You don't have the required permissions to access this page. Please ensure you have the proper role assigned to your account.";

  const finalMessage = message || defaultMessage;

  const defaultActions = (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Button 
        variant="outline" 
        onClick={() => window.history.back()}
        className="flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Go Back
      </Button>
      <Button 
        asChild
        className="flex items-center gap-2"
        variant="default"
      >
        <Link to="/">
          <Home className="h-4 w-4" />
          Go to Home
        </Link>
      </Button>
    </div>
  );

  return (
    <div className={`min-h-screen bg-background flex items-center justify-center p-4 ${className}`}>
      <Card className="max-w-md w-full border-destructive/20 shadow-lg">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 border border-destructive/20">
            <ShieldAlert className="h-8 w-8 text-destructive" />
          </div>
          <CardTitle className="text-xl text-destructive font-semibold">
            {title}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="text-center space-y-6">
          <div className="space-y-3">
            <p className="text-muted-foreground leading-relaxed">
              {finalMessage}
            </p>
            
            {showUserRole && (
              <div className="bg-muted/30 rounded-lg p-4 space-y-2 border">
                <div className="text-sm text-muted-foreground space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Required Role:</span>
                    <span className="capitalize font-semibold text-primary">
                      {requiredRole}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Your Role:</span>
                    <span className={`capitalize font-semibold ${
                      userProfile?.role === requiredRole 
                        ? 'text-green-600' 
                        : 'text-orange-600'
                    }`}>
                      {userProfile?.role || 'Unknown'}
                    </span>
                  </div>
                  {userProfile?.displayName && (
                    <div className="flex justify-between items-center pt-1 border-t border-border">
                      <span className="font-medium">Logged in as:</span>
                      <span className="font-semibold text-foreground">
                        {userProfile.displayName}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {customActions || defaultActions}
        </CardContent>
      </Card>
    </div>
  );
};

export default AccessDenied;
