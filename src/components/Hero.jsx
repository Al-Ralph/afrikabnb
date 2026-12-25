import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { interpolate } from "../utils/plural";
import "./Hero.css";

// Photo : « Lomé view », Edouard TAMBA — licence Unsplash (voir DESIGN.md).
const HERO_PHOTO = {
  small: "/images/hero-lome-800.webp",
  large: "/images/hero-lome-1600.webp",
  author: "Edouard TAMBA",
  source: "https://unsplash.com/photos/QpPBoQw9O3U",
};

// « Woezon » (bienvenue, en éwé) répété : la ligne défile ; une copie claire, découpée au carré de la photo,
// fait passer les lettres au blanc quand elles traversent Lomé.
const WORD = "Woezon";
const Line = () => (
  <span className="hero__line">
    {Array.from({ length: 6 }, (_, i) => (
      <span key={i} className="hero__word">
        {WORD}
        <span className="hero__star" />
      </span>
    ))}
  </span>
);

// Accueil, identité « Woezon » : couleurs du drapeau togolais, le mot d'accueil en monument, une photo de Lomé au centre.
// La recherche (rendue par Home) chevauche le bas de la scène.
const Hero = () => {
  const { t } = useLanguage();
  const [photoFailed, setPhotoFailed] = useState(false);

  const scrollToListings = () => {
    const el = document.getElementById("listings-anchor");
    if (!el) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__band" aria-hidden="true">
          <div className="hero__track">
            <Line />
            <Line />
          </div>
          {!photoFailed && (
            <div className="hero__window">
              <img
                className="hero__photo"
                src={HERO_PHOTO.large}
                srcSet={`${HERO_PHOTO.small} 800w, ${HERO_PHOTO.large} 1600w`}
                sizes="(max-width: 768px) 90vw, 560px"
                width="1600"
                height="914"
                alt=""
                fetchPriority="high"
                decoding="async"
                onError={() => setPhotoFailed(true)}
              />
              <div className="hero__track hero__track--light">
                <Line />
                <Line />
              </div>
            </div>
          )}
        </div>
        <div className="hero__content">
          <h1 className="hero__title" id="hero-title">
            {t("ui.hero.title")}
          </h1>
          <p className="hero__lead">{t("ui.hero.lead")}</p>
          <p className="hero__fact">{t("ui.hero.fact")}</p>
          <div className="hero__actions">
            <button type="button" className="btn hero__cta hero__cta--main" onClick={scrollToListings}>
              {t("home.cinematicCta")}
            </button>
            <Link className="btn hero__cta hero__cta--ghost" to="/carte">
              {t("header.map")}
            </Link>
          </div>
          {!photoFailed && (
            <p className="hero__credit">
              <span>{t("ui.hero.place")}</span>
              <span aria-hidden="true"> · </span>
              <a href={HERO_PHOTO.source} target="_blank" rel="noopener noreferrer">
                {interpolate(t("ui.hero.photoBy"), { name: HERO_PHOTO.author })}
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
