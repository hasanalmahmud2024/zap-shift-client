import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContexts';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase/firebase.init';

// Initialize Google Auth provider for Firebase Google sign-in
const googleProvider = new GoogleAuthProvider();

/**
 * AuthProvider Component: A React context provider that manages Firebase authentication state and exposes
 * authentication methods and user data to the rest of the app via AuthContext.
 * It handles:
 * - User registration and login (email/password & Google)
 * - User logout
 * - User profile updates
 * - Real-time authentication state observation
 * - Loading state during auth operations
 */
const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // console.log(user);

    // Register a new user with email and password
    const registerUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
            .finally(() => setLoading(false)); // Ensure loading ends after operation
    }

    // Sign in user using Google popup authentication
    const signInGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, googleProvider)
            .finally(() => setLoading(false));
    }

    // Sign in user with email and password
    const signInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
            .finally(() => setLoading(false));
    }

    // Log out the current user
    const logOut = () => {
        setLoading(true);
        return signOut(auth)
            .finally(() => setLoading(false));
    }

    // Update the current user's profile (e.g., displayName, photoURL)
    const updateUserProfile = (profile) => {
        return updateProfile(auth.currentUser, profile)
            .finally(() => setLoading(false));

    }

    /**
   * Effect to subscribe to Firebase auth state changes
   * Listens for real-time changes in the user's authentication state (e.g., login, logout).
   * This ensures the app reacts immediately when a user logs in/out, even from other tabs.
   * Also handles cleanup on unmount by unsubscribing from the listener.
   */
    // to observe the state
    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser); // Update user state
            setLoading(false);    // Stop loading once auth state is resolved
        }, (error) => {
            console.error("Auth state change error:", error); // Log any auth errors
            setLoading(false);
        });
        return () => {
            unSubscribe() // Cleanup subscription on component unmount
        }
    }, []);

    // Context value object to be provided to consuming components
    const authInfo = {
        user,
        loading,
        registerUser,
        signInUser,
        signInGoogle,
        logOut,
        updateUserProfile,
    }

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;