import React, { useEffect, useState } from "react";
import { WEDDING_SUBCATEGORY_MAP } from "../data/weddingData";

export function TemplatePreviewModal({
  template,
  inCart,
  onClose,
  onAddToCart,
  onDemoPurchase,
}) {
  const [couple, setCouple] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [langChoice, setLangChoice] = useState("English");
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeEventIdx, setActiveEventIdx] = useState(0);
  const [pdfPage, setPdfPage] = useState(1);
  const [rsvpSent, setRsvpSent] = useState(false);

  useEffect(() => {
    if (!template) return;
    setCouple("");
    setDate("");
    setVenue("");
    setLangChoice(template.language === "Bilingual" ? "English + Hindi" : "English");
    setIsPlaying(false);
    setActiveEventIdx(0);
    setPdfPage(1);
    setRsvpSent(false);
  }, [template]);

  if (!template) return null;

  const isVideo = template.subcategory.includes("video");
  const isWebsite = template.subcategory === "website-invitation";
  const isPdf = template.subcategory === "pdf-invitation";
  const subInfo = WEDDING_SUBCATEGORY_MAP[template.subcategory];

  const kickerText =
    langChoice.includes("Hindi") && template.kicker === "Shubh Vivah"
      ? "शुभ विवाह • Shubh Vivah"
      : template.kicker;

  return (
    <div
      className="modal open"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${template.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="box wpreviewmodal">
        <button
          className="x"
          type="button"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        <div className="wpgrid">
          <div>
            <div
              className={`pcard wpstage${isPlaying ? " playing" : ""}`}
              style={{
                background: template.palette.bg,
                color: template.palette.ink,
                "--ac": template.palette.accent,
                "--bs": template.borderStyle,
              }}
            >
              <span className="wformatpill">{template.formatLabel}</span>

              {isPdf && pdfPage === 2 ? (
                <>
                  <div className="pk">Wedding Itinerary</div>
                  <div className="pn" style={{ fontSize: "22px" }}>
                    {couple.trim() || template.couple}
                  </div>
                  <ul className="wpevents">
                    {template.events.map((ev) => (
                      <li key={ev}>✦ {ev}</li>
                    ))}
                  </ul>
                  <div className="wvenue">{venue.trim() || template.venue}</div>
                </>
              ) : (
                <>
                  <div className="po">✦ ❋ ✦</div>
                  <div className="pk">{kickerText}</div>
                  <div className="pn">{couple.trim() || template.couple}</div>
                  <div className="pd">{date.trim() || template.date}</div>
                  <div className="wvenue">{venue.trim() || template.venue}</div>
                </>
              )}

              {isWebsite && (
                <div className="wpwebbar">
                  <div className="wpwebpills">
                    {template.events.map((ev, idx) => (
                      <button
                        key={ev}
                        type="button"
                        className={`wpwebtab${activeEventIdx === idx ? " active" : ""}`}
                        onClick={() => setActiveEventIdx(idx)}
                      >
                        {ev}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="wpwebtab active"
                    onClick={() => setRsvpSent(true)}
                  >
                    {rsvpSent
                      ? "RSVP Confirmed ✓"
                      : `RSVP for ${template.events[activeEventIdx]}`}
                  </button>
                </div>
              )}
            </div>

            {isVideo && (
              <div className="wpplayer">
                <button
                  type="button"
                  className="ib pri"
                  onClick={() => setIsPlaying((prev) => !prev)}
                >
                  {isPlaying ? "Pause preview" : "Play preview ▶"}
                </button>
                <span>♪ {template.musicTrack}</span>
              </div>
            )}

            {isPdf && (
              <div className="wpplayer">
                <button
                  type="button"
                  className={`ib${pdfPage === 1 ? " pri" : ""}`}
                  onClick={() => setPdfPage(1)}
                >
                  Page 1: Cover
                </button>
                <button
                  type="button"
                  className={`ib${pdfPage === 2 ? " pri" : ""}`}
                  onClick={() => setPdfPage(2)}
                >
                  Page 2: Events
                </button>
              </div>
            )}
          </div>

          <div className="wpform">
            <span className="wbadge">{subInfo?.label || "Wedding"}</span>
            <h2>{template.name}</h2>
            <p>
              {template.tradition} • {template.formatLabel} •{" "}
              <strong>₹{template.price}</strong>
            </p>

            <label className="el" htmlFor="wp-couple">
              Couple names
            </label>
            <input
              id="wp-couple"
              className="inp"
              maxLength={36}
              placeholder={template.couple}
              value={couple}
              onChange={(e) => setCouple(e.target.value)}
            />

            <label className="el" htmlFor="wp-date">
              Date &amp; timing
            </label>
            <input
              id="wp-date"
              className="inp"
              maxLength={40}
              placeholder={template.date}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <label className="el" htmlFor="wp-venue">
              Venue &amp; city
            </label>
            <input
              id="wp-venue"
              className="inp"
              maxLength={48}
              placeholder={template.venue}
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
            />

            <label className="el" htmlFor="wp-lang">
              Language preview
            </label>
            <select
              id="wp-lang"
              className="inp"
              value={langChoice}
              onChange={(e) => setLangChoice(e.target.value)}
            >
              <option value="English">English</option>
              <option value="English + Hindi">English + Hindi</option>
            </select>

            <div className="wpcta">
              <button
                type="button"
                className="full"
                onClick={() => onAddToCart(template)}
              >
                {inCart
                  ? "Already in cart ✓"
                  : `Add to cart — ₹${template.price}`}
              </button>
              <button
                type="button"
                className="full w"
                onClick={() => onDemoPurchase(template)}
              >
                Preview checkout (Demo)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
