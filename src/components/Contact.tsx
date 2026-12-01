import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faCopy,
  faCheck,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { profileData } from "../data/portfolioData";
import "../assets/styles/Contact.scss";

function Contact() {
  const [name, setName] = useState<string>("");
  const [contactInfo, setContactInfo] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const [nameError, setNameError] = useState<boolean>(false);
  const [contactError, setContactError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string>("");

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
      setFeedback("");
      return;
    }

    const text = encodeURIComponent(
      `Halo Geza, saya ${name.trim()} (${contactInfo.trim()}).\n\n${message.trim()}`
    );
    window.open(
      `https://wa.me/6282335673106?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
    setFeedback("Membuka WhatsApp dengan draf pesan yang telah Anda tulis.");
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
          <span className="section-eyebrow">Hubungi Saya</span>
          <h2>Mari Berdiskusi &amp; Berkolaborasi</h2>
          <p className="section-subtitle">
            Tertarik mendiskusikan peluang karier (Web Developer / IT Specialist /
            Android Developer) atau proyek website? Silakan hubungi saya langsung.
          </p>
        </header>

        <div className="contact-layout">
          <div className="contact-info-column">
            <div className="contact-card">
              <div className="contact-card-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">Email</span>
                <a href={`mailto:${profileData.email}`} className="contact-value">
                  {profileData.email}
                </a>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                >
                  <FontAwesomeIcon icon={copiedEmail ? faCheck : faCopy} />
                  {copiedEmail ? "Email Tersalin" : "Salin Email"}
                </button>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon whatsapp-icon">
                <FontAwesomeIcon icon={faWhatsapp} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">WhatsApp / Telepon</span>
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
                  Chat Langsung via WhatsApp
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <FontAwesomeIcon icon={faLocationDot} />
              </div>
              <div className="contact-card-body">
                <span className="contact-label">Domisili</span>
                <span className="contact-value">{profileData.location}</span>
                <span className="contact-note">
                  Tersedia untuk kerja Onsite, Hybrid, maupun Remote
                </span>
              </div>
            </div>
          </div>

          <form
            className="contact-form-card"
            onSubmit={handleSendWhatsApp}
            noValidate
          >
            <h3>Kirim Pesan Cepat</h3>
            <p className="form-intro">
              Isi formulir singkat ini untuk mengirim pesan langsung via WhatsApp.
            </p>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Nama / Perusahaan</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Contoh: Budi — HRD PT Maju Jaya"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                  aria-invalid={nameError}
                />
                {nameError && (
                  <span className="field-error">
                    Mohon masukkan nama atau perusahaan Anda.
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-info">Email / No. WhatsApp</label>
                <input
                  id="contact-info"
                  type="text"
                  placeholder="nama@perusahaan.com / 0812..."
                  value={contactInfo}
                  onChange={(e) => {
                    setContactInfo(e.target.value);
                    if (contactError) setContactError(false);
                  }}
                  aria-invalid={contactError}
                />
                {contactError && (
                  <span className="field-error">
                    Mohon masukkan email atau nomor yang dapat dihubungi.
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Pesan</label>
              <textarea
                id="contact-message"
                rows={6}
                placeholder="Sampaikan informasi lowongan, jadwal interview, atau detail kebutuhan proyek Anda..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (messageError) setMessageError(false);
                }}
                aria-invalid={messageError}
              />
              {messageError && (
                <span className="field-error">
                  Mohon tuliskan pesan Anda terlebih dahulu.
                </span>
              )}
            </div>

            {feedback && (
              <div className="form-feedback" role="status">
                {feedback}
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                <FontAwesomeIcon icon={faWhatsapp} />
                Kirim via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
