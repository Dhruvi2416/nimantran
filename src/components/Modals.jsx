import React, { useEffect, useState } from "react";
import { CATEGORIES } from "../data/homeData";
import { COLORS } from "../styles/colors";
import {
  isFirebaseConfigured,
  signInWithGoogle,
  signOutUser,
} from "../services/firebaseAuth";

export function IntentModal({ isOpen, onClose }) {
  return (
    <div
      className={`modal${isOpen ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Choose an occasion"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="box">
        <button className="x" type="button" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <h2>What are you celebrating?</h2>
        <p>Pick an occasion and we’ll show the best designs.</p>
        <div>
          {CATEGORIES.slice(0, 5).map((category) => (
            <a
              key={category.id}
              className="opt"
              href={category.href}
              onClick={onClose}
            >
              <b>
                {category.emoji} {category.title}
              </b>
              <span>{category.subtitle}</span>
            </a>
          ))}
          <a className="opt" href="#soon">
            <b>Help me choose</b>
            <span>Chat with our team</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill={COLORS.google.blue}
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z"
      />
      <path
        fill={COLORS.google.green}
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill={COLORS.google.yellow}
        d="M5.29 14.28A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.28V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4.01-3.11Z"
      />
      <path
        fill={COLORS.google.red}
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.11c.94-2.84 3.59-4.95 6.71-4.95Z"
      />
    </svg>
  );
}

export function AuthModal({ isOpen, user, onClose, onToast }) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) {
      setErrorMsg("");
      setLoading(false);
    }
  }, [isOpen]);

  const handleGoogleLogin = async () => {
    setErrorMsg("");
    setLoading(true);
    try {
      const signedInUser = await signInWithGoogle();
      if (signedInUser) {
        onClose();
        const name = signedInUser.displayName
          ? signedInUser.displayName.split(" ")[0]
          : "back";
        onToast(`Welcome, ${name}!`);
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      await signOutUser();
      onClose();
      onToast("You’ve signed out.");
    } catch (err) {
      setErrorMsg(err?.message || "Could not sign out. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const initial = (user?.displayName || user?.email || "N")
    .charAt(0)
    .toUpperCase();

  return (
    <div
      className={`modal${isOpen ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={user ? "My account" : "Login"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="box">
        <button
          className="x"
          type="button"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        {user ? (
          <div>
            <h2>My account</h2>
            <p>Signed in safely with Google.</p>
            <div className="account-card">
              {user.photoURL ? (
                <img
                  className="account-avatar"
                  src={user.photoURL}
                  alt={user.displayName || "Profile"}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="account-avatar fallback" aria-hidden="true">
                  {initial}
                </div>
              )}
              <div>
                <b>{user.displayName || "Nimantran User"}</b>
                <span>{user.email}</span>
              </div>
            </div>
            {errorMsg && (
              <div className="auth-error" role="alert">
                {errorMsg}
              </div>
            )}
            <button
              className="full"
              type="button"
              disabled={loading}
              onClick={handleSignOut}
            >
              {loading ? "Signing out..." : "Sign out"}
            </button>
          </div>
        ) : (
          <div>
            <h2>Login or sign up</h2>
            <p>
              Continue with your Google account—fast, passwordless, and verified
              via Firebase Auth.
            </p>

            {errorMsg && (
              <div className="auth-error" role="alert">
                {errorMsg}
              </div>
            )}

            <button
              className="google-btn"
              type="button"
              disabled={loading}
              onClick={handleGoogleLogin}
            >
              <GoogleMark />
              <span>
                {loading ? "Connecting to Google..." : "Continue with Google"}
              </span>
            </button>

            {!isFirebaseConfigured && (
              <p className="auth-note">
                Setup needed: add your Firebase Web App keys
                (<code>REACT_APP_FIREBASE_*</code>) in <code>.env</code> and
                restart <code>npm start</code>.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function CartModal({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onCheckout,
}) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      className={`modal${isOpen ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Your cart"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="box">
        <button className="x" type="button" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <h2>Your cart ({items.length})</h2>
        {items.length === 0 ? (
          <p>Your cart is empty. Pick a wedding design to get started.</p>
        ) : (
          <>
            <p>Review your selected invitation templates.</p>
            <div className="cartlist">
              {items.map((item) => (
                <div key={item.id} className="cartrow">
                  <div>
                    <b>{item.name}</b>
                    <span>
                      {item.formatLabel} • ₹{item.price}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="ib"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="carttotal">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>
            <button type="button" className="full" onClick={onCheckout}>
              Checkout (Demo) — ₹{total}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function Toast({ message }) {
  return (
    <div
      className="toast"
      role="status"
      style={{ display: message ? "block" : "none" }}
    >
      {message}
    </div>
  );
}
