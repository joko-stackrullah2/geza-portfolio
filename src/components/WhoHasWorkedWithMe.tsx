import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faStore,
  faCalendarCheck,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import { getPortfolioContent } from "../data/portfolioData";
import { uiTranslations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import "../assets/styles/WhoHasWorkedWithMe.scss";

type FilterType = "all" | "company" | "brand";

function WhoHasWorkedWithMe() {
  const { language } = useLanguage();
  const ui = uiTranslations[language];
  const { clientsData } = getPortfolioContent(language);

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
          <span className="section-eyebrow">{ui.clients.eyebrow}</span>
          <h2>{ui.clients.heading}</h2>
          <p className="section-subtitle">{ui.clients.subtitle}</p>
        </header>

        <div
          className="filter-tabs"
          role="tablist"
          aria-label={ui.clients.filterAria}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === "all"}
            className={`filter-pill ${selectedFilter === "all" ? "active" : ""}`}
            onClick={() => setSelectedFilter("all")}
          >
            {ui.clients.allTab}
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
            {ui.clients.companyTab}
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
            {ui.clients.brandTab}
            <span className="pill-count">{brandCount}</span>
          </button>
        </div>

        <div className="clients-grid">
          {filteredClients.map((client) => {
            const hasPartnerGroups = Boolean(
              client.partnerGroups && client.partnerGroups.length > 0
            );

            return (
              <article
                className={`client-card${
                  client.isFeatured || hasPartnerGroups ? " is-featured" : ""
                }`}
                key={client.id}
              >
                {hasPartnerGroups ? (
                  <>
                    <div className="client-featured-header">
                      <div className="client-profile">
                        <div className="client-logo-wrapper" aria-hidden="true">
                          <span className="client-logo-fallback">
                            {client.logoInitials}
                          </span>
                        </div>
                        <div className="client-info">
                          <h3 className="client-name">{client.name}</h3>
                          <p className="client-industry">
                            {client.roleOrIndustry}
                          </p>
                        </div>
                      </div>

                      <div className="client-header-badges">
                        <span
                          className={`client-type-tag ${
                            client.clientType === "company"
                              ? "type-company"
                              : "type-brand"
                          }`}
                        >
                          <FontAwesomeIcon
                            icon={
                              client.clientType === "company"
                                ? faBuilding
                                : faStore
                            }
                          />
                          {client.clientType === "company"
                            ? ui.clients.companyBadge
                            : ui.clients.brandBadge}
                        </span>

                        <div className="client-period-badge">
                          <FontAwesomeIcon icon={faCalendarCheck} />
                          <span>{client.collaborationPeriod}</span>
                        </div>
                      </div>
                    </div>

                    <div className="partner-groups-grid">
                      {client.partnerGroups?.map((group) => (
                        <div
                          key={group.id}
                          className={`partner-group-box tone-${group.tone}`}
                        >
                          <div className="partner-group-header">
                            <div className="partner-group-title-wrap">
                              <span
                                className="partner-group-icon"
                                aria-hidden="true"
                              >
                                <FontAwesomeIcon
                                  icon={
                                    group.tone === "internal"
                                      ? faBuilding
                                      : faHandshake
                                  }
                                />
                              </span>
                              <h4 className="partner-group-title">
                                {group.label}
                              </h4>
                            </div>
                            <span className="partner-group-badge">
                              {group.badge}
                            </span>
                          </div>

                          <p className="partner-group-desc">
                            {group.description}
                          </p>

                          <ul
                            className="partner-chips-list"
                            aria-label={`${ui.clients.partnerListAriaPrefix} ${group.label}`}
                          >
                            {group.partners.map((partner) => (
                              <li key={partner} className="partner-chip">
                                <span
                                  className="partner-chip-dot"
                                  aria-hidden="true"
                                />
                                <span>{partner}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="client-profile">
                      <div className="client-logo-wrapper" aria-hidden="true">
                        <span className="client-logo-fallback">
                          {client.logoInitials}
                        </span>
                      </div>
                      <div className="client-info">
                        <h3 className="client-name">{client.name}</h3>
                        <p className="client-industry">
                          {client.roleOrIndustry}
                        </p>
                      </div>
                    </div>

                    <div className="client-card-footer">
                      <span
                        className={`client-type-tag ${
                          client.clientType === "company"
                            ? "type-company"
                            : "type-brand"
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={
                            client.clientType === "company"
                              ? faBuilding
                              : faStore
                          }
                        />
                        {client.clientType === "company"
                          ? ui.clients.companyBadge
                          : ui.clients.brandBadge}
                      </span>

                      <div className="client-period-badge">
                        <FontAwesomeIcon icon={faCalendarCheck} />
                        <span>{client.collaborationPeriod}</span>
                      </div>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhoHasWorkedWithMe;
