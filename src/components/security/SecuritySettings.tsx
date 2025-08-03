import React, { useState, useEffect } from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { 
  Shield, 
  Key, 
  Smartphone, 
  Monitor, 
  Trash2, 
  AlertTriangle,
  Eye,
  EyeOff,
  Wifi,
  MapPin,
  Clock,
  LogOut,
  CheckCircle,
  XCircle,
  QrCode,
  Copy,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  updatePassword, 
  reauthenticateWithCredential, 
  EmailAuthProvider,
  deleteUser,
  multiFactor,
  PhoneAuthProvider,
  PhoneMultiFactorGenerator,
  RecaptchaVerifier,
  getMultiFactorResolver
} from 'firebase/auth';
import { 
  doc, 
  deleteDoc, 
  collection, 
  query, 
  where, 
  getDocs, 
  updateDoc,
  arrayRemove,
  serverTimestamp,
  addDoc,
  onSnapshot,
  orderBy
} from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

interface SecuritySettingsProps {
  className?: string;
}

interface SessionInfo {
  id: string;
  deviceType: string;
  browser: string;
  location: string;
  lastActive: Date;
  ipAddress: string;
  current: boolean;
}

const SecuritySettings: React.FC<SecuritySettingsProps> = ({ className }) => {
  const { currentUser, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  
  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // 2FA state
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationId, setVerificationId] = useState('');
  const [showQRCode, setShowQRCode] = useState(false);
  const [backupCodes, setBackupCodes] = useState<string[]>([]);

  // Sessions state
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [loadingSessions, setLoadingSessions] = useState(true);

  // Account deletion state
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [deletionPassword, setDeletionPassword] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadActiveSessions();
      checkTwoFactorStatus();
    }
  }, [currentUser]);

  const loadActiveSessions = async () => {
    if (!currentUser) return;
    
    try {
      setLoadingSessions(true);
      const sessionsRef = collection(db, 'userSessions');
      const q = query(
        sessionsRef, 
        where('userId', '==', currentUser.uid),
        orderBy('lastActive', 'desc')
      );
      
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const sessionData: SessionInfo[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          sessionData.push({
            id: doc.id,
            deviceType: data.deviceType || 'Unknown Device',
            browser: data.browser || 'Unknown Browser',
            location: data.location || 'Unknown Location',
            lastActive: data.lastActive?.toDate() || new Date(),
            ipAddress: data.ipAddress || 'Unknown IP',
            current: data.current || false
          });
        });
        setSessions(sessionData);
        setLoadingSessions(false);
      });

      return () => unsubscribe();
    } catch (error) {
      console.error('Error loading sessions:', error);
      toast.error('Failed to load active sessions');
      setLoadingSessions(false);
    }
  };

  const checkTwoFactorStatus = async () => {
    if (!currentUser) return;
    
    try {
      const multiFactorUser = multiFactor(currentUser);
      setTwoFactorEnabled(multiFactorUser.enrolledFactors.length > 0);
    } catch (error) {
      console.error('Error checking 2FA status:', error);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    try {
      // Re-authenticate user
      const credential = EmailAuthProvider.credential(
        currentUser.email!,
        passwordData.currentPassword
      );
      await reauthenticateWithCredential(currentUser, credential);
      
      // Update password
      await updatePassword(currentUser, passwordData.newPassword);
      
      toast.success('Password updated successfully');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      console.error('Password update error:', error);
      if (error instanceof Error && 'code' in error && error.code === 'auth/wrong-password') {
        toast.error('Current password is incorrect');
      } else {
        toast.error('Failed to update password');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEnable2FA = async () => {
    if (!currentUser) return;
    
    setLoading(true);
    try {
      const multiFactorUser = multiFactor(currentUser);
      const phoneAuthCredential = PhoneAuthProvider.credential(verificationId, verificationCode);
      const multiFactorAssertion = PhoneMultiFactorGenerator.assertion(phoneAuthCredential);
      
      await multiFactorUser.enroll(multiFactorAssertion, { displayName: 'Personal Phone' });
      
      // Generate backup codes
      const codes = generateBackupCodes();
      setBackupCodes(codes);
      
      // Save backup codes to Firestore
      await addDoc(collection(db, 'backupCodes'), {
        userId: currentUser.uid,
        codes: codes,
        createdAt: serverTimestamp()
      });
      
      setTwoFactorEnabled(true);
      toast.success('Two-factor authentication enabled successfully');
    } catch (error) {
      console.error('2FA enrollment error:', error);
      toast.error('Failed to enable two-factor authentication');
    } finally {
      setLoading(false);
    }
  };

  const handleDisable2FA = async () => {
    if (!currentUser) return;
    
    setLoading(true);
    try {
      const multiFactorUser = multiFactor(currentUser);
      if (multiFactorUser.enrolledFactors.length > 0) {
        await multiFactorUser.unenroll(multiFactorUser.enrolledFactors[0]);
        
        // Remove backup codes
        const backupCodesRef = collection(db, 'backupCodes');
        const q = query(backupCodesRef, where('userId', '==', currentUser.uid));
        const snapshot = await getDocs(q);
        
        snapshot.forEach(async (doc) => {
          await deleteDoc(doc.ref);
        });
        
        setTwoFactorEnabled(false);
        setBackupCodes([]);
        toast.success('Two-factor authentication disabled');
      }
    } catch (error) {
      console.error('2FA disable error:', error);
      toast.error('Failed to disable two-factor authentication');
    } finally {
      setLoading(false);
    }
  };

  const generateBackupCodes = (): string[] => {
    const codes: string[] = [];
    for (let i = 0; i < 10; i++) {
      codes.push(Math.random().toString(36).substring(2, 10).toUpperCase());
    }
    return codes;
  };

  const terminateSession = async (sessionId: string) => {
    try {
      await deleteDoc(doc(db, 'userSessions', sessionId));
      toast.success('Session terminated successfully');
    } catch (error) {
      console.error('Error terminating session:', error);
      toast.error('Failed to terminate session');
    }
  };

  const terminateAllOtherSessions = async () => {
    if (!currentUser) return;
    
    try {
      const sessionsRef = collection(db, 'userSessions');
      const q = query(
        sessionsRef, 
        where('userId', '==', currentUser.uid),
        where('current', '==', false)
      );
      
      const snapshot = await getDocs(q);
      const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      
      await Promise.all(deletePromises);
      toast.success('All other sessions terminated');
    } catch (error) {
      console.error('Error terminating sessions:', error);
      toast.error('Failed to terminate sessions');
    }
  };

  const handleAccountDeletion = async () => {
    if (!currentUser) return;
    
    if (deleteConfirmation !== 'DELETE') {
      toast.error('Please type DELETE to confirm account deletion');
      return;
    }

    setLoading(true);
    try {
      // Re-authenticate user
      const credential = EmailAuthProvider.credential(
        currentUser.email!,
        deletionPassword
      );
      await reauthenticateWithCredential(currentUser, credential);
      
      // Delete user data from Firestore
      await deleteUserData(currentUser.uid);
      
      // Delete user account
      await deleteUser(currentUser);
      
      toast.success('Account deleted successfully');
    } catch (error) {
      console.error('Account deletion error:', error);
      if (error instanceof Error && 'code' in error && error.code === 'auth/wrong-password') {
        toast.error('Password is incorrect');
      } else {
        toast.error('Failed to delete account');
      }
    } finally {
      setLoading(false);
      setShowDeleteDialog(false);
    }
  };

  const deleteUserData = async (userId: string) => {
    try {
      // Delete user profile
      await deleteDoc(doc(db, 'users', userId));
      
      // Delete user sessions
      const sessionsRef = collection(db, 'userSessions');
      const sessionsQuery = query(sessionsRef, where('userId', '==', userId));
      const sessionsSnapshot = await getDocs(sessionsQuery);
      
      const deletePromises = sessionsSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deletePromises);
      
      // Delete backup codes
      const backupCodesRef = collection(db, 'backupCodes');
      const backupQuery = query(backupCodesRef, where('userId', '==', userId));
      const backupSnapshot = await getDocs(backupQuery);
      
      const backupDeletePromises = backupSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(backupDeletePromises);
      
      // Delete any other user-related data (orders, preferences, etc.)
      // Add more collections as needed
      
    } catch (error) {
      console.error('Error deleting user data:', error);
      throw error;
    }
  };

  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const copyBackupCodes = () => {
    const codesText = backupCodes.join('\n');
    navigator.clipboard.writeText(codesText);
    toast.success('Backup codes copied to clipboard');
  };

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center p-8">
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Please sign in to access security settings.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="flex items-center space-x-2">
        <Shield className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Security Settings</h2>
      </div>

      <Tabs defaultValue="password" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="2fa">Two-Factor Auth</TabsTrigger>
          <TabsTrigger value="sessions">Active Sessions</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>

        <TabsContent value="password">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Key className="h-5 w-5" />
                <span>Change Password</span>
              </CardTitle>
              <CardDescription>
                Update your password to keep your account secure
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <div className="relative">
                    <Input
                      id="current-password"
                      type={showPasswords.current ? 'text' : 'password'}
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData(prev => ({
                        ...prev,
                        currentPassword: e.target.value
                      }))}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => togglePasswordVisibility('current')}
                    >
                      {showPasswords.current ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <div className="relative">
                    <Input
                      id="new-password"
                      type={showPasswords.new ? 'text' : 'password'}
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData(prev => ({
                        ...prev,
                        newPassword: e.target.value
                      }))}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => togglePasswordVisibility('new')}
                    >
                      {showPasswords.new ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <div className="relative">
                    <Input
                      id="confirm-password"
                      type={showPasswords.confirm ? 'text' : 'password'}
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData(prev => ({
                        ...prev,
                        confirmPassword: e.target.value
                      }))}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => togglePasswordVisibility('confirm')}
                    >
                      {showPasswords.confirm ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    'Update Password'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="2fa">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Smartphone className="h-5 w-5" />
                <span>Two-Factor Authentication</span>
              </CardTitle>
              <CardDescription>
                {twoFactorEnabled 
                  ? 'Two-factor authentication is enabled for your account'
                  : 'Add an extra layer of security to your account'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span>Status:</span>
                  <Badge variant={twoFactorEnabled ? 'default' : 'secondary'}>
                    {twoFactorEnabled ? (
                      <>
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Enabled
                      </>
                    ) : (
                      <>
                        <XCircle className="mr-1 h-3 w-3" />
                        Disabled
                      </>
                    )}
                  </Badge>
                </div>
                
                {twoFactorEnabled ? (
                  <Button 
                    variant="destructive" 
                    onClick={handleDisable2FA}
                    disabled={loading}
                  >
                    Disable 2FA
                  </Button>
                ) : (
                  <Button onClick={() => setShowQRCode(true)}>
                    Enable 2FA
                  </Button>
                )}
              </div>

              {twoFactorEnabled && backupCodes.length > 0 && (
                <div className="space-y-2">
                  <Label>Backup Codes</Label>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                      {backupCodes.map((code, index) => (
                        <div key={index}>{code}</div>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={copyBackupCodes}
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy Codes
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Store these backup codes in a safe place. You can use them to access your account if you lose your phone.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sessions">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Monitor className="h-5 w-5" />
                <span>Active Sessions</span>
              </CardTitle>
              <CardDescription>
                Manage devices and browsers that are signed into your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loadingSessions ? (
                <div className="flex items-center justify-center p-8">
                  <RefreshCw className="h-6 w-6 animate-spin" />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      {sessions.length} active session{sessions.length !== 1 ? 's' : ''}
                    </span>
                    {sessions.filter(s => !s.current).length > 0 && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={terminateAllOtherSessions}
                      >
                        Terminate All Others
                      </Button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {sessions.map((session) => (
                      <motion.div
                        key={session.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="flex-shrink-0">
                            {session.deviceType.toLowerCase().includes('mobile') ? (
                              <Smartphone className="h-5 w-5 text-muted-foreground" />
                            ) : (
                              <Monitor className="h-5 w-5 text-muted-foreground" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">{session.browser}</span>
                              {session.current && (
                                <Badge variant="secondary" className="text-xs">
                                  Current
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-1">
                                <MapPin className="h-3 w-3" />
                                <span>{session.location}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Wifi className="h-3 w-3" />
                                <span>{session.ipAddress}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{session.lastActive.toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {!session.current && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => terminateSession(session.id)}
                          >
                            <LogOut className="h-4 w-4" />
                          </Button>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trash2 className="h-5 w-5 text-destructive" />
                <span>Delete Account</span>
              </CardTitle>
              <CardDescription>
                Permanently delete your account and all associated data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Warning:</strong> This action is irreversible. All your data, including profile information, sessions, and preferences will be permanently deleted.
                </AlertDescription>
              </Alert>
              
              <Button 
                variant="destructive" 
                onClick={() => setShowDeleteDialog(true)}
                className="w-full"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete My Account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Account Deletion Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <span>Delete Account</span>
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="delete-confirmation">
                Type <strong>DELETE</strong> to confirm:
              </Label>
              <Input
                id="delete-confirmation"
                value={deleteConfirmation}
                onChange={(e) => setDeleteConfirmation(e.target.value)}
                placeholder="DELETE"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="deletion-password">
                Enter your password to confirm:
              </Label>
              <Input
                id="deletion-password"
                type="password"
                value={deletionPassword}
                onChange={(e) => setDeletionPassword(e.target.value)}
                placeholder="Your password"
              />
            </div>
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleAccountDeletion}
              disabled={loading || deleteConfirmation !== 'DELETE' || !deletionPassword}
              className="bg-destructive hover:bg-destructive/90"
            >
              {loading ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete Account'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* 2FA Setup Dialog */}
      <Dialog open={showQRCode} onOpenChange={setShowQRCode}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enable Two-Factor Authentication</DialogTitle>
            <DialogDescription>
              Scan the QR code with your authenticator app or enter your phone number
            </DialogDescription>
          </DialogHeader>
          
          {/* This would contain the actual 2FA setup flow */}
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="bg-muted p-8 rounded-lg">
                <QrCode className="h-32 w-32 text-muted-foreground" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone-number">Phone Number</Label>
              <Input
                id="phone-number"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="verification-code">Verification Code</Label>
              <Input
                id="verification-code"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="Enter 6-digit code"
              />
            </div>
            
            <Button onClick={handleEnable2FA} disabled={loading} className="w-full">
              {loading ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Enabling...
                </>
              ) : (
                'Enable 2FA'
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SecuritySettings;
