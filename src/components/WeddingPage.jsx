import React, { useEffect, useMemo, useState } from "react";
import {
  WEDDING_SUBCATEGORIES,
  WEDDING_SUBCATEGORY_MAP,
  WEDDING_TEMPLATES,
  WEDDING_TRADITIONS,
} from "../data/weddingData";

export function WeddingPage({
  subcategorySlug = "all",
  cartIds,
  onPreviewTemplate,
  onAddToCart,
}) {
  const [tradition, setTradition] = useState("All traditions");
  const [language, setLanguage] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [search, setSearch] = useState("");

  const activeCategory =
    WEDDING_SUBCATEGORY_MAP[subcategorySlug] || WEDDING_SUBCATEGORIES[0];

  useEffect(() => {
    setTradition("All traditions");
    setLanguage("All");
    setSearch("");
  }, [subcategorySlug]);

  const filteredTemplates = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = WEDDING_TEMPLATES.filter((item) => {
      if (
        activeCategory.slug !== "all" &&
        item.subcategory !== activeCategory.slug
      ) {
        return false;
      }
      if (tradition !== "All traditions" && item.tradition !== tradition) {
        return false;
      }
      if (language !== "All" && item.language !== language) {
        return false;
      }
      if (query) {
        const haystack = [
          item.name,
          item.tradition,
          item.kicker,
          item.couple,
          item.venue,
          item.description,
          item.formatLabel,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "newest") {
        if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
        return b.popularity - a.popularity;
      }
      return b.popularity - a.popularity;
    });
  }, [activeCategory.slug, tradition, language, sortBy, search]);

  const resetFilters = () => {
    setTradition("All traditions");
    setLanguage("All");
    setSortBy("popular");
    setSearch("");
  };

  return (
    <div className="wpage">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="#top">Home</a>
          <span aria-hidden="true">/</span>
          {activeCategory.slug === "all" ? (
            <span aria-current="page">Wedding</span>
          ) : (
            <>
              <a href="#/wedding">Wedding</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{activeCategory.label}</span>
            </>
          )}
        </nav>

        <div className="whero">
          <div>
            <span className="wbadge">{activeCategory.badge}</span>
            <h1>{activeCategory.title}</h1>
            <p>{activeCategory.subtitle}</p>
            <div className="whighlights">
              {activeCategory.highlights.map((item) => (
                <span key={item} className="whchip">
                  ✦ {item}
                </span>
              ))}
            </div>
          </div>
          <div className="wcountbox">
            <strong>{filteredTemplates.length}</strong>
            <span>
              {filteredTemplates.length === 1 ? "design ready" : "designs ready"}
            </span>
          </div>
        </div>

        <nav className="wsubnav" aria-label="Wedding formats">
          {WEDDING_SUBCATEGORIES.map((sub) => {
            const isCurrent = sub.slug === activeCategory.slug;
            return (
              <a
                key={sub.slug}
                href={sub.route}
                className={`wsub${isCurrent ? " active" : ""}`}
                aria-current={isCurrent ? "page" : undefined}
              >
                {sub.label}
              </a>
            );
          })}
        </nav>

        <div className="wtoolbar">
          <div className="wtraditions" role="group" aria-label="Filter by tradition">
            {WEDDING_TRADITIONS.map((item) => (
              <button
                key={item}
                type="button"
                className="ec"
                aria-pressed={tradition === item}
                onClick={() => setTradition(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="wcontrols">
            <input
              type="search"
              className="einp wsearch"
              placeholder="Search designs, rituals, or city..."
              aria-label="Search wedding templates"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="wselect"
              aria-label="Filter by language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="All">All languages</option>
              <option value="English">English</option>
              <option value="Bilingual">English &amp; Hindi / Regional</option>
            </select>
            <select
              className="wselect"
              aria-label="Sort templates"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popular">Most popular</option>
              <option value="newest">Newest first</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
            </select>
          </div>
        </div>

        {filteredTemplates.length === 0 ? (
          <div className="wempty">
            <h2>No matching wedding designs</h2>
            <p>
              Try clearing your search or choosing another tradition or format.
            </p>
            <button type="button" className="ib pri" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="wgrid">
            {filteredTemplates.map((template) => {
              const inCart = cartIds.has(template.id);
              return (
                <article key={template.id} className="wcard">
                  <button
                    type="button"
                    className="wpreviewbtn"
                    aria-label={`Preview ${template.name}`}
                    onClick={() => onPreviewTemplate(template)}
                  >
                    <div
                      className="pcard wcardart"
                      style={{
                        background: template.palette.bg,
                        color: template.palette.ink,
                        "--ac": template.palette.accent,
                        "--bs": template.borderStyle,
                      }}
                    >
                      <span className="wformatpill">{template.formatLabel}</span>
                      {template.isNew && <span className="wnewpill">New</span>}
                      <div className="po">✦ ❋ ✦</div>
                      <div className="pk">{template.kicker}</div>
                      <div className="pn">{template.couple}</div>
                      <div className="pd">{template.date}</div>
                      <div className="wvenue">{template.venue}</div>
                      <span className="whoverhint">Preview &amp; customize</span>
                    </div>
                  </button>

                  <div className="wmeta">
                    <div className="wmetatop">
                      <div>
                        <h3>{template.name}</h3>
                        <span className="wtags">
                          {template.tradition} • {template.language}
                        </span>
                      </div>
                      <strong className="wprice">₹{template.price}</strong>
                    </div>
                    <p className="wdesc">{template.description}</p>
                    <div className="wactions">
                      <button
                        type="button"
                        className="ib"
                        onClick={() => onPreviewTemplate(template)}
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        className={`ib${inCart ? "" : " pri"}`}
                        onClick={() => onAddToCart(template)}
                      >
                        {inCart ? "In cart ✓" : "Add to cart"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <section className="band wincluded">
        <div className="wrap">
          <div className="head">
            <h2>Included with {activeCategory.title}</h2>
            <p>
              Designed for effortless Indian wedding planning—preview everything
              for free before you pay.
            </p>
          </div>
          <div className="winclist">
            {activeCategory.included.map((point) => (
              <div key={point} className="wincitem">
                <span>✦</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
