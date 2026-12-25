import React, { useState } from "react";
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

// « Woezon » (bienvenue, en éwé), répété : la ligne est doublée pour défiler sans couture.
const Line = () => (
  <span className="hero__line">
    {Array.from({ length: 6 }, (_, i) => (
      <span key={i} className="hero__word">
        Woezon
        <span className="hero__star" />
      </span>
    ))}
  </span>
);

// Accueil : panneau cacao (titre et recherche, passée en enfant), photo de Lomé, bandeau « Woezon ».
const Hero = ({ children }) => {
  const { t } = useLanguage();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__split">
        <div className="hero__panel">
          <h1 className="hero__title" id="hero-title">
            {t("ui.hero.title")}
          </h1>
          {children}
        </div>
        <div className="hero__media">
          {!photoFailed && (
            <>
              <img
                className="hero__photo"
                src={HERO_PHOTO.large}
                srcSet={`${HERO_PHOTO.small} 800w, ${HERO_PHOTO.large} 1600w`}
                sizes="(max-width: 900px) 100vw, 60vw"
                width="1600"
                height="914"
                alt={t("ui.hero.place")}
                fetchPriority="high"
                decoding="async"
                onError={() => setPhotoFailed(true)}
              />
              <a className="hero__credit" href={HERO_PHOTO.source} target="_blank" rel="noopener noreferrer">
                {interpolate(t("ui.hero.photoBy"), { name: HERO_PHOTO.author })}
              </a>
            </>
          )}
        </div>
      </div>
      <div className="hero__band" aria-hidden="true">
        <div className="hero__track">
          <Line />
          <Line />
        </div>
      </div>
      <p className="hero__lead">{t("ui.hero.lead")}</p>
    </section>
  );
};

export default Hero;
