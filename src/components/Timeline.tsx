import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faGraduationCap,
  faLocationDot,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";
import { getPortfolioContent } from "../data/portfolioData";
import { uiTranslations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import "../assets/styles/Timeline.scss";

function Timeline() {
  const { language } = useLanguage();
  const ui = uiTranslations[language];
  const { experienceData, educationData } = getPortfolioContent(language);

  return (
    <section className="section-block timeline-section" id="history">
      <div className="section-shell">
        <header className="section-header">
          <span className="section-eyebrow">{ui.timeline.eyebrow}</span>
          <h2>{ui.timeline.heading}</h2>
          <p className="section-subtitle">{ui.timeline.subtitle}</p>
        </header>

        <div className="experience-timeline">
          {experienceData.map((exp) => (
            <article
              key={exp.id}
              className={`timeline-item ${exp.isCurrent ? "is-current" : ""}`}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span className="marker-dot" />
              </div>

              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div className="timeline-title-group">
                    <div className="timeline-badges">
                      <span className="employment-badge">
                        <FontAwesomeIcon icon={faBriefcase} />
                        {exp.employmentType}
                      </span>
                      {exp.isCurrent && (
                        <span className="current-badge">
                          {ui.timeline.currentBadge}
                        </span>
                      )}
                    </div>
                    <h3>{exp.role}</h3>
                    <div className="timeline-org-meta">
                      <span className="org-name">{exp.company}</span>
                      <span className="meta-sep" aria-hidden="true">
                        •
                      </span>
                      <span className="org-location">
                        <FontAwesomeIcon icon={faLocationDot} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="timeline-period">
                    <FontAwesomeIcon icon={faCalendarDays} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="timeline-summary">{exp.summary}</p>

                <ul className="timeline-highlights">
                  {exp.highlights.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                <div className="timeline-tech">
                  {exp.techStack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="education-block">
          <div className="education-heading">
            <FontAwesomeIcon icon={faGraduationCap} />
            <h3>{ui.timeline.educationHeading}</h3>
          </div>

          <div className="education-grid">
            {educationData.map((edu) => (
              <article className="education-card" key={edu.school}>
                <div className="education-info">
                  <h4>{edu.school}</h4>
                  <p className="education-major">{edu.major}</p>
                  <span className="education-location">
                    <FontAwesomeIcon icon={faLocationDot} />
                    {edu.location}
                  </span>
                </div>
                <div className="education-period">
                  <FontAwesomeIcon icon={faCalendarDays} />
                  <span>{edu.period}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
