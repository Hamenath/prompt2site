'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  updateProfile,
  User as FirebaseUser
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '@/lib/firebase';

interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isMock: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMock, setIsMock] = useState(false);

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
          });
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      // Mock mode initialization
      setIsMock(true);
      const stored = localStorage.getItem('prompt2site_mock_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    if (!isFirebaseConfigured || !auth) {
      // Mock Login
      if (email === 'demo@prompt2site.com' && password === 'password') {
        const mockUser = {
          uid: 'mock-user-123',
          email,
          displayName: 'Demo User',
          photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150',
        };
        setUser(mockUser);
        localStorage.setItem('prompt2site_mock_user', JSON.stringify(mockUser));
        return;
      }
      // Simple custom user registration simulation on login
      const mockUser = {
        uid: 'mock-user-' + Math.random().toString(36).substr(2, 9),
        email,
        displayName: email.split('@')[0],
        photoURL: null,
      };
      setUser(mockUser);
      localStorage.setItem('prompt2site_mock_user', JSON.stringify(mockUser));
      return;
    }
    await signInWithEmailAndPassword(auth, email, password);
  };

  const register = async (email: string, password: string, name: string) => {
    if (!isFirebaseConfigured || !auth) {
      // Mock Register
      const mockUser = {
        uid: 'mock-user-' + Math.random().toString(36).substr(2, 9),
        email,
        displayName: name,
        photoURL: null,
      };
      setUser(mockUser);
      localStorage.setItem('prompt2site_mock_user', JSON.stringify(mockUser));
      return;
    }
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });
    setUser({
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      displayName: name,
      photoURL: userCredential.user.photoURL,
    });
  };

  const loginWithGoogle = async () => {
    if (!isFirebaseConfigured || !auth) {
      // Mock Google sign in
      const mockUser = {
        uid: 'mock-google-user',
        email: 'google-user@gmail.com',
        displayName: 'Google Demo User',
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150',
      };
      setUser(mockUser);
      localStorage.setItem('prompt2site_mock_user', JSON.stringify(mockUser));
      return;
    }
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    setUser({
      uid: result.user.uid,
      email: result.user.email,
      displayName: result.user.displayName,
      photoURL: result.user.photoURL,
    });
  };

  const logout = async () => {
    if (!isFirebaseConfigured || !auth) {
      setUser(null);
      localStorage.removeItem('prompt2site_mock_user');
      return;
    }
    await signOut(auth);
  };

  const resetPassword = async (email: string) => {
    if (!isFirebaseConfigured || !auth) {
      // Mock reset password
      console.log(`Mock reset password email sent to ${email}`);
      return;
    }
    await sendPasswordResetEmail(auth, email);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isMock, login, register, loginWithGoogle, logout, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
