import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const AuthTestComponent: React.FC = () => {
  const auth = useAuth();
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('password123');
  const [displayName, setDisplayName] = useState('Test User');
  const [resetEmail, setResetEmail] = useState('');

  const handleLogin = async () => {
    try {
      await auth.login(email, password);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleSignup = async () => {
    try {
      await auth.signup(email, password, displayName);
    } catch (error) {
      console.error('Signup failed:', error);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await auth.loginWithGoogle();
    } catch (error) {
      console.error('Google login failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleResetPassword = async () => {
    try {
      await auth.resetPassword(resetEmail);
    } catch (error) {
      console.error('Reset password failed:', error);
    }
  };

  if (auth.loading) {
    return (
      <Card className="w-full max-w-md mx-auto mt-8">
        <CardContent className="p-6">
          <div className="text-center">Loading authentication...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>🔐 Auth Test Component</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Current User:</strong> {auth.currentUser?.email || 'Not logged in'}
            </div>
            <div>
              <strong>Loading:</strong> {auth.loading ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Is Admin:</strong> {auth.isAdmin() ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Display Name:</strong> {auth.userProfile?.displayName || 'N/A'}
            </div>
          </div>
        </CardContent>
      </Card>

      {!auth.currentUser ? (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Login Form */}
          <Card>
            <CardHeader>
              <CardTitle>Login</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button onClick={handleLogin} className="w-full">
                Login
              </Button>
              <Button onClick={handleGoogleLogin} variant="outline" className="w-full">
                Login with Google
              </Button>
            </CardContent>
          </Card>

          {/* Signup Form */}
          <Card>
            <CardHeader>
              <CardTitle>Sign Up</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                type="text"
                placeholder="Display Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button onClick={handleSignup} className="w-full">
                Sign Up
              </Button>
            </CardContent>
          </Card>

          {/* Password Reset */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Reset Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                type="email"
                placeholder="Email for password reset"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
              />
              <Button onClick={handleResetPassword} variant="outline">
                Send Reset Email
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Welcome, {auth.userProfile?.displayName || auth.currentUser.email}!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm space-y-2">
              <p><strong>Email:</strong> {auth.currentUser.email}</p>
              <p><strong>Role:</strong> {auth.userProfile?.role || 'user'}</p>
              <p><strong>Created:</strong> {auth.userProfile?.createdAt?.toLocaleDateString() || 'N/A'}</p>
              <p><strong>Last Login:</strong> {auth.userProfile?.lastLogin?.toLocaleDateString() || 'N/A'}</p>
            </div>
            <Button onClick={handleLogout} variant="destructive">
              Logout
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Test Instructions</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <p>1. Try logging in with valid credentials</p>
          <p>2. Test the signup functionality</p>
          <p>3. Test Google login (if configured)</p>
          <p>4. Test password reset</p>
          <p>5. Check if admin features work (if you're an admin)</p>
          <p>6. Test logout functionality</p>
        </CardContent>
      </Card>
    </div>
  );
};
