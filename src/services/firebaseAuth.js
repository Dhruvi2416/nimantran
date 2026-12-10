import { initializeApp, getApps } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "",
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let authInstance = null;
let googleProvider = null;

function getFirebaseAuth() {
  if (!isFirebaseConfigured) return null;

  if (!authInstance) {
    const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    authInstance = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: "select_account" });
  }

  return authInstance;
}

function formatAuthError(error) {
  const code = error?.code || "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return "Sign-in window was closed before completing login.";
  }
  if (code === "auth/unauthorized-domain") {
    return "Add this domain (e.g. localhost) in Firebase Console → Authentication → Settings → Authorized domains.";
  }
  if (code === "auth/operation-not-allowed") {
    return "Enable Google sign-in in Firebase Console → Authentication → Sign-in method.";
  }
  if (code === "auth/network-request-failed") {
    return "Network error while contacting Google/Firebase. Please check your connection.";
  }
  return error?.message || "Could not sign in with Google. Please try again.";
}

export function subscribeToAuthState(onUserChange) {
  const auth = getFirebaseAuth();
  if (!auth) {
    onUserChange(null);
    return () => {};
  }

  getRedirectResult(auth).catch(() => {
    // Redirect errors are handled when user initiates sign-in.
  });

  return onAuthStateChanged(auth, (firebaseUser) => {
    if (!firebaseUser) {
      onUserChange(null);
      return;
    }

    onUserChange({
      uid: firebaseUser.uid,
      displayName: firebaseUser.displayName || "",
      email: firebaseUser.email || "",
      photoURL: firebaseUser.photoURL || "",
      emailVerified: firebaseUser.emailVerified,
    });
  });
}

export async function signInWithGoogle() {
  const auth = getFirebaseAuth();
  if (!auth || !googleProvider) {
    throw new Error(
      "Firebase config is missing. Fill REACT_APP_FIREBASE_* values in your .env file."
    );
  }

  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    if (
      error?.code === "auth/popup-blocked" ||
      error?.code === "auth/operation-not-supported-in-this-environment"
    ) {
      await signInWithRedirect(auth, googleProvider);
      return null;
    }
    throw new Error(formatAuthError(error));
  }
}

export async function signOutUser() {
  const auth = getFirebaseAuth();
  if (!auth) return;
  await signOut(auth);
}

export async function getCurrentIdToken() {
  const auth = getFirebaseAuth();
  if (!auth?.currentUser) return null;
  return auth.currentUser.getIdToken();
}
