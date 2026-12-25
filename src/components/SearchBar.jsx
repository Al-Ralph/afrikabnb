import React, { useState, useRef, useEffect, useCallback } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useSearch } from "../context/SearchContext";
import PlacesAutocompleteInput from "./PlacesAutocompleteInput";
import DatePickerPanel from "./DatePickerPanel";
import GuestsPanel from "./GuestsPanel";
import { formatDateShort } from "../utils/dateUtils";
import { pluralize } from "../utils/plural";
import "./SearchBar.css";

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

function formatGuestsSummary(t, language, { adults, children, babies, pets }) {
  const parts = [];
  if (adults > 0) parts.push(pluralize(t, language, "guests.summary.adults", adults));
  if (children > 0) parts.push(pluralize(t, language, "guests.summary.children", children));
  if (babies > 0) parts.push(pluralize(t, language, "guests.summary.babies", babies));
  if (pets > 0) parts.push(pluralize(t, language, "guests.summary.pets", pets));
  return parts.join(", ");
}

const SearchBar = () => {
  const { t, language } = useLanguage();
  const { searchParams, setSearchParams, applySearch } = useSearch();
  const [datesOpen, setDatesOpen] = useState(false);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const datesRef = useRef(null);
  const guestsRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (datesRef.current && !datesRef.current.contains(e.target)) setDatesOpen(false);
      if (guestsRef.current && !guestsRef.current.contains(e.target)) setGuestsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Échap ferme le panneau ouvert et rend le focus au champ (le panneau recouvre le suivant).
  useEffect(() => {
    if (!datesOpen && !guestsOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      (datesOpen ? datesRef : guestsRef).current?.querySelector(".search-input-btn")?.focus();
      setDatesOpen(false);
      setGuestsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [datesOpen, guestsOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDatesOpen(false);
    setGuestsOpen(false);
    applySearch();
  };

  const handleWhereChange = useCallback(
    (v) => setSearchParams((p) => ({ ...p, where: v })),
    [setSearchParams]
  );

  const hasDates = Boolean(searchParams.checkIn && searchParams.checkOut);
  const datesLabel = hasDates
      ? `${formatDateShort(searchParams.checkIn, language)} - ${formatDateShort(searchParams.checkOut, language)}`
      : t("searchBar.dates");

  const guestsSummary = formatGuestsSummary(t, language, searchParams);
  const guestsLabel = guestsSummary || t("searchBar.guests");

  // Une phrase à compléter : « Je vais à … à ces dates … avec … ».
  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-bar-inner">
        <div className="search-field">
          <span className="search-field-label" aria-hidden="true">{t("searchBar.goTo")}</span>
          <PlacesAutocompleteInput
            value={searchParams.where}
            onChange={handleWhereChange}
            placeholder={t("searchBar.where")}
            className="search-input"
            aria-label={t("searchBar.destination")}
          />
        </div>
        <div className="search-field search-field--clickable" ref={datesRef}>
          <span className="search-field-label" id="search-dates-label">{t("searchBar.onDates")}</span>
          <button
            type="button"
            id="search-dates-value"
            aria-labelledby="search-dates-label search-dates-value"
            className={`search-input search-input-btn${hasDates ? "" : " search-input-btn--empty"}`}
            onClick={() => { setDatesOpen(!datesOpen); setGuestsOpen(false); }}
            aria-expanded={datesOpen}
            aria-haspopup="dialog"
          >
            {datesLabel}
          </button>
          {datesOpen && (
            <div className="search-bar-dropdown search-bar-dropdown--dates">
              <DatePickerPanel
                checkIn={searchParams.checkIn}
                checkOut={searchParams.checkOut}
                flexibility={searchParams.flexibility}
                onCheckInChange={(d) => setSearchParams((p) => ({ ...p, checkIn: d }))}
                onCheckOutChange={(d) => setSearchParams((p) => ({ ...p, checkOut: d }))}
                onFlexibilityChange={(id) => setSearchParams((p) => ({ ...p, flexibility: id }))}
              />
            </div>
          )}
        </div>
        <div className="search-field search-field--clickable" ref={guestsRef}>
          <span className="search-field-label" id="search-guests-label">{t("searchBar.with")}</span>
          <button
            type="button"
            id="search-guests-value"
            aria-labelledby="search-guests-label search-guests-value"
            className={`search-input search-input-btn${guestsSummary ? "" : " search-input-btn--empty"}`}
            onClick={() => { setGuestsOpen(!guestsOpen); setDatesOpen(false); }}
            aria-expanded={guestsOpen}
            aria-haspopup="dialog"
          >
            {guestsLabel}
          </button>
          {guestsOpen && (
            <div className="search-bar-dropdown search-bar-dropdown--guests">
              <GuestsPanel
                adults={searchParams.adults}
                children={searchParams.children}
                babies={searchParams.babies}
                pets={searchParams.pets}
                onChange={(guests) => setSearchParams((p) => ({ ...p, ...guests }))}
              />
            </div>
          )}
        </div>
        <button type="submit" className="search-btn">
          <SearchIcon />
          <span>{t("searchBar.search")}</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
