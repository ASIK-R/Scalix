import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Shield, 
  User, 
  Settings, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Crown,
  Key,
  Database,
  Bug,
  Loader2
} from 'lucide-react';

const AdminProfileTest: React.FC = () => {
  const { 
    currentUser, 
    userProfile, 
    loading, 
    isAdmin, 
    login, 
    signup, 
    loginWithGoogle, 
    logout,
    makeUserAdmin
  } = useAuth();
  
  const [testResults, setTestResults] = useState<Array<{
    test: string;
    status: 'pass' | 'fail' | 'warning';
    message: string;
  }>>([]);
  const [testingInProgress, setTestingInProgress] = useState(false);
  const [promotionEmail, setPromotionEmail] = useState('');

  // Test functions
  const runAdminTests = async () => {
    setTestingInProgress(true);
    const results: Array<{test: string; status: 'pass' | 'fail' | 'warning'; message: string}> = [];

    // Test 1: Check if user is authenticated
    if (currentUser) {
      results.push({
        test: 'User Authentication',
        status: 'pass',
        message: `User authenticated as: ${currentUser.email}`
      });
    } else {
      results.push({
        test: 'User Authentication',
        status: 'fail',
        message: 'No user is currently authenticated'
      });
    }

    // Test 2: Check user profile exists
    if (userProfile) {
      results.push({
        test: 'User Profile',
        status: 'pass',
        message: `Profile loaded for: ${userProfile.displayName || userProfile.email}`
      });
    } else {
      results.push({
        test: 'User Profile',
        status: 'fail',
        message: 'User profile not found or not loaded'
      });
    }

    // Test 3: Check admin role detection
    const adminCheck = isAdmin();
    if (adminCheck) {
      results.push({
        test: 'Admin Role Detection',
        status: 'pass',
        message: 'User has admin privileges'
      });
    } else {
      results.push({
        test: 'Admin Role Detection',
        status: userProfile?.role === 'admin' ? 'warning' : 'fail',
        message: userProfile?.role === 'admin' 
          ? 'Profile shows admin role but isAdmin() returns false' 
          : 'User does not have admin role'
      });
    }

    // Test 4: Check if admin emails are properly configured
    const adminEmails = ['begomj70@gmail.com', 'admin@test.com', 'test@admin.com', 'asik141491@gmail.com'];
    const currentEmail = currentUser?.email;
    const isDesignatedAdmin = adminEmails.includes(currentEmail || '');
    
    if (isDesignatedAdmin) {
      results.push({
        test: 'Admin Email Configuration',
        status: 'pass',
        message: `Current email (${currentEmail}) is in admin list`
      });
    } else {
      results.push({
        test: 'Admin Email Configuration',
        status: 'warning',
        message: `Current email (${currentEmail}) is NOT in admin list. Admin emails: ${adminEmails.join(', ')}`
      });
    }

    // Test 5: Check profile role consistency
    if (userProfile) {
      const profileRole = userProfile.role;
      const expectedRole = isDesignatedAdmin ? 'admin' : 'user';
      
      if (profileRole === expectedRole) {
        results.push({
          test: 'Profile Role Consistency',
          status: 'pass',
          message: `Profile role (${profileRole}) matches expected role (${expectedRole})`
        });
      } else {
        results.push({
          test: 'Profile Role Consistency',
          status: 'warning',
          message: `Profile role (${profileRole}) does not match expected role (${expectedRole})`
        });
      }
    }

    // Test 6: Admin bypass functionality (development only)
    if (process.env.NODE_ENV === 'development') {
      const bypassStatus = localStorage.getItem('testAdminBypass');
      results.push({
        test: 'Admin Bypass (Dev Mode)',
        status: bypassStatus === 'true' ? 'pass' : 'warning',
        message: bypassStatus === 'true' 
          ? 'Admin bypass is enabled' 
          : 'Admin bypass is disabled (can be enabled for testing)'
      });
    }

    setTestResults(results);
    setTestingInProgress(false);
  };

  const enableAdminBypass = () => {
    localStorage.setItem('testAdminBypass', 'true');
    runAdminTests(); // Re-run tests to show updated results
  };

  const disableAdminBypass = () => {
    localStorage.removeItem('testAdminBypass');
    runAdminTests(); // Re-run tests to show updated results
  };

  const handlePromoteUser = async () => {
    if (!promotionEmail.trim()) {
      alert('Please enter an email address');
      return;
    }

    try {
      await makeUserAdmin(promotionEmail);
      setPromotionEmail('');
      runAdminTests(); // Re-run tests after promotion
    } catch (error) {
      console.error('Promotion failed:', error);
      alert('Failed to promote user: ' + (error as Error).message);
    }
  };

  const getStatusIcon = (status: 'pass' | 'fail' | 'warning') => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'fail':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: 'pass' | 'fail' | 'warning') => {
    switch (status) {
      case 'pass':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'fail':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Loading Admin Profile Test</h3>
            <p className="text-muted-foreground animate-pulse">Initializing test environment...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground flex items-center justify-center gap-2">
            <Bug className="w-8 h-8 text-primary" />
            Admin & Profile Test Suite
          </h1>
          <p className="text-muted-foreground">
            Comprehensive testing for admin role detection and user profile functionality
          </p>
        </div>

        {/* Current User Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Current User Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Authentication Status</label>
                <div className="flex items-center gap-2 mt-1">
                  {currentUser ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-green-600 font-medium">Authenticated</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-red-600 font-medium">Not Authenticated</span>
                    </>
                  )}
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                <p className="font-medium mt-1">{currentUser?.email || 'Not available'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-muted-foreground">Display Name</label>
                <p className="font-medium mt-1">{userProfile?.displayName || currentUser?.displayName || 'Not set'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-muted-foreground">Role</label>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={userProfile?.role === 'admin' ? 'default' : 'secondary'}>
                    {userProfile?.role || 'Unknown'}
                  </Badge>
                  {userProfile?.role === 'admin' && <Crown className="w-4 h-4 text-yellow-500" />}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Admin Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Admin Status Check
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Admin Detection Result</h3>
                  <p className="text-sm text-muted-foreground">
                    Result from isAdmin() function call
                  </p>
                </div>
                <div className="text-right">
                  {isAdmin() ? (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-semibold">Admin Access Granted</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-red-600">
                      <XCircle className="w-5 h-5" />
                      <span className="font-semibold">Admin Access Denied</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2 pt-4 border-t">
                <Button onClick={runAdminTests} disabled={testingInProgress}>
                  {testingInProgress ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Running Tests...
                    </>
                  ) : (
                    <>
                      <Bug className="w-4 h-4 mr-2" />
                      Run Admin Tests
                    </>
                  )}
                </Button>
                
                {process.env.NODE_ENV === 'development' && (
                  <>
                    <Button 
                      variant="outline" 
                      onClick={enableAdminBypass}
                      disabled={localStorage.getItem('testAdminBypass') === 'true'}
                    >
                      <Key className="w-4 h-4 mr-2" />
                      Enable Admin Bypass
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={disableAdminBypass}
                      disabled={localStorage.getItem('testAdminBypass') !== 'true'}
                    >
                      Disable Admin Bypass
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Promotion (Admin Only) */}
        {isAdmin() && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5" />
                Admin Tools - User Promotion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Promote User to Admin
                  </label>
                  <div className="flex gap-2 mt-2">
                    <input
                      type="email"
                      placeholder="Enter user email to promote"
                      value={promotionEmail}
                      onChange={(e) => setPromotionEmail(e.target.value)}
                      className="flex-1 px-3 py-2 border rounded-md"
                    />
                    <Button onClick={handlePromoteUser}>
                      <Crown className="w-4 h-4 mr-2" />
                      Promote to Admin
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Only current admins can promote other users to admin role
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Test Results */}
        {testResults.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                Test Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {testResults.map((result, index) => (
                  <Alert key={index} className={getStatusColor(result.status)}>
                    <div className="flex items-start gap-3">
                      {getStatusIcon(result.status)}
                      <div className="flex-1">
                        <div className="font-semibold">{result.test}</div>
                        <AlertDescription className="mt-1">
                          {result.message}
                        </AlertDescription>
                      </div>
                    </div>
                  </Alert>
                ))}
              </div>
              
              {/* Summary */}
              <div className="mt-6 pt-4 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Test Summary:</span>
                  <div className="flex gap-4">
                    <span className="text-green-600">
                      ✓ {testResults.filter(r => r.status === 'pass').length} Passed
                    </span>
                    <span className="text-yellow-600">
                      ⚠ {testResults.filter(r => r.status === 'warning').length} Warnings
                    </span>
                    <span className="text-red-600">
                      ✗ {testResults.filter(r => r.status === 'fail').length} Failed
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Links */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Quick Navigation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/profile'}
                className="justify-start"
              >
                <User className="w-4 h-4 mr-2" />
                User Profile
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/admin'}
                className="justify-start"
                disabled={!isAdmin()}
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin Dashboard
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/'}
                className="justify-start"
              >
                Home
              </Button>
              <Button 
                variant="destructive" 
                onClick={logout}
                className="justify-start"
              >
                Logout
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminProfileTest;
