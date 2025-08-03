import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const AuthDebug: React.FC = () => {
  const { currentUser, userProfile, loading, isAdmin } = useAuth();

  const enableAdminBypass = () => {
    localStorage.setItem('testAdminBypass', 'true');
    window.location.reload();
  };

  const disableAdminBypass = () => {
    localStorage.removeItem('testAdminBypass');
    window.location.reload();
  };

  const hasAdminBypass = localStorage.getItem('testAdminBypass') === 'true';

  return (
    <Card className="max-w-2xl mx-auto mt-8">
      <CardHeader>
        <CardTitle>🔍 Authentication Debug Info</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <strong>Loading:</strong> {loading ? 'Yes' : 'No'}
        </div>
        
        <div>
          <strong>Current User:</strong> 
          <pre className="bg-gray-100 p-2 rounded mt-2 text-xs overflow-auto">
            {currentUser ? JSON.stringify({
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName,
              emailVerified: currentUser.emailVerified
            }, null, 2) : 'Not authenticated'}
          </pre>
        </div>
        
        <div>
          <strong>User Profile:</strong>
          <pre className="bg-gray-100 p-2 rounded mt-2 text-xs overflow-auto">
            {userProfile ? JSON.stringify(userProfile, null, 2) : 'No profile data'}
          </pre>
        </div>

        <div>
          <strong>Admin UIDs List:</strong>
          <code className="bg-gray-100 p-1 rounded">['kCCzkVvWkmbhm8bsTjL0rMiKGtP2']</code>
        </div>

        <div>
          <strong>Admin Emails List:</strong>
          <code className="bg-gray-100 p-1 rounded">['begomj70@gmail.com', 'admin@test.com', 'test@admin.com']</code>
        </div>

        <div>
          <strong>Current Admin Status:</strong>
          <span className={`ml-2 px-2 py-1 rounded ${isAdmin() ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {isAdmin() ? 'Admin' : 'Not Admin'}
          </span>
        </div>

        <div>
          <strong>Admin Bypass Status:</strong>
          <span className={`ml-2 px-2 py-1 rounded ${hasAdminBypass ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
            {hasAdminBypass ? 'Enabled' : 'Disabled'}
          </span>
        </div>

        <div className="flex gap-2 mt-4">
          {!hasAdminBypass ? (
            <Button onClick={enableAdminBypass} className="bg-green-600 hover:bg-green-700">
              Enable Admin Bypass (Testing)
            </Button>
          ) : (
            <Button onClick={disableAdminBypass} variant="outline">
              Disable Admin Bypass
            </Button>
          )}
          <a href="/admin" className="inline-block">
            <Button variant="secondary">Go to Admin Dashboard</Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

export default AuthDebug;
