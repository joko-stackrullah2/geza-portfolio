import React, { useState, useEffect } from "react";
import {
  Main,
  Timeline,
  Expertise,
  Project,
  WhoHasWorkedWithMe,
  Contact,
  Navigation,
  Footer,
} from "./components";
import FadeIn from "./components/FadeIn";
import { LanguageProvider } from "./context/LanguageContext";
import "./index.scss";

function App() {
  const [mode, setMode] = useState<"dark" | "light">("dark");

  const handleModeChange = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <LanguageProvider>
      <div
        className={`main-container ${mode === "dark" ? "dark-mode" : "light-mode"}`}
      >
        <Navigation parentToChild={{ mode }} modeChange={handleModeChange} />
        <main>
          <FadeIn transitionDuration={450} delay={35}>
            <Main />
            <Expertise />
            <Timeline />
            <WhoHasWorkedWithMe />
            <Project />
            <Contact />
          </FadeIn>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
