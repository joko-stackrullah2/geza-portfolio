import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";
import {
  TTC_PLAY_STORE_URL,
  CV_FILE_NAME,
  CV_FILE_PATH,
} from "./data/portfolioData";

beforeAll(() => {
  window.scrollTo = jest.fn();
});

beforeEach(() => {
  window.localStorage.clear();
});

describe("Geza Fiqrullah Portfolio", () => {
  test("renders in formal English by default with all core CV sections", () => {
    render(<App />);

    expect(document.documentElement.lang).toBe("en");

    const heroSection = document.getElementById("about") as HTMLElement;
    expect(
      within(heroSection).getByRole("heading", {
        level: 1,
        name: /Geza Fiqrullah/i,
      })
    ).toBeInTheDocument();
    expect(
      within(heroSection).getByText(
        /Geza Fiqrullah Alamsyah Vitsu Budi Wardana/i
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /Core Expertise/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Work Experience & Education/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Clients & Partners/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Project Portfolio/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Let's Discuss & Collaborate/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/SMKN 8 Kota Malang/i)).toBeInTheDocument();

    const contactSection = document.getElementById("contact") as HTMLElement;
    expect(
      within(contactSection).getByRole("button", { name: /Send via WhatsApp/i })
    ).toBeInTheDocument();

    const footer = document.querySelector("footer") as HTMLElement;
    expect(within(footer).queryByText(/kitecoffee\.id/i)).not.toBeInTheDocument();
    expect(within(footer).queryByText(/tokomayakay\.com/i)).not.toBeInTheDocument();
  });

  test("switches seamlessly between English (default) and formal Indonesian across all sections", () => {
    render(<App />);

    const nav = document.getElementById("navigation") as HTMLElement;
    const enBtn = within(nav).getByRole("button", { name: /^EN$/i });
    const idBtn = within(nav).getByRole("button", { name: /^ID$/i });

    expect(enBtn).toHaveAttribute("aria-pressed", "true");
    expect(idBtn).toHaveAttribute("aria-pressed", "false");

    // Switch to Indonesian
    fireEvent.click(idBtn);

    expect(document.documentElement.lang).toBe("id");
    expect(idBtn).toHaveAttribute("aria-pressed", "true");
    expect(enBtn).toHaveAttribute("aria-pressed", "false");

    expect(
      screen.getByRole("heading", { name: /Keahlian Utama/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Pengalaman Kerja & Pendidikan/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Klien & Mitra Kerja Sama/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Portofolio Proyek/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Mari Berdiskusi & Berkolaborasi/i })
    ).toBeInTheDocument();

    const projectsSection = document.getElementById("projects") as HTMLElement;
    expect(
      within(projectsSection).getByRole("button", { name: /Tampilkan Semuanya/i })
    ).toBeInTheDocument();

    const contactSection = document.getElementById("contact") as HTMLElement;
    expect(
      within(contactSection).getByRole("link", { name: /Unduh CV/i })
    ).toBeInTheDocument();
    expect(
      within(contactSection).getByRole("link", { name: /Lihat PDF/i })
    ).toBeInTheDocument();

    // Switch back to English
    fireEvent.click(enBtn);
    expect(document.documentElement.lang).toBe("en");
    expect(
      screen.getByRole("heading", { name: /Project Portfolio/i })
    ).toBeInTheDocument();
  });

  test("shows only 3 flagship projects initially, expands all via Show All Projects dropdown, and supports lightbox & tab filters", () => {
    render(<App />);

    const projectsSection = document.getElementById("projects") as HTMLElement;
    const initialHeadings = within(projectsSection).getAllByRole("heading", {
      level: 3,
    });
    expect(initialHeadings).toHaveLength(3);
    expect(initialHeadings[0]).toHaveTextContent(
      /Kite Coffee & Roastery E-Commerce Website/i
    );
    expect(initialHeadings[1]).toHaveTextContent(
      /Toko Mayakay E-Commerce Website/i
    );
    expect(initialHeadings[2]).toHaveTextContent(/Tugu Tirta Connect \(TTC\)/i);

    expect(
      within(projectsSection).queryByText(/Integrated HRD ERP Application/i)
    ).not.toBeInTheDocument();

    const previewImages = within(projectsSection).getAllByRole("img");
    expect(previewImages).toHaveLength(3);

    const showAllBtn = within(projectsSection).getByRole("button", {
      name: /Show All Projects/i,
    });
    expect(showAllBtn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(showAllBtn);
    expect(showAllBtn).toHaveAttribute("aria-expanded", "true");
    expect(
      within(projectsSection).getByText(/Integrated HRD ERP Application/i)
    ).toBeInTheDocument();
    expect(
      within(projectsSection).getByText(
        /Vividi Application \(Travel & Hotel Booking\)/i
      )
    ).toBeInTheDocument();

    fireEvent.click(
      within(projectsSection).getByRole("button", {
        name: /Show Fewer Projects/i,
      })
    );
    expect(
      within(projectsSection).getAllByRole("heading", { level: 3 })
    ).toHaveLength(3);

    fireEvent.click(
      within(projectsSection).getByRole("button", {
        name: /Enlarge preview of Tugu Tirta Connect \(TTC\)/i,
      })
    );
    expect(
      screen.getByRole("dialog", { name: /Preview of Tugu Tirta Connect \(TTC\)/i })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Close preview/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const playStoreLink = within(projectsSection).getByRole("link", {
      name: /View on Google Play Store/i,
    });
    expect(playStoreLink).toHaveAttribute("href", TTC_PLAY_STORE_URL);

    const webCmsTab = within(projectsSection).getByRole("tab", {
      name: /Web & E-Commerce/i,
    });
    fireEvent.click(webCmsTab);
    expect(
      within(projectsSection).getByText(/Kite Coffee & Roastery E-Commerce Website/i)
    ).toBeInTheDocument();
    expect(
      within(projectsSection).queryByText(
        /Vividi Application \(Travel & Hotel Booking\)/i
      )
    ).not.toBeInTheDocument();
  });

  test("toggles between dark mode and light mode", () => {
    const { container } = render(<App />);

    const mainContainer = container.querySelector(".main-container");
    expect(mainContainer).toHaveClass("dark-mode");

    const toggleButton = screen.getByRole("button", {
      name: /Switch to light mode/i,
    });
    fireEvent.click(toggleButton);

    expect(mainContainer).toHaveClass("light-mode");
  });

  test("provides Download CV links across navigation, hero, contact, and footer plus PDF preview", () => {
    render(<App />);

    const nav = document.getElementById("navigation") as HTMLElement;
    const navCvLink = within(nav).getByRole("link", {
      name: /Download Curriculum Vitae/i,
    });
    expect(navCvLink).toHaveAttribute("href", CV_FILE_PATH);
    expect(navCvLink).toHaveAttribute("download", CV_FILE_NAME);

    const heroSection = document.getElementById("about") as HTMLElement;
    const heroCvLink = within(heroSection).getByRole("link", {
      name: /Download CV/i,
    });
    expect(heroCvLink).toHaveAttribute("href", CV_FILE_PATH);
    expect(heroCvLink).toHaveAttribute("download", CV_FILE_NAME);

    const contactSection = document.getElementById("contact") as HTMLElement;
    const contactCvDownload = within(contactSection).getByRole("link", {
      name: /Download CV/i,
    });
    expect(contactCvDownload).toHaveAttribute("href", CV_FILE_PATH);
    expect(contactCvDownload).toHaveAttribute("download", CV_FILE_NAME);

    const contactCvPreview = within(contactSection).getByRole("link", {
      name: /View PDF/i,
    });
    expect(contactCvPreview).toHaveAttribute("href", CV_FILE_PATH);
    expect(contactCvPreview).toHaveAttribute("target", "_blank");

    const footer = document.querySelector("footer") as HTMLElement;
    const footerCvLink = within(footer).getByRole("link", {
      name: /Download Curriculum Vitae/i,
    });
    expect(footerCvLink).toHaveAttribute("href", CV_FILE_PATH);
    expect(footerCvLink).toHaveAttribute("download", CV_FILE_NAME);
  });

  test("renders concise Clients & Partners cards with Internal & External ToSS PDAM breakdown", () => {
    render(<App />);

    const clientsSection = document.getElementById("clients") as HTMLElement;
    expect(
      within(clientsSection).getByText(
        /PERUMDA Air Minum Tugu Tirta & 10\+ PDAMs/i
      )
    ).toBeInTheDocument();
    expect(
      within(clientsSection).getByText(/Internal \(Primary Institution\)/i)
    ).toBeInTheDocument();
    expect(
      within(clientsSection).getByText(
        /^PERUMDA Air Minum Tugu Tirta Kota Malang$/i
      )
    ).toBeInTheDocument();
    expect(
      within(clientsSection).getByText(
        /External — ToSS Program \(Total System Solution\)/i
      )
    ).toBeInTheDocument();

    const expectedExternalPartners = [
      "PDAM Boyolali",
      "PT PP",
      "PDAM Lumajang",
      "PDAM Bangkalan",
      "PDAM Sampang",
      "PDAM Blitar",
      "PDAM Lematang Lahat",
      "PDAM OKI",
      "PDAM Palembang",
      "PDAM PALI",
      "PDAM Palopo",
    ];
    expectedExternalPartners.forEach((partner) => {
      expect(within(clientsSection).getByText(partner)).toBeInTheDocument();
    });

    const brandTab = within(clientsSection).getByRole("tab", {
      name: /Brand & E-Commerce/i,
    });
    fireEvent.click(brandTab);
    expect(
      within(clientsSection).getByText(/Kite Coffee & Roastery/i)
    ).toBeInTheDocument();
    expect(
      within(clientsSection).queryByText(/PT Vividi Transindo Utama/i)
    ).not.toBeInTheDocument();
  });

  test("renders grouped pill-style skills with tech icons in Core Expertise", () => {
    render(<App />);

    const expertiseSection = document.getElementById("expertise") as HTMLElement;
    expect(
      within(expertiseSection).getByRole("heading", { level: 3, name: /^WEB$/i })
    ).toBeInTheDocument();
    expect(
      within(expertiseSection).getByRole("heading", { level: 3, name: /^MOBILE$/i })
    ).toBeInTheDocument();
    expect(
      within(expertiseSection).getByRole("heading", { level: 3, name: /^DATABASE$/i })
    ).toBeInTheDocument();
    expect(
      within(expertiseSection).getByRole("heading", {
        level: 3,
        name: /^AI & TOOLS$/i,
      })
    ).toBeInTheDocument();

    expect(within(expertiseSection).getByText("PHP")).toBeInTheDocument();
    expect(within(expertiseSection).getByText("CodeIgniter 3")).toBeInTheDocument();
    expect(within(expertiseSection).getByText("React JS")).toBeInTheDocument();
    expect(within(expertiseSection).getByText("Claude Code")).toBeInTheDocument();
    expect(within(expertiseSection).getByText("Google Antigravity")).toBeInTheDocument();

    expect(within(expertiseSection).queryByText("Google Maps API")).not.toBeInTheDocument();
    expect(within(expertiseSection).queryByText("n8n")).not.toBeInTheDocument();
    expect(within(expertiseSection).queryByText("Telegram Bot")).not.toBeInTheDocument();
    expect(within(expertiseSection).queryByText("IT Support & Server")).not.toBeInTheDocument();
    expect(within(expertiseSection).queryByText("POS & Printer Thermal")).not.toBeInTheDocument();
  });
});
