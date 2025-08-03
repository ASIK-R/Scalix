import React, { useState, useEffect, useRef } from 'react';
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
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Smartphone, 
  QrCode, 
  Copy, 
  Download, 
  Key, 
  Shield, 
  CheckCircle, 
  XCircle, 
  RefreshCw,
  AlertTriangle,
  Info
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import {
  multiFactor,
  PhoneAuthProvider,
  PhoneMultiFactorGenerator,
  RecaptchaVerifier,
  getMultiFactorResolver,
  TotpSecret,
  TotpMultiFactorGenerator
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  deleteDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import QRCode from 'qrcode';

interface TwoFactorAuthProps {
  onComplete?: (enabled: boolean) => void;
}

const TwoFactorAuth: React.FC<TwoFactorAuthProps> = ({ onComplete }) => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [setupMethod, setSetupMethod] = useState<'phone' | 'totp' | null>(null);
  const [showSetupDialog, setShowSetupDialog] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [enrolledFactors, setEnrolledFactors] = useState<any[]>([]);
  
  // Phone setup state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationId, setVerificationId] = useState('');
  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);
  
  // TOTP setup state
  const [totpSecret, setTotpSecret] = useState<TotpSecret | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const [backupCodes, setBackupCodes] = useState<string[]>([]);

  useEffect(() => {
    if (currentUser) {
      checkTwoFactorStatus();
    }
  }, [currentUser]);

  useEffect(() => {
    // Cleanup recaptcha on unmount
    return () => {
      if (recaptchaRef.current) {
        recaptchaRef.current.clear();
      }
    };
  }, []);

  const checkTwoFactorStatus = async () => {
    if (!currentUser) return;
    
    try {
      const multiFactorUser = multiFactor(currentUser);
      setTwoFactorEnabled(multiFactorUser.enrolledFactors.length > 0);
      setEnrolledFactors(multiFactorUser.enrolledFactors);
    } catch (error) {
      console.error('Error checking 2FA status:', error);
    }
  };

  const generateBackupCodes = (): string[] => {
    const codes: string[] = [];
    for (let i = 0; i < 10; i++) {
      // Generate 8-character alphanumeric codes
      codes.push(Math.random().toString(36).substring(2, 10).toUpperCase());
    }
    return codes;
  };

  const saveBackupCodes = async (codes: string[]) => {
    if (!currentUser) return;
    
    try {
      await addDoc(collection(db, 'backupCodes'), {
        userId: currentUser.uid,
        codes: codes,
        createdAt: serverTimestamp(),
        used: codes.map(() => false)
      });
    } catch (error) {
      console.error('Error saving backup codes:', error);
    }
  };

  const startPhoneSetup = async () => {
    if (!currentUser || !phoneNumber) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    try {
      // Create recaptcha verifier
      const recaptchaVerifier = new RecaptchaVerifier(
        'recaptcha-container',
        {
          size: 'invisible',
          callback: () => {
            console.log('Recaptcha verified');
          }
        },
        auth
      );
      
      recaptchaRef.current = recaptchaVerifier;

      const phoneAuthProvider = new PhoneAuthProvider(auth);
      const phoneInfoOptions = {
        phoneNumber: phoneNumber,
        session: await multiFactor(currentUser).getSession()
      };

      const verificationId = await phoneAuthProvider.verifyPhoneNumber(
        phoneInfoOptions,
        recaptchaVerifier
      );
      
      setVerificationId(verificationId);
      toast.success('Verification code sent to your phone');
    } catch (error: any) {
      console.error('Phone setup error:', error);
      toast.error(error.message || 'Failed to send verification code');
    } finally {
      setLoading(false);
    }
  };

  const verifyPhoneCode = async () => {
    if (!verificationId || !verificationCode) {
      toast.error('Please enter the verification code');
      return;
    }

    setLoading(true);
    try {
      const phoneAuthCredential = PhoneAuthProvider.credential(verificationId, verificationCode);
      const multiFactorAssertion = PhoneMultiFactorGenerator.assertion(phoneAuthCredential);
      
      await multiFactor(currentUser!).enroll(multiFactorAssertion, { 
        displayName: 'Phone Number' 
      });

      // Generate and save backup codes
      const codes = generateBackupCodes();
      setBackupCodes(codes);
      await saveBackupCodes(codes);
      
      setTwoFactorEnabled(true);
      setShowBackupCodes(true);
      toast.success('Phone-based 2FA enabled successfully!');
      onComplete?.(true);
    } catch (error: any) {
      console.error('Phone verification error:', error);
      toast.error(error.message || 'Failed to verify phone number');
    } finally {
      setLoading(false);
    }
  };

  const startTotpSetup = async () => {
    if (!currentUser) return;

    setLoading(true);
    try {
      const multiFactorUser = multiFactor(currentUser);
      const multiFactorSession = await multiFactorUser.getSession();
      
      const secret = await TotpMultiFactorGenerator.generateSecret(multiFactorSession);
      setTotpSecret(secret);
      
      // Generate QR code URL
      const qrCodeUrl = secret.generateQrCodeUrl(
        currentUser.email || 'user@example.com',
        'Scalix Security'
      );
      
      // Generate QR code image
      const qrImage = await QRCode.toDataURL(qrCodeUrl);
      setQrCodeUrl(qrImage);
      
      toast.success('Scan the QR code with your authenticator app');
    } catch (error: any) {
      console.error('TOTP setup error:', error);
      toast.error(error.message || 'Failed to generate TOTP secret');
    } finally {
      setLoading(false);
    }
  };

  const verifyTotpCode = async () => {
    if (!totpSecret || !totpCode) {
      toast.error('Please enter the code from your authenticator app');
      return;
    }

    setLoading(true);
    try {
      const multiFactorAssertion = TotpMultiFactorGenerator.assertionForEnrollment(
        totpSecret,
        totpCode
      );
      
      await multiFactor(currentUser!).enroll(multiFactorAssertion, { 
        displayName: 'Authenticator App' 
      });

      // Generate and save backup codes
      const codes = generateBackupCodes();
      setBackupCodes(codes);
      await saveBackupCodes(codes);
      
      setTwoFactorEnabled(true);
      setShowBackupCodes(true);
      toast.success('Authenticator app 2FA enabled successfully!');
      onComplete?.(true);
    } catch (error: any) {
      console.error('TOTP verification error:', error);
      toast.error(error.message || 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const disable2FA = async () => {
    if (!currentUser || enrolledFactors.length === 0) return;

    setLoading(true);
    try {
      const multiFactorUser = multiFactor(currentUser);
      
      // Remove all enrolled factors
      for (const factor of enrolledFactors) {
        await multiFactorUser.unenroll(factor);
      }
      
      // Delete backup codes
      const backupCodesRef = collection(db, 'backupCodes');
      const q = query(backupCodesRef, where('userId', '==', currentUser.uid));
      const snapshot = await getDocs(q);
      
      const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deletePromises);
      
      setTwoFactorEnabled(false);
      setEnrolledFactors([]);
      setBackupCodes([]);
      toast.success('Two-factor authentication disabled');
      onComplete?.(false);
    } catch (error: any) {
      console.error('Disable 2FA error:', error);
      toast.error(error.message || 'Failed to disable 2FA');
    } finally {
      setLoading(false);
    }
  };

  const copyBackupCodes = () => {
    const codesText = backupCodes.join('\n');
    navigator.clipboard.writeText(codesText);
    toast.success('Backup codes copied to clipboard');
  };

  const downloadBackupCodes = () => {
    const codesText = backupCodes.map((code, index) => 
      `${index + 1}. ${code}`
    ).join('\n');
    
    const blob = new Blob([
      `Scalix Security - 2FA Backup Codes\n\n${codesText}\n\nKeep these codes in a safe place. Each code can only be used once.`
    ], { type: 'text/plain' });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scalix-2fa-backup-codes.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Backup codes downloaded');
  };

  const openSetupDialog = (method: 'phone' | 'totp') => {
    setSetupMethod(method);
    setShowSetupDialog(true);
    
    if (method === 'totp') {
      startTotpSetup();
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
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
                onClick={disable2FA}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Disabling...
                  </>
                ) : (
                  'Disable 2FA'
                )}
              </Button>
            ) : (
              <div className="space-x-2">
                <Button 
                  variant="outline"
                  onClick={() => openSetupDialog('phone')}
                  disabled={loading}
                >
                  <Smartphone className="mr-2 h-4 w-4" />
                  Phone
                </Button>
                <Button 
                  onClick={() => openSetupDialog('totp')}
                  disabled={loading}
                >
                  <QrCode className="mr-2 h-4 w-4" />
                  Authenticator App
                </Button>
              </div>
            )}
          </div>

          {twoFactorEnabled && enrolledFactors.length > 0 && (
            <div className="space-y-2">
              <Label>Enrolled Methods:</Label>
              <div className="space-y-2">
                {enrolledFactors.map((factor, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center space-x-2">
                      {factor.factorId === 'phone' ? (
                        <Smartphone className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Key className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className="text-sm">{factor.displayName || 'Unknown Method'}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {factor.factorId === 'phone' ? 'SMS' : 'TOTP'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Setup Dialog */}
      <Dialog open={showSetupDialog} onOpenChange={setShowSetupDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              {setupMethod === 'phone' ? (
                <Smartphone className="h-5 w-5" />
              ) : (
                <QrCode className="h-5 w-5" />
              )}
              <span>
                Enable {setupMethod === 'phone' ? 'Phone' : 'Authenticator App'} 2FA
              </span>
            </DialogTitle>
            <DialogDescription>
              {setupMethod === 'phone' 
                ? 'Enter your phone number to receive verification codes'
                : 'Scan the QR code with your authenticator app'
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {setupMethod === 'phone' ? (
              <>
                {!verificationId ? (
                  <div className="space-y-2">
                    <Label htmlFor="phone-number">Phone Number</Label>
                    <Input
                      id="phone-number"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                    />
                    <Button 
                      onClick={startPhoneSetup} 
                      disabled={loading || !phoneNumber}
                      className="w-full"
                    >
                      {loading ? (
                        <>
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Send Verification Code'
                      )}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label htmlFor="verification-code">Verification Code</Label>
                    <Input
                      id="verification-code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      placeholder="Enter 6-digit code"
                      maxLength={6}
                    />
                    <Button 
                      onClick={verifyPhoneCode} 
                      disabled={loading || !verificationCode}
                      className="w-full"
                    >
                      {loading ? (
                        <>
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        'Verify Code'
                      )}
                    </Button>
                  </div>
                )}
                <div id="recaptcha-container"></div>
              </>
            ) : (
              <>
                {qrCodeUrl && (
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <div className="p-4 bg-white rounded-lg">
                        <img src={qrCodeUrl} alt="QR Code" className="w-48 h-48" />
                      </div>
                    </div>
                    
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription className="text-sm">
                        Scan this QR code with Google Authenticator, Authy, or any compatible TOTP app.
                      </AlertDescription>
                    </Alert>
                    
                    <div className="space-y-2">
                      <Label htmlFor="totp-code">Enter Code from App</Label>
                      <Input
                        id="totp-code"
                        value={totpCode}
                        onChange={(e) => setTotpCode(e.target.value)}
                        placeholder="Enter 6-digit code"
                        maxLength={6}
                      />
                    </div>
                    
                    <Button 
                      onClick={verifyTotpCode} 
                      disabled={loading || !totpCode}
                      className="w-full"
                    >
                      {loading ? (
                        <>
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        'Verify & Enable 2FA'
                      )}
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Backup Codes Dialog */}
      <Dialog open={showBackupCodes} onOpenChange={setShowBackupCodes}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Key className="h-5 w-5" />
              <span>Backup Codes</span>
            </DialogTitle>
            <DialogDescription>
              Save these backup codes in a safe place. You can use them to access your account if you lose access to your phone or authenticator app.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Important:</strong> Each backup code can only be used once. Store them securely and don't share them with anyone.
              </AlertDescription>
            </Alert>
            
            <div className="bg-muted p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                {backupCodes.map((code, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span>{index + 1}.</span>
                    <span>{code}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={copyBackupCodes}
                className="flex-1"
              >
                <Copy className="mr-2 h-4 w-4" />
                Copy Codes
              </Button>
              <Button
                variant="outline"
                onClick={downloadBackupCodes}
                className="flex-1"
              >
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
            
            <Button 
              onClick={() => {
                setShowBackupCodes(false);
                setShowSetupDialog(false);
              }}
              className="w-full"
            >
              I've Saved My Backup Codes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TwoFactorAuth;
