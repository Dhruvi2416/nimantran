import React from "react";
import { CATEGORIES } from "../data/homeData";
import { COLORS } from "../styles/colors";

const SPARK_PATH = "M0-7L2-2 7 0 2 2 0 7-2 2-7 0-2-2Z";
const { gold, white, flameOuter, flameInner, doorGlow, doorLeaf } =
  COLORS.categoryIcons;

function GobletIcon() {
  return (
    <>
      <path d="M-9-18H9L6 2Q0 8-6 2Z" fill={white} opacity=".92" />
      <rect x="-1" y="6" width="2" height="14" fill={white} />
      <rect x="-7" y="19" width="14" height="2" fill={white} />
    </>
  );
}

function CategoryIllustration({ id }) {
  switch (id) {
    case "wedding":
      return (
        <>
          <g className="r1">
            <circle cx="48" cy="54" r="19" fill="none" stroke={gold} strokeWidth="5" />
          </g>
          <g className="r2">
            <circle cx="72" cy="54" r="19" fill="none" stroke={white} strokeWidth="5" />
          </g>
          <path
            className="hrt"
            d="M60 24C53 14 44 22 52 30L60 38L68 30C76 22 67 14 60 24Z"
            fill={white}
          />
        </>
      );
    case "anniversary":
      return (
        <>
          <circle className="glow" cx="60" cy="50" r="30" fill={gold} />
          <path d="M28 64Q60 96 92 64Z" fill={gold} />
          <path className="fl" d="M60 22Q75 40 60 58Q45 40 60 22Z" fill={flameOuter} />
          <path className="fl" d="M60 36Q67 46 60 56Q53 46 60 36Z" fill={flameInner} />
        </>
      );
    case "birthday":
      return (
        <>
          <circle className="b1" cx="18" cy="78" r="9" fill={gold} />
          <circle className="b2" cx="102" cy="82" r="9" fill={white} />
          <rect x="36" y="56" width="48" height="20" rx="3" fill={white} />
          <rect x="40" y="44" width="40" height="13" rx="3" fill={gold} />
          <rect x="58" y="30" width="4" height="14" fill={white} />
          <path className="fl" d="M60 18Q66 25 60 31Q54 25 60 18Z" fill={flameInner} />
        </>
      );
    case "engagement":
      return (
        <>
          <g className="ring">
            <circle cx="60" cy="68" r="17" fill="none" stroke={gold} strokeWidth="5" />
            <path className="gem" d="M50 40H70L77 49L60 66L43 49Z" fill={white} />
          </g>
          <g transform="translate(26 30)">
            <path className="sp sp1" d={SPARK_PATH} fill={gold} />
          </g>
          <g transform="translate(94 26)">
            <path className="sp sp2" d={SPARK_PATH} fill={white} />
          </g>
          <g transform="translate(96 64)">
            <path className="sp sp3" d={SPARK_PATH} fill={gold} />
          </g>
          <g transform="translate(24 64)">
            <path className="sp sp4" d={SPARK_PATH} fill={white} />
          </g>
        </>
      );
    case "house-warming":
      return (
        <>
          <polygon points="26,48 60,18 94,48" fill={gold} />
          <rect x="34" y="48" width="52" height="30" fill={white} />
          <rect x="52" y="56" width="16" height="22" fill={doorGlow} />
          <rect className="door" x="52" y="56" width="16" height="22" fill={doorLeaf} />
          <rect x="40" y="56" width="8" height="8" fill={doorGlow} />
          <rect x="72" y="56" width="8" height="8" fill={doorGlow} />
        </>
      );
    case "reception":
    default:
      return (
        <>
          <g transform="translate(45 48)">
            <g className="g1">
              <GobletIcon />
            </g>
          </g>
          <g transform="translate(75 48)">
            <g className="g2">
              <GobletIcon />
            </g>
          </g>
          <g transform="translate(55 28)">
            <circle className="bub bub1" cx="0" cy="0" r="2.5" fill={gold} />
          </g>
          <g transform="translate(60 22)">
            <circle className="bub bub2" cx="0" cy="0" r="3" fill={white} />
          </g>
          <g transform="translate(66 29)">
            <circle className="bub bub3" cx="0" cy="0" r="2.2" fill={gold} />
          </g>
          <g transform="translate(60 16)">
            <path className="sp sp1" d={SPARK_PATH} fill={gold} />
          </g>
          <g transform="translate(40 20)">
            <path className="sp sp2" d={SPARK_PATH} fill={white} />
          </g>
          <g transform="translate(80 20)">
            <path className="sp sp3" d={SPARK_PATH} fill={gold} />
          </g>
        </>
      );
  }
}

export function CategoriesSection() {
  return (
    <section id="cats">
      <div className="wrap">
        <div className="head">
          <h2>Find your celebration</h2>
          <p>
            Beautiful designs for every milestone, from the first birthday to
            the silver anniversary.
          </p>
        </div>

        <div className="cats">
          {CATEGORIES.map((category) => (
            <a
              key={category.id}
              className="cat"
              href={category.href}
              style={{ background: category.background }}
            >
              <svg
                viewBox="0 0 120 100"
                preserveAspectRatio="xMidYMin meet"
                aria-hidden="true"
              >
                <CategoryIllustration id={category.id} />
              </svg>
              {category.title}
              <small>{category.subtitle}</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
