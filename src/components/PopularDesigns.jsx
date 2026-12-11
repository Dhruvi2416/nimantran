import React, { useRef, useState } from "react";
import { POPULAR_DESIGNS } from "../data/homeData";
import { getCategoryItemHref } from "../data/celebrationCatalogData";
import { triggerPetalShower } from "../utils/celebrations";

export function PopularDesigns() {
  const railRef = useRef(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = (e) => {
    const rail = railRef.current;
    if (!rail) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - rail.offsetLeft,
      scrollLeft: rail.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    const state = dragStateRef.current;
    const rail = railRef.current;
    if (!state.isDown || !rail) return;
    const x = e.pageX - rail.offsetLeft;
    const delta = x - state.startX;
    if (Math.abs(delta) > 5) {
      state.moved = true;
    }
    if (state.moved) {
      e.preventDefault();
      rail.scrollLeft = state.scrollLeft - delta;
    }
  };

  const stopDragging = () => {
    dragStateRef.current.isDown = false;
    setIsDragging(false);
  };

  return (
    <section id="popular">
      <div className="wrap">
        <div className="head">
          <h2>Popular designs</h2>
          <p>A few favourites to get you started. Swipe or drag sideways to see more.</p>
        </div>

        <div
          ref={railRef}
          className={`rail${isDragging ? " dragging" : ""}`}
          tabIndex={0}
          aria-label="Popular designs"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
        >
          {POPULAR_DESIGNS.map((design) => (
            <a
              key={design.name}
              className="pc"
              href={getCategoryItemHref(design.category, "All")}
              aria-label={design.name}
              draggable={false}
              onClick={(e) => {
                if (dragStateRef.current.moved) {
                  e.preventDefault();
                  dragStateRef.current.moved = false;
                  return;
                }
                triggerPetalShower(26);
              }}
            >
              <div
                className="pcard"
                style={{
                  background: design.palette.bg,
                  color: design.palette.ink,
                  "--ac": design.palette.accent,
                  "--bs": design.borderStyle,
                }}
              >
                <div className="po">✦ ❋ ✦</div>
                <div className="pk">{design.kicker}</div>
                <div className="pn">{design.title}</div>
                <div className="pd">{design.date}</div>
              </div>
              <div className="pm">
                <b>{design.name}</b>
                <span>{design.category}</span>
              </div>
            </a>
          ))}
        </div>

        <div className="railbtns">
          <a className="cta alt see-all" href="#/wedding">
            See all designs
          </a>
        </div>
      </div>
    </section>
  );
}
