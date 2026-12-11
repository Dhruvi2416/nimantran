import React, { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "../data/homeData";
import { getCategoryItemHref } from "../data/celebrationCatalogData";

function getMenuItemHref(groupLabel, itemLabel) {
  return getCategoryItemHref(groupLabel, itemLabel);
}

export function Header({
  cartCount = 0,
  user = null,
  onCartClick,
  onLoginClick,
  onOpenDrawer,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const openedByRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = () => {
    openedByRef.current = null;
    setOpenMenu(null);
  };

  useEffect(() => {
    const handlePointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        closeMenu();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleCategoryEnter = (label) => {
    if (openMenu !== label) {
      openedByRef.current = "hover";
      setOpenMenu(label);
    }
  };

  const handleCategoryClick = (label) => {
    if (openMenu === label && openedByRef.current === "click") {
      closeMenu();
      return;
    }
    openedByRef.current = "click";
    setOpenMenu(label);
  };

  const handleCategoryFocus = (e, label) => {
    if (e.target.matches?.(":focus-visible")) {
      openedByRef.current = "focus";
      setOpenMenu(label);
    }
  };

  return (
    <header className="bar">
      <div className="wrap">
        <a className="logo" href="#top">
          Nimantran
        </a>

        <ul
          ref={menuRef}
          className="menu"
          onMouseLeave={() => {
            if (openedByRef.current === "hover") {
              closeMenu();
            }
          }}
          onBlur={(e) => {
            if (
              menuRef.current &&
              !menuRef.current.contains(e.relatedTarget)
            ) {
              closeMenu();
            }
          }}
        >
          <li
            onMouseEnter={() => {
              closeMenu();
            }}
          >
            <a href="#top" onClick={closeMenu}>
              Home
            </a>
          </li>
          {NAV_ITEMS.map((group) => {
            const isOpen = openMenu === group.label;
            return (
              <li
                key={group.label}
                className={isOpen ? "open" : undefined}
                onMouseEnter={() => handleCategoryEnter(group.label)}
                onFocus={(e) => handleCategoryFocus(e, group.label)}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  onClick={() => handleCategoryClick(group.label)}
                >
                  {group.label} ▾
                </button>
                <ul className="dd">
                  {group.items.map((item) => (
                    <li key={item}>
                      <a
                        href={getMenuItemHref(group.label, item)}
                        onClick={closeMenu}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <button className="ib" type="button" aria-label="Cart" onClick={onCartClick}>
          Cart ({cartCount})
        </button>
        {user ? (
          <button
            className="ib pri userbtn-icon"
            type="button"
            aria-label={`Account: ${user.displayName || user.email || "My account"}`}
            title={user.displayName || user.email || "My account"}
            onClick={onLoginClick}
          >
            {user.photoURL ? (
              <img
                className="userbtn-avatar"
                src={user.photoURL}
                alt={user.displayName || "Profile"}
                referrerPolicy="no-referrer"
              />
            ) : (
              <span>
                {(user.displayName || user.email || "N")
                  .charAt(0)
                  .toUpperCase()}
              </span>
            )}
          </button>
        ) : (
          <button className="ib pri" type="button" onClick={onLoginClick}>
            Login
          </button>
        )}
        <button
          className="ib burger"
          type="button"
          aria-label="Open menu"
          onClick={onOpenDrawer}
        >
          Menu
        </button>
      </div>
    </header>
  );
}

export function MobileDrawer({ isOpen, onClose }) {
  return (
    <div className={`drawer${isOpen ? " open" : ""}`}>
      <button className="ib" type="button" onClick={onClose}>
        Close
      </button>
      <div>
        {NAV_ITEMS.map((group) => (
          <React.Fragment key={group.label}>
            <h3>{group.label}</h3>
            {group.items.map((item) => (
              <a
                key={item}
                href={getMenuItemHref(group.label, item)}
                onClick={onClose}
              >
                {item}
              </a>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
