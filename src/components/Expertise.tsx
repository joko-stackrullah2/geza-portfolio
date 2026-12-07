import React from "react";
import { getPortfolioContent } from "../data/portfolioData";
import { uiTranslations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import SkillIcon from "./SkillIcon";
import "../assets/styles/Expertise.scss";

function Expertise() {
  const { language } = useLanguage();
  const ui = uiTranslations[language];
  const { expertiseData } = getPortfolioContent(language);

  return (
    <section className="section-block expertise-section" id="expertise">
      <div className="section-shell">
        <header className="section-header">
          <span className="section-eyebrow">{ui.expertise.eyebrow}</span>
          <h2>{ui.expertise.heading}</h2>
        </header>

        <div className="skills-groups">
          {expertiseData.map((group) => (
            <div className="skill-group" key={group.id}>
              <h3 className="skill-group-label">{group.label}</h3>
              <ul
                className="skill-pills-row"
                aria-label={`${ui.expertise.groupAriaPrefix} ${group.label}`}
              >
                {group.skills.map((skill) => (
                  <li className="skill-pill-badge" key={skill.name}>
                    <span className="skill-pill-icon">
                      <SkillIcon name={skill.icon} />
                    </span>
                    <span className="skill-pill-name">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;
