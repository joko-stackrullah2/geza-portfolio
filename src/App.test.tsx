import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";
import { TTC_PLAY_STORE_URL } from "./data/portfolioData";

beforeAll(() => {
  window.scrollTo = jest.fn();
});

describe("Geza Fiqrullah Portfolio", () => {
  test("renders hero profile, concise single-paragraph summary, and key CV sections without Fokus Utama", () => {
    render(<App />);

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

    // Removed Portofolio Live bar from hero
    expect(within(heroSection).queryByText(/Portofolio Live:/i)).not.toBeInTheDocument();

    // No "Fokus Utama" emphasis anywhere
    expect(screen.queryByText(/Fokus Utama/i)).not.toBeInTheDocument();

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
    expect(screen.getByText(/SMKN 8 Kota Malang/i)).toBeInTheDocument();

    // Removed live website cards & "Kirim via Email" button from Contact
    const contactSection = document.getElementById("contact") as HTMLElement;
    expect(
      within(contactSection).queryByText(/Website Portofolio Live/i)
    ).not.toBeInTheDocument();
    expect(
      within(contactSection).queryByRole("button", { name: /Kirim via Email/i })
    ).not.toBeInTheDocument();
    expect(
      within(contactSection).getByRole("button", { name: /Kirim via WhatsApp/i })
    ).toBeInTheDocument();

    const footer = document.querySelector("footer") as HTMLElement;
    expect(within(footer).queryByText(/kitecoffee\.id/i)).not.toBeInTheDocument();
    expect(within(footer).queryByText(/tokomayakay\.com/i)).not.toBeInTheDocument();
  });

  test("places Tugu Tirta Connect (TTC) as 3rd project with Play Store link, image previews, and filters by tab", () => {
    render(<App />);

    const projectsSection = document.getElementById("projects") as HTMLElement;
    const projectHeadings = within(projectsSection).getAllByRole("heading", {
      level: 3,
    });
    expect(projectHeadings[2]).toHaveTextContent(/Tugu Tirta Connect \(TTC\)/i);

    // 3 flagship projects have application preview images
    const previewImages = within(projectsSection).getAllByRole("img");
    expect(previewImages).toHaveLength(3);
    expect(previewImages[0].getAttribute("alt")).toMatch(
      /Kite Coffee & Roastery/i
    );
    expect(previewImages[1].getAttribute("alt")).toMatch(/Toko Mayakay/i);
    expect(previewImages[2].getAttribute("alt")).toMatch(
      /Tugu Tirta Connect \(TTC\)/i
    );

    // Clicking preview opens lightbox modal
    fireEvent.click(
      within(projectsSection).getByRole("button", {
        name: /Perbesar tampilan Tugu Tirta Connect \(TTC\)/i,
      })
    );
    expect(
      screen.getByRole("dialog", { name: /Pratinjau Tugu Tirta Connect \(TTC\)/i })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Tutup pratinjau/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const playStoreLink = within(projectsSection).getByRole("link", {
      name: /Lihat di Google Play Store/i,
    });
    expect(playStoreLink).toHaveAttribute("href", TTC_PLAY_STORE_URL);

    const webCmsTab = within(projectsSection).getByRole("tab", {
      name: /Web & E-Commerce/i,
    });
    fireEvent.click(webCmsTab);

    expect(
      within(projectsSection).getByText(
        /Website E-Commerce Kite Coffee & Roastery/i
      )
    ).toBeInTheDocument();
    expect(
      within(projectsSection).getByText(/Website E-Commerce Toko Mayakay/i)
    ).toBeInTheDocument();
    expect(
      within(projectsSection).queryByText(
        /Aplikasi Vividi \(Travel & Hotel Booking\)/i
      )
    ).not.toBeInTheDocument();
  });

  test("toggles between dark mode and light mode", () => {
    const { container } = render(<App />);

    const mainContainer = container.querySelector(".main-container");
    expect(mainContainer).toHaveClass("dark-mode");

    const toggleButton = screen.getByRole("button", {
      name: /Aktifkan mode terang/i,
    });
    fireEvent.click(toggleButton);

    expect(mainContainer).toHaveClass("light-mode");
  });
});
