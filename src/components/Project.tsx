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
} from "@fortawesome/free-solid-svg-icons";
import { faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import {
  projectsData,
  ProjectCategory,
  ProjectItem,
} from "../data/portfolioData";
import "../assets/styles/Project.scss";

type TabType = "all" | ProjectCategory;

const tabOptions: {
  id: TabType;
  label: string;
  icon: typeof faLayerGroup;
}[] = [
  { id: "all", label: "Semua Proyek", icon: faLayerGroup },
  { id: "web-cms", label: "Web & E-Commerce", icon: faGlobe },
  { id: "web-erp", label: "Web ERP & Backend", icon: faServer },
  { id: "mobile", label: "Mobile Android", icon: faMobileScreenButton },
];

const categoryIconMap: Record<ProjectCategory, typeof faGlobe> = {
  "web-cms": faGlobe,
  "web-erp": faServer,
  mobile: faMobileScreenButton,
};

function Project() {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!previewProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewProject]);

  const getCount = (tabId: TabType) => {
    if (tabId === "all") return projectsData.length;
    return projectsData.filter((item) => item.category === tabId).length;
  };

  const filteredProjects =
    activeTab === "all"
      ? projectsData
      : projectsData.filter((item) => item.category === activeTab);

  return (
    <section className="section-block projects-section" id="projects">
      <div className="section-shell">
        <header className="section-header">
          <span className="section-eyebrow">Hasil Karya &amp; Implementasi</span>
          <h2>Portofolio Proyek</h2>
          <p className="section-subtitle">
            Daftar lengkap proyek nyata dari CV: website e-commerce komersial,
            aplikasi publik di Google Play Store, modul Web ERP nasional (10+ PDAM),
            hingga ekosistem aplikasi mobile Android.
          </p>
        </header>

        <div
          className="filter-tabs"
          role="tablist"
          aria-label="Filter kategori proyek"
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

        <div className="projects-grid">
          {filteredProjects.length === 0 ? (
            <p className="no-projects-msg">
              Tidak ada proyek untuk kategori ini.
            </p>
          ) : (
            filteredProjects.map((project) => (
              <article
                className={`project-card ${
                  project.link ? "has-live-link" : ""
                } ${project.image ? "has-preview" : ""}`}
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
                    onClick={() => setPreviewProject(project)}
                    aria-label={`Perbesar tampilan ${project.title}`}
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
                      Lihat Tampilan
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
                      {project.status}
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
                      {project.linkLabel || "Kunjungi Website"}
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                    </a>
                  ) : (
                    <span className="project-internal-note">
                      <FontAwesomeIcon icon={faCircleCheck} />
                      {project.status === "Production"
                        ? "Sistem Produksi"
                        : "Proyek Klien"}
                    </span>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {previewProject && previewProject.image && (
        <div
          className="project-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${previewProject.title}`}
          onClick={() => setPreviewProject(null)}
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
                onClick={() => setPreviewProject(null)}
                aria-label="Tutup pratinjau"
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
                  {previewProject.linkLabel || "Kunjungi Website"}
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
