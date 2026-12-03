import React, { useRef } from "react";
import { POPULAR_DESIGNS } from "../data/homeData";
import { triggerPetalShower } from "../utils/celebrations";

export function PopularDesigns() {
  const railRef = useRef(null);

  const scrollRail = (delta) => {
    railRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section id="popular">
      <div className="wrap">
        <div className="head">
          <h2>Popular designs</h2>
          <p>A few favourites to get you started. Scroll sideways to see more.</p>
        </div>

        <div
          ref={railRef}
          className="rail"
          tabIndex={0}
          aria-label="Popular designs"
        >
          {POPULAR_DESIGNS.map((design) => (
            <a
              key={design.name}
              className="pc"
              href={design.category === "Wedding" ? "#/wedding" : "#soon"}
              aria-label={design.name}
              onClick={() => triggerPetalShower(26)}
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
          <button
            className="ib"
            type="button"
            onClick={() => scrollRail(-480)}
          >
            Previous
          </button>
          <button
            className="ib"
            type="button"
            onClick={() => scrollRail(480)}
          >
            Next
          </button>
          <a className="cta alt see-all" href="#/wedding">
            See all designs
          </a>
        </div>
      </div>
    </section>
  );
}
