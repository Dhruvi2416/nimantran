import React, { useRef, useState } from "react";
import { CATEGORIES } from "../data/homeData";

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

export function AuthModal({ isOpen, onClose, onToast, onLoginSuccess }) {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const otpRef = useRef(null);

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  const handleSendOtp = () => {
    if (!/^\d{10}$/.test(phone)) {
      onToast("Enter a 10-digit mobile number.");
      return;
    }
    setStep(2);
    window.setTimeout(() => otpRef.current?.focus(), 0);
  };

  const handleVerify = () => {
    if (!/^\d{6}$/.test(otp)) {
      onToast("Enter the 6-digit code.");
      return;
    }
    setStep(1);
    setOtp("");
    onLoginSuccess();
    onClose();
    onToast("You’re logged in (demo).");
  };

  return (
    <div
      className={`modal${isOpen ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Login"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="box">
        <button
          className="x"
          type="button"
          aria-label="Close"
          onClick={handleClose}
        >
          ×
        </button>

        {step === 1 ? (
          <div>
            <h2>Login or sign up</h2>
            <p>Enter your phone number. No password needed.</p>
            <div className="pr">
              <span>+91</span>
              <input
                className="inp"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit mobile number"
                aria-label="Mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              />
            </div>
            <button
              className="full w"
              type="button"
              onClick={handleSendOtp}
            >
              Send OTP on WhatsApp
            </button>
            <button className="full" type="button" onClick={handleSendOtp}>
              Send OTP by SMS
            </button>
            <p>
              Demo only: no message is sent yet. Any 6 digits will work on the
              next step.
            </p>
          </div>
        ) : (
          <div>
            <h2>Enter your code</h2>
            <p>Type the 6-digit OTP.</p>
            <input
              ref={otpRef}
              className="inp"
              inputMode="numeric"
              maxLength={6}
              placeholder="6-digit code"
              aria-label="OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            />
            <button className="full" type="button" onClick={handleVerify}>
              Verify and continue
            </button>
            <button className="ib" type="button" onClick={() => setStep(1)}>
              Change number
            </button>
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
