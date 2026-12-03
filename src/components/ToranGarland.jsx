import React, { useEffect, useState } from "react";
import { COLORS } from "../styles/colors";

function getStrandCount() {
  if (typeof window === "undefined") return 24;
  return Math.ceil(window.innerWidth / 48) + 2;
}

export function ToranGarland() {
  const [count, setCount] = useState(getStrandCount);

  useEffect(() => {
    let timer;
    const handleResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setCount(getStrandCount()), 200);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="garland" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => {
        const flowers = index % 2 === 0 ? [14, 30, 46] : [14, 30];
        const delay = -((index * 0.37) % 3.4).toFixed(2);
        const lastY = flowers[flowers.length - 1];

        return (
          <div
            key={index}
            className="strand"
            style={{ animationDelay: `${delay}s` }}
          >
            <svg viewBox="0 0 48 64" width="48" height="64" aria-hidden="true">
              <line
                x1="24"
                y1="0"
                x2="24"
                y2={lastY}
                stroke={COLORS.toran.stem}
                strokeWidth="2"
              />
              {flowers.map((y, flowerIdx) => {
                const isOdd = flowerIdx % 2 === 1;
                const leafX = isOdd ? 33 : 15;
                const leafY = y - 8;
                const angle = isOdd ? -30 : 30;

                return (
                  <React.Fragment key={y}>
                    <ellipse
                      cx={leafX}
                      cy={leafY}
                      rx="6"
                      ry="2.6"
                      fill={COLORS.toran.stem}
                      transform={`rotate(${angle} ${leafX} ${leafY})`}
                    />
                    <circle
                      cx="24"
                      cy={y}
                      r="8"
                      fill={
                        isOdd
                          ? COLORS.toran.marigoldLight
                          : COLORS.toran.marigoldDeep
                      }
                      stroke={COLORS.toran.marigoldRing}
                      strokeWidth="3"
                      strokeDasharray="3 2"
                    />
                    <circle
                      cx="24"
                      cy={y}
                      r="3"
                      fill={COLORS.toran.marigoldCore}
                    />
                  </React.Fragment>
                );
              })}
              <circle
                cx="24"
                cy={lastY + 14}
                r="3.5"
                fill={COLORS.toran.tassel}
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
