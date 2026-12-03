import React, { useEffect, useRef, useState } from "react";
import { ENVELOPE_OCCASIONS } from "../data/homeData";
import {
  prefersReducedMotion,
  triggerConfettiBurst,
} from "../utils/celebrations";

const OCCASION_KEYS = Object.keys(ENVELOPE_OCCASIONS);

export function HeroEnvelope({ onCelebrate }) {
  const [occasionKey, setOccasionKey] = useState("Wedding");
  const [customName, setCustomName] = useState(
    ENVELOPE_OCCASIONS.Wedding.names
  );
  const [isOpen, setIsOpen] = useState(false);
  const [tiltTransform, setTiltTransform] = useState("");
  const touchedRef = useRef(false);
  const envRef = useRef(null);

  const occasion = ENVELOPE_OCCASIONS[occasionKey];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!touchedRef.current && !prefersReducedMotion()) {
        setIsOpen((prev) => {
          if (prev) return prev;
          const rect = envRef.current?.getBoundingClientRect();
          if (rect) {
            triggerConfettiBurst(rect.left + rect.width / 2, rect.top, 28, false);
          }
          return true;
        });
      }
    }, 2400);

    return () => window.clearTimeout(timer);
  }, []);

  const toggleEnvelope = () => {
    touchedRef.current = true;
    setIsOpen((prev) => {
      const next = !prev;
      if (next && envRef.current) {
        const rect = envRef.current.getBoundingClientRect();
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top, 28, false);
      }
      return next;
    });
  };

  const handleOccasionChange = (key) => {
    touchedRef.current = true;
    setOccasionKey(key);
    setCustomName(ENVELOPE_OCCASIONS[key].names);
  };

  const handlePointerMove = (e) => {
    if (prefersReducedMotion() || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltTransform(`rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`);
  };

  return (
    <div className="wrap hero">
      <div>
        <h1>Invitations your family will actually open.</h1>
        <p>
          Create a video, PDF or web invitation for any celebration in a few
          minutes. Pick a design, add your details, and share it on WhatsApp.
        </p>
        <a className="cta" href="#cats">
          Browse designs
        </a>
        <a className="cta alt" href="#how">
          See how it works
        </a>
        <button className="ib" id="party" type="button" onClick={onCelebrate}>
          Celebrate now 🎉
        </button>
      </div>

      <div
        className="env-wrap"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTiltTransform("")}
      >
        <div
          ref={envRef}
          className={`env${isOpen ? " open" : ""}`}
          tabIndex={0}
          role="button"
          aria-expanded={isOpen}
          aria-label="Open or close the invitation envelope"
          style={tiltTransform ? { transform: tiltTransform } : undefined}
          onClick={toggleEnvelope}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleEnvelope();
            }
          }}
        >
          <div className="e-back" />
          <div
            className="e-card"
            style={{
              "--cb": occasion.palette.bg,
              "--cf": occasion.palette.ink,
              "--ac": occasion.palette.accent,
            }}
          >
            <div className="po">✦ ❋ ✦</div>
            <div className="pk">{occasion.kicker}</div>
            <div className="pn">{customName || "Your names"}</div>
            <div className="pd">{occasion.date}</div>
          </div>
          <div className="e-front" />
          <div className="e-flap" />
          <div className="seal">N</div>
        </div>

        <div className="hint">
          {isOpen ? "Tap the envelope to close it" : "Tap the seal to open"}
        </div>

        <label className="el" htmlFor="ename">
          Try it with your own names
        </label>
        <input
          className="einp"
          id="ename"
          maxLength={28}
          autoComplete="off"
          value={customName}
          onChange={(e) => {
            touchedRef.current = true;
            setCustomName(e.target.value);
          }}
        />

        <div className="ecs">
          {OCCASION_KEYS.map((key) => (
            <button
              key={key}
              className="ec"
              type="button"
              aria-pressed={occasionKey === key}
              onClick={() => handleOccasionChange(key)}
            >
              {key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
