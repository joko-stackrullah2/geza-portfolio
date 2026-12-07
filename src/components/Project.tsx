import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faGlobe,
  faServer,
  faMobileScreenButton,
  faLayerGroup,
  faCircleCheck,
  faExpand,
  faXmark,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { getPortfolioContent, ProjectCategory } from "../data/portfolioData";
import { uiTranslations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import "../assets/styles/Project.scss";

type TabType = "all" | ProjectCategory;

const categoryIconMap: Record<ProjectCategory, typeof faGlobe> = {
  "web-cms": faGlobe,
  "web-erp": faServer,
  mobile: faMobileScreenButton,
};

const FEATURED_PROJECT_IDS = new Set([
  "kitecoffee",
  "tokomayakay",
  "tugu-tirta-connect",
]);

function Project() {
  const { language } = useLanguage();
  const ui = uiTranslations[language];
  const { projectsData } = getPortfolioContent(language);

  const tabOptions: {
    id: TabType;
    label: string;
    icon: typeof faLayerGroup;
  }[] = [
    { id: "all", label: ui.projects.tabs.all, icon: faLayerGroup },
    { id: "web-cms", label: ui.projects.tabs["web-cms"], icon: faGlobe },
    { id: "web-erp", label: ui.projects.tabs["web-erp"], icon: faServer },
    { id: "mobile", label: ui.projects.tabs.mobile, icon: faMobileScreenButton },
  ];

  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [showAllProjects, setShowAllProjects] = useState<boolean>(false);
  const [previewProjectId, setPreviewProjectId] = useState<string | null>(null);

  const previewProject = previewProjectId
    ? projectsData.find((p) => p.id === previewProjectId) || null
    : null;

  useEffect(() => {
    if (!previewProjectId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewProjectId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewProjectId]);

  const getCount = (tabId: TabType) => {
    if (tabId === "all") return projectsData.length;
    return projectsData.filter((item) => item.category === tabId).length;
  };

  const filteredProjects =
    activeTab === "all"
      ? projectsData
      : projectsData.filter((item) => item.category === activeTab);

  const featuredProjects = projectsData.filter((item) =>
    FEATURED_PROJECT_IDS.has(item.id)
  );
  const canToggleAll =
    activeTab === "all" && filteredProjects.length > featuredProjects.length;
  const displayedProjects =
    canToggleAll && !showAllProjects ? featuredProjects : filteredProjects;
  const hiddenCount = filteredProjects.length - featuredProjects.length;

  return (
    <section className="section-block projects-section" id="projects">
      <div className="section-shell">
        <header className="section-header">
          <span className="section-eyebrow">{ui.projects.eyebrow}</span>
          <h2>{ui.projects.heading}</h2>
          <p className="section-subtitle">{ui.projects.subtitle}</p>
        </header>

        <div
          className="filter-tabs"
          role="tablist"
          aria-label={ui.projects.filterAria}
        >
          {tabOptions.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`filter-pill ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <FontAwesomeIcon icon={tab.icon} />
              {tab.label}
              <span className="pill-count">{getCount(tab.id)}</span>
            </button>
          ))}
        </div>

        <div className="projects-grid" id="projects-grid">
          {displayedProjects.length === 0 ? (
            <p className="no-projects-msg">{ui.projects.emptyMessage}</p>
          ) : (
            displayedProjects.map((project) => (
              <article
                className={`project-card ${
                  project.link ? "has-live-link" : ""
                } ${project.image ? "has-preview" : ""} ${
                  !FEATURED_PROJECT_IDS.has(project.id) ? "is-extra-project" : ""
                }`}
                key={project.id}
              >
                {project.image && (
                  <button
                    type="button"
                    className="project-preview-btn"
                    style={
                      project.imageBg
                        ? { background: project.imageBg }
                        : undefined
                    }
                    onClick={() => setPreviewProjectId(project.id)}
                    aria-label={`${ui.projects.enlargePreviewPrefix} ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      loading="lazy"
                      className={`project-preview-img fit-${
                        project.imageFit || "cover"
                      }`}
                    />
                    <span className="preview-zoom-hint">
                      <FontAwesomeIcon icon={faExpand} />
                      {ui.projects.viewPreviewHint}
                    </span>
                  </button>
                )}

                <div className="project-card-top">
                  <span className={`project-scope-tag cat-${project.category}`}>
                    <FontAwesomeIcon icon={categoryIconMap[project.category]} />
                    {project.scope}
                  </span>

                  {project.highlight ? (
                    <span className="project-highlight-pill">
                      {project.highlight}
                    </span>
                  ) : (
                    <span className="project-status-pill">
                      <FontAwesomeIcon icon={faCircleCheck} />
                      {project.statusLabel}
                    </span>
                  )}
                </div>

                <div className="project-card-body">
                  <h3>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className="project-client">{project.client}</p>
                  <p className="project-desc">{project.description}</p>
                </div>

                <div className="project-card-footer">
                  <div className="project-tech-list">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`project-link-btn ${
                        project.linkType === "playstore" ? "is-playstore" : ""
                      }`}
                    >
                      {project.linkType === "playstore" && (
                        <FontAwesomeIcon icon={faGooglePlay} />
                      )}
                      {project.linkLabel || ui.projects.defaultVisitWebsite}
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                    </a>
                  ) : (
                    <span className="project-internal-note">
                      <FontAwesomeIcon icon={faCircleCheck} />
                      {project.status === "Production"
                        ? ui.projects.productionNote
                        : ui.projects.clientProjectNote}
                    </span>
                  )}
                </div>
              </article>
            ))
          )}
        </div>

        {canToggleAll && (
          <div className="projects-toggle-wrap">
            <button
              type="button"
              className={`projects-toggle-btn ${
                showAllProjects ? "is-expanded" : ""
              }`}
              onClick={() => setShowAllProjects((prev) => !prev)}
              aria-expanded={showAllProjects}
              aria-controls="projects-grid"
            >
              <span>
                {showAllProjects ? ui.projects.showLess : ui.projects.showAll}
              </span>
              {!showAllProjects && (
                <span className="toggle-count-badge">
                  +{hiddenCount} {ui.projects.moreProjectsSuffix}
                </span>
              )}
              <FontAwesomeIcon
                icon={faChevronDown}
                className="toggle-chevron"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>

      {previewProject && previewProject.image && (
        <div
          className="project-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${ui.projects.lightboxAriaPrefix} ${previewProject.title}`}
          onClick={() => setPreviewProjectId(null)}
        >
          <div
            className="project-lightbox-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-header">
              <div className="lightbox-title-group">
                <h3>{previewProject.title}</h3>
                <span>{previewProject.client}</span>
              </div>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={() => setPreviewProjectId(null)}
                aria-label={ui.projects.closeLightboxAria}
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            <div
              className="lightbox-image-stage"
              style={
                previewProject.imageBg
                  ? { background: previewProject.imageBg }
                  : undefined
              }
            >
              <img
                src={previewProject.image}
                alt={previewProject.imageAlt || previewProject.title}
              />
            </div>

            {previewProject.link && (
              <div className="lightbox-footer">
                <a
                  href={previewProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  {previewProject.linkType === "playstore" && (
                    <FontAwesomeIcon icon={faGooglePlay} />
                  )}
                  {previewProject.linkLabel || ui.projects.defaultVisitWebsite}
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Project;
