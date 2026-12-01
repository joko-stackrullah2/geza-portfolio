import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGlobe,
  faServer,
  faScrewdriverWrench,
  faMobileScreenButton,
} from "@fortawesome/free-solid-svg-icons";
import { expertiseData, ExpertiseCategory } from "../data/portfolioData";
import "../assets/styles/Expertise.scss";

const iconMap: Record<ExpertiseCategory["iconKey"], typeof faGlobe> = {
  web: faGlobe,
  backend: faServer,
  support: faScrewdriverWrench,
  mobile: faMobileScreenButton,
};

function Expertise() {
  return (
    <section className="section-block expertise-section" id="expertise">
      <div className="section-shell">
        <header className="section-header">
          <span className="section-eyebrow">Kompetensi Teknis</span>
          <h2>Keahlian Utama</h2>
          <p className="section-subtitle">
            Kombinasi keahlian pengembangan web komersial, arsitektur ERP berskala
            nasional, dukungan teknis IT, serta pengembangan aplikasi mobile Android.
          </p>
        </header>

        <div className="skills-grid">
          {expertiseData.map((item) => (
            <article className="skill-card" key={item.id}>
              <div className="skill-card-top">
                <div className="skill-icon-box" aria-hidden="true">
                  <FontAwesomeIcon icon={iconMap[item.iconKey]} />
                </div>
                <span className="skill-badge">{item.badge}</span>
              </div>

              <h3>{item.title}</h3>
              <p className="skill-description">{item.description}</p>

              <div className="skill-chips-wrap">
                {item.skills.map((skill) => (
                  <span key={skill} className="tech-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;
