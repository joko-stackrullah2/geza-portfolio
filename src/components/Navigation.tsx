import React, { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import Divider from "@mui/material/Divider";
import DownloadIcon from "@mui/icons-material/Download";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import LightModeIcon from "@mui/icons-material/LightMode";
import CloseIcon from "@mui/icons-material/Close";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import { getPortfolioContent } from "../data/portfolioData";
import { uiTranslations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";

interface NavigationProps {
  parentToChild: { mode: string };
  modeChange: () => void;
}

const drawerWidth = 270;
const navSectionIds = [
  "about",
  "expertise",
  "history",
  "clients",
  "projects",
  "contact",
] as const;

function Navigation({ parentToChild, modeChange }: NavigationProps) {
  const { mode } = parentToChild;
  const { language, setLanguage } = useLanguage();
  const ui = uiTranslations[language];
  const { profileData } = getPortfolioContent(language);

  const navItems: [string, (typeof navSectionIds)[number]][] = [
    [ui.nav.items.about, "about"],
    [ui.nav.items.expertise, "expertise"],
    [ui.nav.items.history, "history"],
    [ui.nav.items.clients, "clients"],
    [ui.nav.items.projects, "projects"],
    [ui.nav.items.contact, "contact"],
  ];

  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("about");

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      for (let i = navSectionIds.length - 1; i >= 0; i--) {
        const sectionId = navSectionIds[i];
        const el = document.getElementById(sectionId);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(section);
    }
    setMobileOpen(false);
  };

  const scrollToTop = () => {
    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setActiveSection("about");
    setMobileOpen(false);
  };

  const isLight = mode === "light";

  const drawer = (
    <Box
      className={`mobile-drawer-content ${isLight ? "drawer-light" : "drawer-dark"}`}
      sx={{ height: "100%", display: "flex", flexDirection: "column" }}
    >
      <div className="mobile-drawer-header">
        <span className="brand-wordmark">
          Geza<span className="brand-dot">.</span>
        </span>
        <IconButton
          aria-label={ui.nav.closeMenuAria}
          onClick={handleDrawerToggle}
          size="small"
          sx={{ color: isLight ? "#0f172a" : "#f3f6fa" }}
        >
          <CloseIcon />
        </IconButton>
      </div>
      <Divider sx={{ borderColor: isLight ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.08)" }} />
      <List sx={{ px: 1.5, py: 2, flexGrow: 1 }}>
        {navItems.map(([label, id]) => (
          <ListItem key={id} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => scrollToSection(id)}
              className={`mobile-nav-item ${activeSection === id ? "active" : ""}`}
              sx={{ borderRadius: "10px" }}
            >
              <ListItemText primary={label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <div className="mobile-drawer-footer">
        <a
          href={profileData.cv.filePath}
          download={profileData.cv.fileName}
          onClick={() => setMobileOpen(false)}
          className="btn-secondary mobile-cv-cta"
        >
          <DownloadIcon fontSize="small" />
          {ui.nav.downloadCvPdf}
        </a>
        <a
          href={profileData.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-primary mobile-cta"
        >
          {ui.nav.whatsappCta}
        </a>
      </div>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        component="nav"
        id="navigation"
        elevation={0}
        className={`site-navbar${scrolled ? " scrolled" : ""}`}
      >
        <Toolbar className="navigation-bar">
          <div className="nav-inner">
            <div className="nav-left">
              <IconButton
                color="inherit"
                aria-label={ui.nav.openMenuAria}
                edge="start"
                onClick={handleDrawerToggle}
                className="mobile-menu-btn"
                sx={{ mr: 1, display: { md: "none" } }}
              >
                <MenuIcon />
              </IconButton>

              <button
                type="button"
                className="brand-btn"
                onClick={scrollToTop}
                aria-label={ui.nav.backToTopAria}
              >
                <span className="brand-wordmark">
                  Geza Fiqrullah<span className="brand-dot">.</span>
                </span>
              </button>
            </div>

            <div className="nav-links" role="navigation" aria-label={ui.nav.mainNavAria}>
              {navItems.map(([label, id]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  className={`nav-link-btn ${activeSection === id ? "active" : ""}`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="nav-actions">
              <div
                className="lang-switcher"
                role="group"
                aria-label={ui.nav.languageSwitchAria}
              >
                <button
                  type="button"
                  className={`lang-option ${language === "en" ? "active" : ""}`}
                  onClick={() => setLanguage("en")}
                  aria-pressed={language === "en"}
                  title="English"
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`lang-option ${language === "id" ? "active" : ""}`}
                  onClick={() => setLanguage("id")}
                  aria-pressed={language === "id"}
                  title="Bahasa Indonesia"
                >
                  ID
                </button>
              </div>
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={modeChange}
                aria-label={mode === "dark" ? ui.nav.lightModeAria : ui.nav.darkModeAria}
                title={mode === "dark" ? ui.nav.lightModeTitle : ui.nav.darkModeTitle}
              >
                {mode === "dark" ? (
                  <LightModeIcon fontSize="small" />
                ) : (
                  <DarkModeIcon fontSize="small" />
                )}
              </button>
              <a
                href={profileData.cv.filePath}
                download={profileData.cv.fileName}
                className="nav-cv-btn"
                aria-label={ui.nav.downloadCvAria}
              >
                <DownloadIcon fontSize="small" />
                <span>{ui.nav.downloadCv}</span>
              </a>
              <button
                type="button"
                className="nav-cta-btn"
                onClick={() => scrollToSection("contact")}
              >
                {ui.nav.contactCta}
              </button>
            </div>
          </div>
        </Toolbar>
      </AppBar>

      <nav aria-label={ui.nav.mobileNavAria}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              backgroundColor: isLight ? "#ffffff" : "#0f151e",
              color: isLight ? "#0f172a" : "#f3f6fa",
              borderRight: isLight
                ? "1px solid rgba(15, 23, 42, 0.08)"
                : "1px solid rgba(255, 255, 255, 0.08)",
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}

export default Navigation;
