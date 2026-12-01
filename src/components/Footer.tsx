import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { profileData } from "../data/portfolioData";
import "../assets/styles/Footer.scss";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div className="footer-brand">
          <div className="footer-name">
            {profileData.shortName}
            <span className="brand-dot">.</span>
          </div>
          <p className="footer-role">{profileData.headline}</p>
          <p className="footer-location">
            <FontAwesomeIcon icon={faLocationDot} />
            {profileData.location}
          </p>
        </div>

        <div className="footer-links">
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Kirim Email"
            className="footer-link-pill"
          >
            <FontAwesomeIcon icon={faEnvelope} />
            {profileData.email}
          </a>
          <a
            href={profileData.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Hubungi WhatsApp"
            className="footer-link-pill"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            {profileData.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="section-shell footer-bottom">
        <p>
          © {currentYear} {profileData.fullName}. Seluruh informasi disusun sesuai CV terbaru.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
