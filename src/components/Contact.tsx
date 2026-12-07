import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faCopy,
  faCheck,
  faArrowUpRightFromSquare,
  faFilePdf,
  faFileArrowDown,
  faEye,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { getPortfolioContent } from "../data/portfolioData";
import { uiTranslations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import "../assets/styles/Contact.scss";

function Contact() {
  const { language } = useLanguage();
  const ui = uiTranslations[language];
  const { profileData } = getPortfolioContent(language);

  const [name, setName] = useState<string>("");
  const [contactInfo, setContactInfo] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const [nameError, setNameError] = useState<boolean>(false);
  const [contactError, setContactError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [sentFeedback, setSentFeedback] = useState<boolean>(false);

  const validateFields = () => {
    const isNameEmpty = name.trim() === "";
    const isContactEmpty = contactInfo.trim() === "";
    const isMessageEmpty = message.trim() === "";

    setNameError(isNameEmpty);
    setContactError(isContactEmpty);
    setMessageError(isMessageEmpty);

    return !isNameEmpty && !isContactEmpty && !isMessageEmpty;
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateFields()) {
      setSentFeedback(false);
      return;
    }

    const text = encodeURIComponent(
      ui.contact.whatsappDraftGreeting(
        name.trim(),
        contactInfo.trim(),
        message.trim()
      )
    );
    window.open(
      `https://wa.me/6282335673106?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSentFeedback(true);
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profileData.email);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section className="section-block contact-section" id="contact">
      <div className="section-shell">
        <header className="section-header">
          <span className="section-eyebrow">{ui.contact.eyebrow}</span>
          <h2>{ui.contact.heading}</h2>
          <p className="section-subtitle">{ui.contact.subtitle}</p>
        </header>

        <div className="contact-layout">
          <div className="contact-info-column">
            <div className="contact-card">
              <div className="contact-card-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">{ui.contact.emailLabel}</span>
                <a href={`mailto:${profileData.email}`} className="contact-value">
                  {profileData.email}
                </a>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                >
                  <FontAwesomeIcon icon={copiedEmail ? faCheck : faCopy} />
                  {copiedEmail ? ui.contact.emailCopied : ui.contact.copyEmail}
                </button>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon whatsapp-icon">
                <FontAwesomeIcon icon={faWhatsapp} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">{ui.contact.phoneLabel}</span>
                <a
                  href={profileData.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-value"
                >
                  {profileData.phoneDisplay}
                </a>
                <a
                  href={profileData.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="direct-action-link"
                >
                  <FontAwesomeIcon icon={faPhone} />
                  {ui.contact.directWhatsapp}
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <FontAwesomeIcon icon={faLocationDot} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">{ui.contact.locationLabel}</span>
                <span className="contact-value">{profileData.location}</span>
                <span className="contact-note">{ui.contact.workModeNote}</span>
              </div>
            </div>

            <div className="contact-card contact-cv-card">
              <div className="contact-card-icon cv-icon">
                <FontAwesomeIcon icon={faFilePdf} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">{ui.contact.cvLabel}</span>
                <span className="contact-value">{profileData.cv.fileName}</span>
                <span className="contact-note">{profileData.cv.formatNote}</span>
                <div className="cv-card-actions">
                  <a
                    href={profileData.cv.filePath}
                    download={profileData.cv.fileName}
                    className="cv-download-btn"
                  >
                    <FontAwesomeIcon icon={faFileArrowDown} />
                    {ui.contact.downloadCv}
                  </a>
                  <a
                    href={profileData.cv.filePath}
                    target="_blank"
                    rel="noreferrer"
                    className="cv-preview-link"
                  >
                    <FontAwesomeIcon icon={faEye} />
                    {ui.contact.viewPdf}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form
            className="contact-form-card"
            onSubmit={handleSendWhatsApp}
            noValidate
          >
            <h3>{ui.contact.formHeading}</h3>
            <p className="form-intro">{ui.contact.formIntro}</p>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">{ui.contact.nameLabel}</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder={ui.contact.namePlaceholder}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                  aria-invalid={nameError}
                />
                {nameError && (
                  <span className="field-error">{ui.contact.nameError}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-info">
                  {ui.contact.contactInfoLabel}
                </label>
                <input
                  id="contact-info"
                  type="text"
                  placeholder={ui.contact.contactInfoPlaceholder}
                  value={contactInfo}
                  onChange={(e) => {
                    setContactInfo(e.target.value);
                    if (contactError) setContactError(false);
                  }}
                  aria-invalid={contactError}
                />
                {contactError && (
                  <span className="field-error">
                    {ui.contact.contactInfoError}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">{ui.contact.messageLabel}</label>
              <textarea
                id="contact-message"
                rows={6}
                placeholder={ui.contact.messagePlaceholder}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (messageError) setMessageError(false);
                }}
                aria-invalid={messageError}
              />
              {messageError && (
                <span className="field-error">{ui.contact.messageError}</span>
              )}
            </div>

            {sentFeedback && (
              <div className="form-feedback" role="status">
                {ui.contact.whatsappFeedback}
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                <FontAwesomeIcon icon={faWhatsapp} />
                {ui.contact.submitWhatsapp}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
