import React, { useState } from "react";
import {
  FAQS,
  FOOTER_COLUMNS,
  FORMAT_TABS,
  HOW_IT_WORKS_STEPS,
  RIBBON_TEXT,
  TRUST_ITEMS,
  WHY_FEATURES,
} from "../data/homeData";
import { getCategoryItemHref } from "../data/celebrationCatalogData";

const TAB_KEYS = Object.keys(FORMAT_TABS);

export function Ribbon() {
  return (
    <div className="rwrap" aria-hidden="true">
      <div className="ribbon">
        <div className="rt">{RIBBON_TEXT + RIBBON_TEXT}</div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how">
      <div className="wrap">
        <div className="head">
          <h2>Ready in three steps</h2>
          <p>
            No design skills needed. Most people finish before their tea gets
            cold.
          </p>
        </div>

        <div className="steps">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.title} className="step">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FormatTabs() {
  const [activeTab, setActiveTab] = useState(TAB_KEYS[0]);

  return (
    <section className="band">
      <div className="wrap">
        <div className="head">
          <h2>One celebration, three ways to invite</h2>
          <p>Choose the format that suits your guests.</p>
        </div>

        <div className="tabs" role="tablist">
          {TAB_KEYS.map((key) => (
            <button
              key={key}
              className="tab"
              role="tab"
              type="button"
              aria-selected={activeTab === key}
              onClick={() => setActiveTab(key)}
            >
              {key}
            </button>
          ))}
        </div>

        <p className="tp">{FORMAT_TABS[activeTab]}</p>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section>
      <div className="wrap">
        <div className="head">
          <h2>Why families pick Nimantran</h2>
        </div>

        <div className="feat">
          {WHY_FEATURES.map((feature) => (
            <div key={feature.title} className="f">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="faq">
      <div className="wrap faq">
        <div className="head">
          <h2>Questions, answered</h2>
        </div>

        <div>
          {FAQS.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>

        <div className="help">
          <a href="#soon">
            <b>Chat on WhatsApp</b>Get help choosing a design
          </a>
          <a href="#soon">
            <b>Email us</b>hello@nimantran.example
          </a>
          <a href="#soon">
            <b>Contact page</b>We reply fast
          </a>
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <div className="wrap trust">
      {TRUST_ITEMS.map((item) => (
        <div key={item.title}>
          <b>{item.title}</b>
          <span>{item.subtitle}</span>
        </div>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <h3>Nimantran</h3>
            <p>Digital invitations, made with care in India.</p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3>{col.heading}</h3>
              {col.links.map((label) => (
                <a
                  key={label}
                  href={
                    col.heading === "Explore"
                      ? getCategoryItemHref(label, "All")
                      : "#soon"
                  }
                >
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="copy">© 2026 Nimantran. All rights reserved.</div>
      </div>
    </footer>
  );
}
