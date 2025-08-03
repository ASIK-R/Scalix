// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDHhrC1Jn1AOBPTTsLCNTrnVafowE1b0ZQ",
  authDomain: "salix-pro.firebaseapp.com",
  projectId: "salix-pro",
  storageBucket: "salix-pro.firebasestorage.app",
  messagingSenderId: "685663886677",
  appId: "1:685663886677:web:82c6061477e56e7ba263dc",
  measurementId: "G-MGDGSL9EML"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

export default app;
