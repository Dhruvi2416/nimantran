import { COLORS } from "../styles/colors";

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion() {
  return Boolean(
    typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Fires a celebratory confetti burst or full-screen shower using COLORS.confetti.
 */
export function triggerConfettiBurst(x, y, count = 24, shower = false) {
  if (prefersReducedMotion()) return;

  const cols = COLORS.confetti;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("div");
    const size = 6 + Math.random() * 7;
    const startX = shower ? Math.random() * window.innerWidth : x;
    const startY = shower ? -12 : y;
    const isSquare = Math.random() < 0.5;
    const isCircle = Math.random() < 0.4;

    piece.style.cssText = [
      "position:fixed",
      "z-index:70",
      "pointer-events:none",
      `left:${startX}px`,
      `top:${startY}px`,
      `width:${size}px`,
      `height:${size * (isSquare ? 1 : 1.8)}px`,
      `background:${cols[i % cols.length]}`,
      `border-radius:${isCircle ? "50%" : "2px"}`,
    ].join(";");

    document.body.appendChild(piece);

    const dx = (Math.random() - 0.5) * (shower ? 160 : 260);
    const dy = shower ? window.innerHeight + 30 : -60 - Math.random() * 140;
    const duration = shower
      ? 2200 + Math.random() * 2200
      : 900 + Math.random() * 700;
    const rotation = Math.random() * 720 - 360;

    const animation = piece.animate(
      [
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        {
          transform: `translate(${dx}px,${shower ? dy : dy + 190}px) rotate(${rotation}deg)`,
          opacity: shower ? 1 : 0,
        },
      ],
      {
        duration,
        easing: shower ? "linear" : "cubic-bezier(.2,.8,.3,1)",
        fill: "forwards",
      }
    );

    animation.onfinish = () => piece.remove();
  }
}

/**
 * Triggers a falling flower-petal shower using COLORS.petals.
 */
export function triggerPetalShower(count = 26) {
  if (prefersReducedMotion()) return;

  const layer = document.createElement("div");
  layer.className = "petals";
  layer.setAttribute("aria-hidden", "true");

  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("i");
    const size = 9 + Math.random() * 10;
    const sway = ((Math.random() - 0.5) * 160).toFixed(0);
    const duration = (3.2 + Math.random() * 3).toFixed(1);
    const delay = (Math.random() * 1.6).toFixed(1);

    petal.style.cssText = [
      `left:${(Math.random() * 100).toFixed(1)}%`,
      `width:${size.toFixed(1)}px`,
      `height:${(size * 1.3).toFixed(1)}px`,
      `background:${COLORS.petals[i % COLORS.petals.length]}`,
      `--sw:${sway}px`,
      `animation-duration:${duration}s`,
      `animation-delay:${delay}s`,
      "animation-iteration-count:1",
      "animation-fill-mode:both",
    ].join(";");

    layer.appendChild(petal);
  }

  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 8500);
}
