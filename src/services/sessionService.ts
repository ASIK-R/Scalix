import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  query, 
  where, 
  getDocs, 
  updateDoc, 
  serverTimestamp,
  onSnapshot,
  orderBy
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { User } from 'firebase/auth';

export interface SessionInfo {
  id: string;
  userId: string;
  deviceType: string;
  browser: string;
  browserVersion: string;
  operatingSystem: string;
  location: string;
  ipAddress: string;
  userAgent: string;
  current: boolean;
  lastActive: Date;
  createdAt: Date;
}

export class SessionService {
  private static instance: SessionService;
  private currentSessionId: string | null = null;

  private constructor() {}

  public static getInstance(): SessionService {
    if (!SessionService.instance) {
      SessionService.instance = new SessionService();
    }
    return SessionService.instance;
  }

  /**
   * Create a new session for the user
   */
  async createSession(user: User): Promise<string> {
    try {
      const sessionInfo = await this.getDeviceInfo();
      const sessionId = this.generateSessionId();
      
      const sessionData = {
        id: sessionId,
        userId: user.uid,
        ...sessionInfo,
        current: true,
        lastActive: serverTimestamp(),
        createdAt: serverTimestamp()
      };

      // Mark all other sessions as not current
      await this.markOtherSessionsAsInactive(user.uid);

      // Create new session
      await setDoc(doc(db, 'userSessions', sessionId), sessionData);
      
      this.currentSessionId = sessionId;
      
      // Start session heartbeat
      this.startSessionHeartbeat();
      
      return sessionId;
    } catch (error) {
      console.error('Error creating session:', error);
      throw error;
    }
  }

  /**
   * Update the current session's last active timestamp
   */
  async updateSessionActivity(): Promise<void> {
    if (!this.currentSessionId) return;

    try {
      const sessionRef = doc(db, 'userSessions', this.currentSessionId);
      await updateDoc(sessionRef, {
        lastActive: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating session activity:', error);
    }
  }

  /**
   * End the current session
   */
  async endSession(): Promise<void> {
    if (!this.currentSessionId) return;

    try {
      await deleteDoc(doc(db, 'userSessions', this.currentSessionId));
      this.currentSessionId = null;
      this.stopSessionHeartbeat();
    } catch (error) {
      console.error('Error ending session:', error);
    }
  }

  /**
   * Get all active sessions for a user
   */
  async getUserSessions(userId: string): Promise<SessionInfo[]> {
    try {
      const sessionsRef = collection(db, 'userSessions');
      const q = query(
        sessionsRef, 
        where('userId', '==', userId),
        orderBy('lastActive', 'desc')
      );
      
      const snapshot = await getDocs(q);
      const sessions: SessionInfo[] = [];
      
      snapshot.forEach((doc) => {
        const data = doc.data();
        sessions.push({
          id: doc.id,
          userId: data.userId,
          deviceType: data.deviceType,
          browser: data.browser,
          browserVersion: data.browserVersion,
          operatingSystem: data.operatingSystem,
          location: data.location,
          ipAddress: data.ipAddress,
          userAgent: data.userAgent,
          current: data.current,
          lastActive: data.lastActive?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date()
        });
      });
      
      return sessions;
    } catch (error) {
      console.error('Error getting user sessions:', error);
      throw error;
    }
  }

  /**
   * Listen to session changes for a user
   */
  onSessionsChange(userId: string, callback: (sessions: SessionInfo[]) => void) {
    const sessionsRef = collection(db, 'userSessions');
    const q = query(
      sessionsRef, 
      where('userId', '==', userId),
      orderBy('lastActive', 'desc')
    );
    
    return onSnapshot(q, (snapshot) => {
      const sessions: SessionInfo[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        sessions.push({
          id: doc.id,
          userId: data.userId,
          deviceType: data.deviceType,
          browser: data.browser,
          browserVersion: data.browserVersion,
          operatingSystem: data.operatingSystem,
          location: data.location,
          ipAddress: data.ipAddress,
          userAgent: data.userAgent,
          current: data.current,
          lastActive: data.lastActive?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date()
        });
      });
      callback(sessions);
    });
  }

  /**
   * Terminate a specific session
   */
  async terminateSession(sessionId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'userSessions', sessionId));
    } catch (error) {
      console.error('Error terminating session:', error);
      throw error;
    }
  }

  /**
   * Terminate all other sessions except the current one
   */
  async terminateAllOtherSessions(userId: string): Promise<void> {
    try {
      const sessionsRef = collection(db, 'userSessions');
      const q = query(
        sessionsRef, 
        where('userId', '==', userId),
        where('current', '==', false)
      );
      
      const snapshot = await getDocs(q);
      const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      
      await Promise.all(deletePromises);
    } catch (error) {
      console.error('Error terminating other sessions:', error);
      throw error;
    }
  }

  /**
   * Mark all other sessions as inactive when creating a new session
   */
  private async markOtherSessionsAsInactive(userId: string): Promise<void> {
    try {
      const sessionsRef = collection(db, 'userSessions');
      const q = query(sessionsRef, where('userId', '==', userId));
      
      const snapshot = await getDocs(q);
      const updatePromises = snapshot.docs.map(docSnapshot => 
        updateDoc(docSnapshot.ref, { current: false })
      );
      
      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Error marking other sessions as inactive:', error);
    }
  }

  /**
   * Get device and browser information
   */
  private async getDeviceInfo(): Promise<Partial<SessionInfo>> {
    try {
      const userAgent = navigator.userAgent;
      const deviceInfo = this.parseUserAgent(userAgent);
      
      // Try to get IP address and location
      let ipAddress = 'Unknown';
      let location = 'Unknown Location';
      
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        ipAddress = data.ip || 'Unknown';
        location = `${data.city || 'Unknown'}, ${data.country_name || 'Unknown'}`;
      } catch (error) {
        console.warn('Could not fetch IP/location info:', error);
      }

      return {
        deviceType: deviceInfo.deviceType,
        browser: deviceInfo.browser,
        browserVersion: deviceInfo.browserVersion,
        operatingSystem: deviceInfo.os,
        location,
        ipAddress,
        userAgent
      };
    } catch (error) {
      console.error('Error getting device info:', error);
      return {
        deviceType: 'Unknown Device',
        browser: 'Unknown Browser',
        browserVersion: 'Unknown',
        operatingSystem: 'Unknown OS',
        location: 'Unknown Location',
        ipAddress: 'Unknown',
        userAgent: navigator.userAgent
      };
    }
  }

  /**
   * Parse user agent string to extract device information
   */
  private parseUserAgent(userAgent: string): {
    browser: string;
    browserVersion: string;
    os: string;
    deviceType: string;
  } {
    let browser = 'Unknown Browser';
    let browserVersion = 'Unknown';
    let os = 'Unknown OS';
    let deviceType = 'Desktop';

    // Browser detection
    if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
      browser = 'Chrome';
      const match = userAgent.match(/Chrome\/([0-9.]+)/);
      browserVersion = match ? match[1] : 'Unknown';
    } else if (userAgent.includes('Firefox')) {
      browser = 'Firefox';
      const match = userAgent.match(/Firefox\/([0-9.]+)/);
      browserVersion = match ? match[1] : 'Unknown';
    } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
      browser = 'Safari';
      const match = userAgent.match(/Version\/([0-9.]+)/);
      browserVersion = match ? match[1] : 'Unknown';
    } else if (userAgent.includes('Edg')) {
      browser = 'Edge';
      const match = userAgent.match(/Edg\/([0-9.]+)/);
      browserVersion = match ? match[1] : 'Unknown';
    }

    // Operating System detection
    if (userAgent.includes('Windows NT')) {
      os = 'Windows';
      if (userAgent.includes('Windows NT 10.0')) os = 'Windows 10/11';
      else if (userAgent.includes('Windows NT 6.3')) os = 'Windows 8.1';
      else if (userAgent.includes('Windows NT 6.2')) os = 'Windows 8';
      else if (userAgent.includes('Windows NT 6.1')) os = 'Windows 7';
    } else if (userAgent.includes('Mac OS X')) {
      os = 'macOS';
      const match = userAgent.match(/Mac OS X ([0-9_]+)/);
      if (match) {
        const version = match[1].replace(/_/g, '.');
        os = `macOS ${version}`;
      }
    } else if (userAgent.includes('Linux')) {
      os = 'Linux';
    } else if (userAgent.includes('Android')) {
      os = 'Android';
      const match = userAgent.match(/Android ([0-9.]+)/);
      if (match) os = `Android ${match[1]}`;
    } else if (userAgent.includes('iOS') || userAgent.includes('iPhone') || userAgent.includes('iPad')) {
      os = 'iOS';
      const match = userAgent.match(/OS ([0-9_]+)/);
      if (match) {
        const version = match[1].replace(/_/g, '.');
        os = `iOS ${version}`;
      }
    }

    // Device type detection
    if (userAgent.includes('Mobile') || userAgent.includes('Android') || userAgent.includes('iPhone')) {
      deviceType = 'Mobile';
    } else if (userAgent.includes('iPad') || userAgent.includes('Tablet')) {
      deviceType = 'Tablet';
    }

    return { browser, browserVersion, os, deviceType };
  }

  /**
   * Generate a unique session ID
   */
  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
  }

  /**
   * Start session heartbeat to keep session active
   */
  private heartbeatInterval: NodeJS.Timeout | null = null;

  private startSessionHeartbeat(): void {
    // Update session activity every 5 minutes
    this.heartbeatInterval = setInterval(() => {
      this.updateSessionActivity();
    }, 5 * 60 * 1000);

    // Also update on user activity
    const activityEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    let lastUpdate = 0;
    
    const handleActivity = () => {
      const now = Date.now();
      // Throttle updates to once per minute
      if (now - lastUpdate > 60 * 1000) {
        this.updateSessionActivity();
        lastUpdate = now;
      }
    };

    activityEvents.forEach(event => {
      document.addEventListener(event, handleActivity, { passive: true });
    });
  }

  /**
   * Stop session heartbeat
   */
  private stopSessionHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  /**
   * Clean up old sessions (older than 30 days)
   */
  async cleanupOldSessions(): Promise<void> {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const sessionsRef = collection(db, 'userSessions');
      const snapshot = await getDocs(sessionsRef);
      
      const deletePromises: Promise<void>[] = [];
      
      snapshot.forEach((doc) => {
        const data = doc.data();
        const lastActive = data.lastActive?.toDate();
        
        if (lastActive && lastActive < thirtyDaysAgo) {
          deletePromises.push(deleteDoc(doc.ref));
        }
      });
      
      await Promise.all(deletePromises);
      console.log(`Cleaned up ${deletePromises.length} old sessions`);
    } catch (error) {
      console.error('Error cleaning up old sessions:', error);
    }
  }
}

export default SessionService;
