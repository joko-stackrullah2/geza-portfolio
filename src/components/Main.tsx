import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faArrowDown,
  faFileArrowDown,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import avatarImg from "../assets/images/geza_avatar.jpg";
import { getPortfolioContent } from "../data/portfolioData";
import { uiTranslations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import "../assets/styles/Main.scss";

function Main() {
  const { language } = useLanguage();
  const ui = uiTranslations[language];
  const { profileData, highlightStats } = getPortfolioContent(language);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-section" id="about">
      <div className="section-shell">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badges">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {profileData.availability}
              </span>
              <span className="location-pill">
                <FontAwesomeIcon icon={faLocationDot} />
                {profileData.location}
              </span>
            </div>

            <div className="hero-identity">
              <h1>{profileData.shortName}</h1>
              <p className="hero-full-name">{profileData.fullName}</p>
            </div>

            <div className="hero-role-block">
              <p className="hero-headline">{profileData.headline}</p>
              <div className="hero-specialties">
                {profileData.specialties.map((item) => (
                  <span key={item} className="specialty-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <p className="hero-summary">{profileData.summary}</p>

            <div className="hero-actions">
              <a
                href={profileData.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                {ui.hero.whatsappCta}
              </a>
              <a
                href={profileData.cv.filePath}
                download={profileData.cv.fileName}
                className="btn-secondary btn-cv-download"
              >
                <FontAwesomeIcon icon={faFileArrowDown} />
                {ui.hero.downloadCvCta}
              </a>
              <a href={`mailto:${profileData.email}`} className="btn-secondary">
                <FontAwesomeIcon icon={faEnvelope} />
                {profileData.email}
              </a>
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-ghost"
              >
                {ui.hero.viewProjectsCta}
                <FontAwesomeIcon icon={faArrowDown} />
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-card">
              <div className="avatar-frame">
                <img src={avatarImg} alt={profileData.fullName} />
              </div>
              <div className="profile-card-meta">
                <div className="profile-meta-row">
                  <span className="meta-label">{ui.hero.meta.expertiseLabel}</span>
                  <span className="meta-value">{ui.hero.meta.expertiseValue}</span>
                </div>
                <div className="profile-meta-row">
                  <span className="meta-label">{ui.hero.meta.experienceLabel}</span>
                  <span className="meta-value">{ui.hero.meta.experienceValue}</span>
                </div>
                <div className="profile-meta-row">
                  <span className="meta-label">{ui.hero.meta.locationLabel}</span>
                  <span className="meta-value">{profileData.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stats-grid" aria-label={ui.hero.statsAria}>
          {highlightStats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-detail">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Main;
