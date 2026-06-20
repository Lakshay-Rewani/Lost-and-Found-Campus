// ============================================================
// Authentication Context
// Provides user auth state and methods across the app
// Supports Firebase auth and demo mode
// ============================================================

import { createContext, useContext, useState, useEffect } from 'react';
import { isFirebaseConfigured, auth, db, googleProvider } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { demoUser } from '../utils/demoData';

const AuthContext = createContext();

// Custom hook to access auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(!isFirebaseConfigured());

  // Listen for auth state changes (Firebase mode)
  useEffect(() => {
    if (isDemoMode) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch user profile from Firestore
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUserProfile(userDoc.data());
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, [isDemoMode]);

  // Register with email/password
  const register = async (email, password, name, phone) => {
    if (isDemoMode) {
      const profile = { ...demoUser, name, email, phone };
      setCurrentUser({ uid: demoUser.uid, email });
      setUserProfile(profile);
      return { uid: demoUser.uid };
    }

    const result = await createUserWithEmailAndPassword(auth, email, password);
    // Store user profile in Firestore
    const profile = {
      userId: result.user.uid,
      name,
      email,
      phone,
      createdAt: new Date().toISOString()
    };
    await setDoc(doc(db, 'users', result.user.uid), profile);
    setUserProfile(profile);
    return result.user;
  };

  // Login with email/password
  const login = async (email, password) => {
    if (isDemoMode) {
      setCurrentUser({ uid: demoUser.uid, email });
      setUserProfile(demoUser);
      return { uid: demoUser.uid };
    }

    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  };

  // Google sign-in
  const loginWithGoogle = async () => {
    if (isDemoMode) {
      setCurrentUser({ uid: demoUser.uid, email: demoUser.email });
      setUserProfile(demoUser);
      return { uid: demoUser.uid };
    }

    const result = await signInWithPopup(auth, googleProvider);
    // Check if user profile exists, create if not
    const userDoc = await getDoc(doc(db, 'users', result.user.uid));
    if (!userDoc.exists()) {
      const profile = {
        userId: result.user.uid,
        name: result.user.displayName || '',
        email: result.user.email,
        phone: result.user.phoneNumber || '',
        createdAt: new Date().toISOString()
      };
      await setDoc(doc(db, 'users', result.user.uid), profile);
      setUserProfile(profile);
    }
    return result.user;
  };

  // Logout
  const logout = async () => {
    if (isDemoMode) {
      setCurrentUser(null);
      setUserProfile(null);
      return;
    }
    await signOut(auth);
  };

  const value = {
    currentUser,
    userProfile,
    loading,
    isDemoMode,
    register,
    login,
    loginWithGoogle,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
