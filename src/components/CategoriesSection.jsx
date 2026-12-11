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
          <g transform="translate(20 28)">
            <path className="sp sp1" d={SPARK_PATH} fill={gold} />
          </g>
          <g transform="translate(100 28)">
            <path className="sp sp2" d={SPARK_PATH} fill={white} />
          </g>
          <g transform="translate(18 70)">
            <path className="sp sp3" d={SPARK_PATH} fill={white} />
          </g>
          <g transform="translate(102 70)">
            <path className="sp sp4" d={SPARK_PATH} fill={gold} />
          </g>
          <g transform="translate(40 18)">
            <path className="sp sp2" d={SPARK_PATH} fill={flameInner} />
          </g>
          <g transform="translate(80 18)">
            <path className="sp sp3" d={SPARK_PATH} fill={gold} />
          </g>
        </>
      );
    case "anniversary":
      return (
        <>
          <path
            d="M30 76Q60 90 90 76"
            fill="none"
            stroke={gold}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.85"
          />
          <g className="ah1">
            <path
              d="M48 68C48 68 33 58 33 47C33 41 38 37 43 37C46 37 48 39 48 41C48 39 50 37 53 37C58 37 63 41 63 47C63 58 48 68 48 68Z"
              fill={gold}
            />
          </g>
          <g className="ah2">
            <path
              d="M72 68C72 68 57 58 57 47C57 41 62 37 67 37C70 37 72 39 72 41C72 39 74 37 77 37C82 37 87 41 87 47C87 58 72 68 72 68Z"
              fill={white}
              opacity="0.95"
            />
          </g>
          <g transform="translate(60 32)">
            <path
              className="ah-rise ah-rise1"
              d="M0 5C0 5-6 1-6-3C-6-5.5-4-7-2-7C-.7-7 0-6.2 0-5.4C0-6.2.7-7 2-7C4-7 6-5.5 6-3C6 1 0 5 0 5Z"
              fill={flameInner}
            />
          </g>
          <g transform="translate(42 28)">
            <path className="sp sp1" d={SPARK_PATH} fill={white} />
          </g>
          <g transform="translate(78 28)">
            <path className="sp sp2" d={SPARK_PATH} fill={gold} />
          </g>
          <g transform="translate(60 18)">
            <path className="sp sp3" d={SPARK_PATH} fill={white} />
          </g>
        </>
      );
    case "birthday":
      return (
        <>
          <g className="b1-wrap">
            <path d="M18 82Q15 90 19 96" fill="none" stroke={white} strokeWidth="1.5" opacity="0.7" />
            <circle cx="18" cy="72" r="9.5" fill={gold} />
            <circle cx="15" cy="69" r="2" fill={white} opacity="0.55" />
          </g>
          <g className="b2-wrap">
            <path d="M102 85Q105 92 101 97" fill="none" stroke={gold} strokeWidth="1.5" opacity="0.7" />
            <circle cx="102" cy="75" r="9.5" fill={white} />
            <circle cx="99" cy="72" r="2" fill={gold} opacity="0.55" />
          </g>
          <g className="cake-pop">
            <rect x="35" y="57" width="50" height="21" rx="4" fill={white} />
            <path d="M35 61Q41 66 47 61T59 61T71 61T85 61" fill="none" stroke={gold} strokeWidth="2.5" strokeLinecap="round" />
            <rect x="40" y="44" width="40" height="14" rx="3" fill={gold} />
            <rect x="58" y="30" width="4" height="14" rx="1.5" fill={white} />
            <path className="fl" d="M60 17Q66 24 60 31Q54 24 60 17Z" fill={flameInner} />
          </g>
          <g transform="translate(36 28)">
            <path className="sp sp1" d={SPARK_PATH} fill={gold} />
          </g>
          <g transform="translate(84 26)">
            <path className="sp sp2" d={SPARK_PATH} fill={white} />
          </g>
          <g transform="translate(60 12)">
            <path className="sp sp3" d={SPARK_PATH} fill={gold} />
          </g>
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
          <g transform="translate(78 22)">
            <circle className="puff puff1" cx="0" cy="0" r="3.5" fill={white} />
          </g>
          <g transform="translate(83 18)">
            <circle className="puff puff2" cx="0" cy="0" r="2.8" fill={gold} />
          </g>
          <g transform="translate(74 16)">
            <path
              className="puff puff3"
              d="M0 4C0 4-4.5 1-4.5-2C-4.5-3.8-3-5-1.5-5C-.5-5 0-4.4 0-3.8C0-4.4.5-5 1.5-5C3-5 4.5-3.8 4.5-2C4.5 1 0 4 0 4Z"
              fill={doorGlow}
            />
          </g>
          <g className="house-body">
            <rect x="73" y="25" width="8" height="16" rx="1.5" fill={white} />
            <polygon points="24,48 60,17 96,48" fill={gold} />
            <rect x="34" y="48" width="52" height="32" rx="2" fill={white} />
            <path
              className="toran-sway"
              d="M36 48Q48 54 60 48Q72 54 84 48"
              fill="none"
              stroke={flameOuter}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect x="51" y="56" width="18" height="24" fill={doorGlow} />
            <circle className="hearth" cx="60" cy="70" r="4" fill={flameOuter} />
            <rect className="door-l" x="51" y="56" width="9" height="24" fill={doorLeaf} />
            <rect className="door-r" x="60" y="56" width="9" height="24" fill={doorLeaf} />
            <rect className="win" x="39" y="56" width="8" height="9" rx="1" fill={doorGlow} />
            <rect className="win" x="73" y="56" width="8" height="9" rx="1" fill={doorGlow} />
          </g>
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
