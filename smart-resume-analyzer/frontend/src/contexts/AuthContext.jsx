import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider, githubProvider } from '../utils/firebase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isUpdatingProfile = useRef(false);

  useEffect(() => {
    console.log('Setting up Firebase Auth listener...');

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log('Auth state changed:', currentUser ? 'User logged in' : 'User logged out');

      if (currentUser) {
        if (isUpdatingProfile.current) {
          return;
        }

        try {
          // Fetch additional user data from Firestore
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const firestoreData = userDoc.data();
            setUser({
              ...currentUser,
              ...firestoreData,
              displayName: currentUser.displayName || firestoreData.name,
              photoURL: firestoreData.photoURL || currentUser.photoURL
            });
          } else {
            // Create user document if it doesn't exist
            const userData = {
              name: currentUser.displayName || currentUser.email?.split('@')[0] || 'User',
              email: currentUser.email,
              photoURL: currentUser.photoURL || null,
              createdAt: new Date().toISOString(),
              plan: 'free',
              provider: currentUser.providerData[0]?.providerId || 'unknown'
            };
            await setDoc(doc(db, 'users', currentUser.uid), userData);
            setUser({ ...currentUser, ...userData });
          }
        } catch (firestoreError) {
          console.error('Firestore error:', firestoreError);
          setUser(currentUser); // Still set user even if Firestore fails
        }
      } else {
        setUser(null);
      }
      setLoading(false);
      setError(null);
    }, (authError) => {
      console.error('Auth state change error:', authError);
      setError(authError);
      setLoading(false);
    });

    return () => {
      console.log('Cleaning up Auth listener');
      unsubscribe();
    };
  }, []);

  /**
   * Login with email and password
   * @param {string} email
   * @param {string} password
   */
  const login = async (email, password) => {
    try {
      console.log('Attempting login for:', email);
      const result = await signInWithEmailAndPassword(auth, email, password);
      console.log('Login successful:', result.user.email);
      return result.user;
    } catch (error) {
      console.error('Login error:', error);

      // Provide user-friendly error messages
      let errorMessage = 'Login failed. Please try again.';
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email. Please sign up first.';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password. Please try again.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;
        case 'auth/user-disabled':
          errorMessage = 'This account has been disabled. Please contact support.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed attempts. Please try again later.';
          break;
        default:
          errorMessage = error.message;
      }
      throw new Error(errorMessage);
    }
  };

  /**
   * Sign up with email and password
   * @param {string} email
   * @param {string} password
   * @param {string} name
   */
  const signup = async (email, password, name) => {
    try {
      console.log('Attempting signup for:', email);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      console.log('Signup successful:', result.user.email);

      // Update profile with display name
      try {
        await updateProfile(result.user, { displayName: name });
      } catch (profileError) {
        console.error('Profile update error:', profileError);
      }

      // Create user document in Firestore
      try {
        await setDoc(doc(db, 'users', result.user.uid), {
          name,
          email,
          photoURL: null,
          createdAt: new Date().toISOString(),
          plan: 'free',
          provider: 'password'
        });
        console.log('User document created in Firestore');
      } catch (firestoreError) {
        console.error('Firestore error during signup:', firestoreError);
        // Don't throw here, user is still created
      }

      return result.user;
    } catch (error) {
      console.error('Signup error:', error);

      let errorMessage = 'Signup failed. Please try again.';
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'An account with this email already exists. Please log in.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;
        case 'auth/weak-password':
          errorMessage = 'Password should be at least 6 characters.';
          break;
        default:
          errorMessage = error.message;
      }
      throw new Error(errorMessage);
    }
  };

  /**
   * Login with Google
   */
  const loginWithGoogle = async () => {
    try {
      console.log('Attempting Google login');

      // Configure provider to request email permission
      googleProvider.addScope('email');
      googleProvider.addScope('profile');

      const result = await signInWithPopup(auth, googleProvider);
      console.log('Google login successful:', result.user.email);

      // Check if user document exists, create if not
      try {
        const userDoc = await getDoc(doc(db, 'users', result.user.uid));
        if (!userDoc.exists()) {
          await setDoc(doc(db, 'users', result.user.uid), {
            name: result.user.displayName,
            email: result.user.email,
            photoURL: result.user.photoURL,
            createdAt: new Date().toISOString(),
            plan: 'free',
            provider: 'google.com'
          });
          console.log('Google user document created in Firestore');
        }
      } catch (firestoreError) {
        console.error('Firestore error during Google login:', firestoreError);
      }

      return result.user;
    } catch (error) {
      console.error('Google login error:', error);

      let errorMessage = 'Google login failed. Please try again.';
      switch (error.code) {
        case 'auth/popup-closed-by-user':
          errorMessage = 'Login popup was closed. Please try again.';
          break;
        case 'auth/popup-blocked':
          errorMessage = 'Login popup was blocked. Please allow popups and try again.';
          break;
        case 'auth/cancelled-popup-request':
          errorMessage = 'Login was cancelled. Please try again.';
          break;
        case 'auth/account-exists-with-different-credential':
          errorMessage = 'An account already exists with this email using a different sign-in method.';
          break;
        default:
          errorMessage = error.message;
      }
      throw new Error(errorMessage);
    }
  };

  /**
   * Login with GitHub
   */
  const loginWithGitHub = async () => {
    try {
      console.log('Attempting GitHub login');

      // Configure provider to request email permission
      githubProvider.addScope('user:email');
      githubProvider.addScope('read:user');

      const result = await signInWithPopup(auth, githubProvider);
      console.log('GitHub login successful:', result.user.email);

      // Check if user document exists, create if not
      try {
        const userDoc = await getDoc(doc(db, 'users', result.user.uid));
        if (!userDoc.exists()) {
          await setDoc(doc(db, 'users', result.user.uid), {
            name: result.user.displayName || result.user.email?.split('@')[0] || 'GitHub User',
            email: result.user.email,
            photoURL: result.user.photoURL,
            createdAt: new Date().toISOString(),
            plan: 'free',
            provider: 'github.com'
          });
          console.log('GitHub user document created in Firestore');
        }
      } catch (firestoreError) {
        console.error('Firestore error during GitHub login:', firestoreError);
      }

      return result.user;
    } catch (error) {
      console.error('GitHub login error:', error);

      let errorMessage = 'GitHub login failed. Please try again.';
      switch (error.code) {
        case 'auth/popup-closed-by-user':
          errorMessage = 'Login popup was closed. Please try again.';
          break;
        case 'auth/popup-blocked':
          errorMessage = 'Login popup was blocked. Please allow popups and try again.';
          break;
        case 'auth/cancelled-popup-request':
          errorMessage = 'Login was cancelled. Please try again.';
          break;
        case 'auth/account-exists-with-different-credential':
          errorMessage = 'An account already exists with this email using a different sign-in method.';
          break;
        case 'auth/operation-not-supported-in-this-environment':
          errorMessage = 'GitHub login is not supported in this environment.';
          break;
        default:
          errorMessage = error.message;
      }
      throw new Error(errorMessage);
    }
  };

  /**
   * Logout user
   */
  const logout = async () => {
    try {
      console.log('Attempting logout');
      await signOut(auth);
      console.log('Logout successful');
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      throw new Error('Logout failed. Please try again.');
    }
  };

  /**
   * Update user profile information
   * @param {Object} data - Profile data (name, photoURL, bio)
   */
  const updateUserProfile = async (data) => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('No authenticated user found. Please sign in again.');
    }

    isUpdatingProfile.current = true;

    try {
      console.log('Updating user profile:', data);

      // Update Firestore first so onAuthStateChanged won't read stale data
      const firestoreUpdates = { updatedAt: new Date().toISOString() };
      if (data.name !== undefined) firestoreUpdates.name = data.name;
      if (data.bio !== undefined) firestoreUpdates.bio = data.bio;
      if (data.photoURL !== undefined) firestoreUpdates.photoURL = data.photoURL;

      const userRef = doc(db, 'users', currentUser.uid);
      const userSnapshot = await getDoc(userRef);

      if (userSnapshot.exists()) {
        await updateDoc(userRef, firestoreUpdates);
      } else {
        await setDoc(userRef, {
          name: data.name ?? currentUser.displayName ?? currentUser.email?.split('@')[0] ?? 'User',
          email: currentUser.email || '',
          photoURL: data.photoURL || currentUser.photoURL || null,
          bio: data.bio || '',
          provider: currentUser.providerData[0]?.providerId || 'unknown',
          createdAt: new Date().toISOString(),
          ...firestoreUpdates
        });
      }

      // Then update Firebase Auth profile (skip data URLs — Auth has a ~2KB URL limit)
      const authUpdates = {};
      if (typeof data.name === 'string' && data.name.trim() !== '') {
        authUpdates.displayName = data.name.trim();
      }
      if (typeof data.photoURL === 'string' && data.photoURL.trim() !== '' && !data.photoURL.startsWith('data:')) {
        authUpdates.photoURL = data.photoURL.trim();
      }

      if (Object.keys(authUpdates).length > 0) {
        await updateProfile(currentUser, authUpdates);
      }

      // Update local state immediately
      setUser(prev => ({
        ...prev,
        ...data,
        displayName: data.name || prev.displayName,
        photoURL: data.photoURL || prev.photoURL
      }));

      console.log('Profile updated successfully');
    } catch (error) {
      console.error('updateUserProfile error:', error);
      throw new Error(`Profile update failed: ${error.message}`);
    } finally {
      isUpdatingProfile.current = false;
    }
  };

  /**
   * Get fresh user token
   * @returns {Promise<string>} ID token
   */
  const getToken = async () => {
    if (!auth.currentUser) return null;
    return await auth.currentUser.getIdToken();
  };

  const value = {
    user,
    loading,
    error,
    login,
    signup,
    loginWithGoogle,
    loginWithGitHub,
    logout,
    getToken,
    updateUserProfile,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
