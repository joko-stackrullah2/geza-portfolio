import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faArrowDown,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import avatarImg from "../assets/images/geza_avatar.jpg";
import { profileData, highlightStats } from "../data/portfolioData";
import "../assets/styles/Main.scss";

function Main() {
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
                Hubungi via WhatsApp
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
                Lihat Proyek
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
                  <span className="meta-label">Bidang Keahlian</span>
                  <span className="meta-value">
                    Web, E-Commerce, ERP, IT Support &amp; Android
                  </span>
                </div>
                <div className="profile-meta-row">
                  <span className="meta-label">Pengalaman</span>
                  <span className="meta-value">5+ Tahun (Full-Time &amp; Freelance)</span>
                </div>
                <div className="profile-meta-row">
                  <span className="meta-label">Domisili</span>
                  <span className="meta-value">{profileData.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stats-grid" aria-label="Ringkasan pencapaian utama">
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
