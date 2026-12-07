import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faFileArrowDown,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { getPortfolioContent } from "../data/portfolioData";
import { uiTranslations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import "../assets/styles/Footer.scss";

function Footer() {
  const { language } = useLanguage();
  const ui = uiTranslations[language];
  const { profileData } = getPortfolioContent(language);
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
            aria-label={ui.footer.emailAria}
            className="footer-link-pill"
          >
            <FontAwesomeIcon icon={faEnvelope} />
            {profileData.email}
          </a>
          <a
            href={profileData.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={ui.footer.whatsappAria}
            className="footer-link-pill"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            {profileData.phoneDisplay}
          </a>
          <a
            href={profileData.cv.filePath}
            download={profileData.cv.fileName}
            aria-label={ui.footer.downloadCvAria}
            className="footer-link-pill"
          >
            <FontAwesomeIcon icon={faFileArrowDown} />
            {ui.footer.downloadCv}
          </a>
        </div>
      </div>

      <div className="section-shell footer-bottom">
        <p>
          © {currentYear} {profileData.fullName}. {ui.footer.copyrightSuffix}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
