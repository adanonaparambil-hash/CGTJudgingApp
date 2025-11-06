import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

/**npx expo export:web

 * Firebase Configuration
 * 
 * To set up Firebase:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project or select an existing one
 * 3. Enable Authentication (Email/Password)
 * 4. Enable Firestore Database
 * 5. Copy your Firebase config from Project Settings > General > Your apps
 * 6. Replace the values below with your actual Firebase config
 * 
 * Firestore Collections needed:
 * - 'judges': { uid: string, name: string, email: string }
 * - 'scores': { judgeId: string, teamId: string, category: string, scores: object, timestamp: Date }
 */
const firebaseConfig = {
    apiKey: "AIzaSyDVeAjXr-Bel2Y0WxXET3o5INHRy2o4mFg",
    authDomain: "cgtjudgingapp.firebaseapp.com",
    projectId: "cgtjudgingapp",
    storageBucket: "cgtjudgingapp.firebasestorage.app",
    messagingSenderId: "886909660481",
    appId: "1:886909660481:web:376a3a18cabe62b10545c0",
    measurementId: "G-YC95L1Q04E"
  };
  

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;

