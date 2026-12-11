import React, { useEffect, useMemo, useState } from "react";
import { CATEGORY_CATALOG } from "../data/celebrationCatalogData";
import {
  getBilingualCouple,
  getBilingualDate,
  getBilingualFormatLabel,
  getBilingualKicker,
  getBilingualVenue,
} from "../data/languageData";

export function CategoryPage({
  categorySlug = "wedding",
  subcategorySlug = "all",
  cartIds,
  onPreviewTemplate,
  onAddToCart,
}) {
  const category = CATEGORY_CATALOG[categorySlug] || CATEGORY_CATALOG.wedding;
  const activeSub =
    category.subcategories.find((sub) => sub.slug === subcategorySlug) ||
    category.subcategories[0];

  const [selectedFilter, setSelectedFilter] = useState(category.defaultFilter);
  const [language, setLanguage] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setSelectedFilter(category.defaultFilter);
    setLanguage("All");
    setSearch("");
  }, [category.slug, category.defaultFilter, subcategorySlug]);

  const filteredTemplates = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = category.templates.filter((item) => {
      if (activeSub.slug !== "all") {
        const matchesSub =
          item.subcategory === activeSub.slug ||
          item.alsoMatches?.includes(activeSub.slug);
        if (!matchesSub) return false;
      }
      if (
        selectedFilter !== category.defaultFilter &&
        item.tradition !== selectedFilter
      ) {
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
  }, [
    category,
    activeSub.slug,
    selectedFilter,
    language,
    sortBy,
    search,
  ]);

  const resetFilters = () => {
    setSelectedFilter(category.defaultFilter);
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
          {activeSub.slug === "all" ? (
            <span aria-current="page">{category.title}</span>
          ) : (
            <>
              <a href={`#/${category.slug}`}>{category.title}</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{activeSub.label}</span>
            </>
          )}
        </nav>

        <div className="whero">
          <div>
            <span className="wbadge">{activeSub.badge}</span>
            <h1>{activeSub.title}</h1>
            <p>{activeSub.subtitle}</p>
            <div className="whighlights">
              {activeSub.highlights.map((item) => (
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

        <nav className="wsubnav" aria-label={`${category.title} formats`}>
          {category.subcategories.map((sub) => {
            const isCurrent = sub.slug === activeSub.slug;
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
          <div
            className="wtraditions"
            role="group"
            aria-label={`Filter by ${category.filterLabel}`}
          >
            {category.filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                className="ec"
                aria-pressed={selectedFilter === option}
                onClick={() => setSelectedFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="wcontrols">
            <input
              type="search"
              className="einp wsearch"
              placeholder={`Search ${category.title.toLowerCase()} designs, theme, or city...`}
              aria-label={`Search ${category.title.toLowerCase()} templates`}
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
            <h2>No matching {category.title.toLowerCase()} designs</h2>
            <p>
              Try clearing your search or choosing another {category.filterLabel} or format.
            </p>
            <button type="button" className="ib pri" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="wgrid">
            {filteredTemplates.map((template) => {
              const inCart = cartIds.has(template.id);
              const showHindi = language === "Bilingual";
              const coupleLine = getBilingualCouple(template.couple, showHindi);
              const dateLine = getBilingualDate(template.date, showHindi);
              const venueLine = getBilingualVenue(template.venue, showHindi);
              return (
                <article key={template.id} className="wcard">
                  <button
                    type="button"
                    className="wpreviewbtn"
                    aria-label={`Preview ${template.name}`}
                    onClick={() =>
                      onPreviewTemplate(
                        template,
                        category,
                        showHindi ? "English + Hindi" : undefined
                      )
                    }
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
                      <span className="wformatpill">
                        {getBilingualFormatLabel(template.formatLabel, showHindi)}
                      </span>
                      {template.isNew && (
                        <span className="wnewpill">
                          {showHindi ? "नया • New" : "New"}
                        </span>
                      )}
                      <div className="po">✦ ❋ ✦</div>
                      <div className="pk">
                        {getBilingualKicker(template.kicker, showHindi)}
                      </div>
                      <div className="pn">
                        {coupleLine.primary}
                        {coupleLine.secondary && (
                          <span className="wpen-sub">{coupleLine.secondary}</span>
                        )}
                      </div>
                      <div className="pd">
                        {dateLine.primary}
                        {dateLine.secondary && (
                          <span className="wpen-sub">{dateLine.secondary}</span>
                        )}
                      </div>
                      <div className="wvenue">
                        {venueLine.primary}
                        {venueLine.secondary && (
                          <span className="wpen-sub">{venueLine.secondary}</span>
                        )}
                      </div>
                      {showHindi && (
                        <div className="wphindi-note">
                          सपरिवार सादर निमंत्रण • Warmly Invited
                        </div>
                      )}
                      <span className="whoverhint">
                        {showHindi
                          ? "देखें एवं बदलें • Preview & customize"
                          : "Preview & customize"}
                      </span>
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
                        onClick={() =>
                          onPreviewTemplate(
                            template,
                            category,
                            showHindi ? "English + Hindi" : undefined
                          )
                        }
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
            <h2>Included with {activeSub.title}</h2>
            <p>
              Designed for effortless Indian celebrations—preview everything for
              free before you pay.
            </p>
          </div>
          <div className="winclist">
            {activeSub.included.map((point) => (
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
