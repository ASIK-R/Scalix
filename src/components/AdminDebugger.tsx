import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const AdminDebugger: React.FC = () => {
  const { userProfile, currentUser, isAdmin, makeUserAdmin } = useAuth();

  const debugInfo = {
    isAuthenticated: !!currentUser,
    currentUserEmail: currentUser?.email || 'Not logged in',
    currentUserUID: currentUser?.uid || 'N/A',
    userProfileExists: !!userProfile,
    userProfileEmail: userProfile?.email || 'N/A',
    userProfileRole: userProfile?.role || 'N/A',
    isAdminResult: isAdmin(),
    adminEmails: ['begomj70@gmail.com', 'admin@test.com', 'test@admin.com', 'asik141491@gmail.com'],
    adminUIDs: ['kCCzkVvWkmbhm8bsTjL0rMiKGtP2'],
    currentEmailInAdminList: false,
    currentUIDInAdminList: false,
    bypassEnabled: localStorage.getItem('testAdminBypass') === 'true'
  };

  // Check if current user email/UID is in admin lists
  if (currentUser) {
    debugInfo.currentEmailInAdminList = debugInfo.adminEmails.includes(currentUser.email || '');
    debugInfo.currentUIDInAdminList = debugInfo.adminUIDs.includes(currentUser.uid);
  }

  const enableBypass = () => {
    localStorage.setItem('testAdminBypass', 'true');
    toast.success('Admin bypass enabled for testing!');
    // Force re-render by updating a dummy state or calling window.location.reload()
    window.location.reload();
  };

  const disableBypass = () => {
    localStorage.removeItem('testAdminBypass');
    toast.success('Admin bypass disabled!');
    window.location.reload();
  };

  const promoteCurrentUser = async () => {
    if (!currentUser?.email) {
      toast.error('No user logged in');
      return;
    }

    try {
      await makeUserAdmin(currentUser.email);
      toast.success('User promoted to admin');
      window.location.reload();
    } catch (error) {
      toast.error('Failed to promote user: ' + (error as Error).message);
    }
  };

  const checkFirestoreRole = () => {
    console.log('🔥 Current Auth State:', {
      currentUser: currentUser,
      userProfile: userProfile,
      isAdmin: isAdmin()
    });
    
    if (userProfile) {
      console.log('🔥 User Profile Details:', JSON.stringify(userProfile, null, 2));
    }
    
    toast.info('Check console for detailed auth state');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            🔧 Admin Role Debugger
            <Badge variant={debugInfo.isAdminResult ? "default" : "secondary"}>
              {debugInfo.isAdminResult ? "ADMIN" : "NOT ADMIN"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Authentication Status</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Authenticated:</span>
                  <Badge variant={debugInfo.isAuthenticated ? "default" : "destructive"}>
                    {debugInfo.isAuthenticated ? "Yes" : "No"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>User Email:</span>
                  <span className="font-mono text-xs">{debugInfo.currentUserEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span>User UID:</span>
                  <span className="font-mono text-xs">{debugInfo.currentUserUID}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Profile Status</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Profile Exists:</span>
                  <Badge variant={debugInfo.userProfileExists ? "default" : "destructive"}>
                    {debugInfo.userProfileExists ? "Yes" : "No"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Profile Email:</span>
                  <span className="font-mono text-xs">{debugInfo.userProfileEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span>Profile Role:</span>
                  <Badge variant={debugInfo.userProfileRole === 'admin' ? "default" : "secondary"}>
                    {debugInfo.userProfileRole}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold text-sm mb-2">Admin List Verification</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Email in Admin List:</span>
                  <Badge variant={debugInfo.currentEmailInAdminList ? "default" : "secondary"}>
                    {debugInfo.currentEmailInAdminList ? "Yes" : "No"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>UID in Admin List:</span>
                  <Badge variant={debugInfo.currentUIDInAdminList ? "default" : "secondary"}>
                    {debugInfo.currentUIDInAdminList ? "Yes" : "No"}
                  </Badge>
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <span>Bypass Enabled:</span>
                  <Badge variant={debugInfo.bypassEnabled ? "default" : "secondary"}>
                    {debugInfo.bypassEnabled ? "Yes" : "No"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Final isAdmin():</span>
                  <Badge variant={debugInfo.isAdminResult ? "default" : "destructive"}>
                    {debugInfo.isAdminResult ? "TRUE" : "FALSE"}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold text-sm mb-2">Admin Email List</h3>
            <div className="text-xs font-mono bg-gray-50 p-2 rounded">
              {debugInfo.adminEmails.map((email, i) => (
                <div key={i} className={currentUser?.email === email ? 'text-green-600 font-bold' : ''}>
                  {email} {currentUser?.email === email && '← Current User'}
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-4 space-y-2">
            <h3 className="font-semibold text-sm">Debug Actions</h3>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={checkFirestoreRole}>
                Check Console Logs
              </Button>
              
              {!debugInfo.bypassEnabled ? (
                <Button variant="default" size="sm" onClick={enableBypass}>
                  Enable Admin Bypass
                </Button>
              ) : (
                <Button variant="secondary" size="sm" onClick={disableBypass}>
                  Disable Admin Bypass
                </Button>
              )}
              
              {debugInfo.isAuthenticated && !debugInfo.isAdminResult && (
                <Button variant="destructive" size="sm" onClick={promoteCurrentUser}>
                  Force Promote to Admin
                </Button>
              )}
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold text-sm mb-2">Troubleshooting Steps</h3>
            <div className="text-sm space-y-1 text-gray-600">
              <p>1. Ensure you're logged in with email: <strong>asik141491@gmail.com</strong></p>
              <p>2. Check if your user profile exists in Firestore</p>
              <p>3. Verify the profile role field is set to 'admin'</p>
              <p>4. Use admin bypass for testing if needed</p>
              <p>5. Check browser console for detailed auth logs</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDebugger;
