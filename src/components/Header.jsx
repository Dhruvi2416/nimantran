import React from "react";
import { NAV_ITEMS } from "../data/homeData";

export function Header({ isLoggedIn, onCartClick, onLoginClick, onOpenDrawer }) {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="logo" href="#top">
          Nimantran
        </a>

        <ul className="menu">
          <li>
            <a href="#top">Home</a>
          </li>
          {NAV_ITEMS.map((group) => (
            <li key={group.label}>
              <button type="button" aria-haspopup="true">
                {group.label} ▾
              </button>
              <ul className="dd">
                {group.items.map((item) => (
                  <li key={item}>
                    <a href="#soon">{item}</a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <button className="ib" type="button" aria-label="Cart" onClick={onCartClick}>
          Cart (0)
        </button>
        <button className="ib pri" type="button" onClick={onLoginClick}>
          {isLoggedIn ? "My account" : "Login"}
        </button>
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
              <a key={item} href="#soon">
                {item}
              </a>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
