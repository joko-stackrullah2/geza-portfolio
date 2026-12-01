import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faStore,
  faCalendarCheck,
  faLaptopCode,
  faCircleCheck,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { clientsData } from "../data/portfolioData";
import "../assets/styles/WhoHasWorkedWithMe.scss";

type FilterType = "all" | "company" | "brand";

function WhoHasWorkedWithMe() {
  const [selectedFilter, setSelectedFilter] = useState<FilterType>("all");

  const filteredClients = clientsData.filter((client) => {
    if (selectedFilter === "all") return true;
    return client.clientType === selectedFilter;
  });

  const companyCount = clientsData.filter((c) => c.clientType === "company").length;
  const brandCount = clientsData.filter((c) => c.clientType === "brand").length;

  return (
    <section className="section-block who-worked-section" id="clients">
      <div className="section-shell">
        <header className="section-header">
          <span className="section-eyebrow">Kolaborasi &amp; Delivery</span>
          <h2>Klien &amp; Mitra Kerja Sama</h2>
          <p className="section-subtitle">
            Instansi, perusahaan, dan brand e-commerce yang telah mempercayakan
            pengembangan serta pemeliharaan sistem digital mereka kepada saya.
          </p>
        </header>

        <div className="filter-tabs" role="tablist" aria-label="Filter klien">
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === "all"}
            className={`filter-pill ${selectedFilter === "all" ? "active" : ""}`}
            onClick={() => setSelectedFilter("all")}
          >
            Semua Klien
            <span className="pill-count">{clientsData.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === "company"}
            className={`filter-pill ${selectedFilter === "company" ? "active" : ""}`}
            onClick={() => setSelectedFilter("company")}
          >
            <FontAwesomeIcon icon={faBuilding} />
            Perusahaan / Instansi
            <span className="pill-count">{companyCount}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === "brand"}
            className={`filter-pill ${selectedFilter === "brand" ? "active" : ""}`}
            onClick={() => setSelectedFilter("brand")}
          >
            <FontAwesomeIcon icon={faStore} />
            Brand &amp; E-Commerce
            <span className="pill-count">{brandCount}</span>
          </button>
        </div>

        <div className="clients-list">
          {filteredClients.map((client) => (
            <article className="client-card" key={client.id}>
              <div className="client-header">
                <div className="client-profile">
                  <div className="client-logo-wrapper" aria-hidden="true">
                    <span className="client-logo-fallback">
                      {client.logoInitials}
                    </span>
                  </div>
                  <div className="client-info">
                    <h3 className="client-name">{client.name}</h3>
                    <div className="client-meta">
                      <span
                        className={`client-type-tag ${
                          client.clientType === "company"
                            ? "type-company"
                            : "type-brand"
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={
                            client.clientType === "company" ? faBuilding : faStore
                          }
                        />
                        {client.clientType === "company"
                          ? "Perusahaan / Instansi"
                          : "Brand & E-Commerce"}
                      </span>
                      <span className="client-industry">
                        {client.roleOrIndustry}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="client-period-badge">
                  <FontAwesomeIcon icon={faCalendarCheck} />
                  <span>{client.collaborationPeriod}</span>
                </div>
              </div>

              <p className="client-overview">{client.description}</p>

              <div className="delivered-apps-section">
                <div className="delivered-label">
                  <FontAwesomeIcon icon={faLaptopCode} />
                  <span>Sistem &amp; Aplikasi yang Di-deliver</span>
                  <span className="apps-count">
                    {client.deliveredApps.length} Item
                  </span>
                </div>

                <div className="apps-grid">
                  {client.deliveredApps.map((app) => (
                    <div className="app-item" key={app.name}>
                      <div className="app-body">
                        <div className="app-header">
                          <div className="app-title-area">
                            <h4 className="app-name">{app.name}</h4>
                            <span className="app-category">{app.type}</span>
                          </div>
                          {app.status && (
                            <span
                              className={`app-status status-${app.status.toLowerCase()}`}
                            >
                              <FontAwesomeIcon icon={faCircleCheck} />
                              {app.status}
                            </span>
                          )}
                        </div>
                        <p className="app-desc">{app.description}</p>
                      </div>

                      <div className="app-footer">
                        <div className="app-tech-stack">
                          {app.techStack.map((tech) => (
                            <span key={tech} className="tech-pill">
                              {tech}
                            </span>
                          ))}
                        </div>
                        {app.link && (
                          <a
                            href={app.link}
                            target="_blank"
                            rel="noreferrer"
                            className="app-live-link"
                          >
                            {app.linkLabel || "Kunjungi"}
                            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhoHasWorkedWithMe;
