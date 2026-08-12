import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("apurbo_theme");
    return saved || "dark";
  });

  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem("apurbo_lang");
    return saved || "en";
  });

  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem("apurbo_sound");
    return saved !== null ? saved === "true" : true;
  });

  const [particlesEnabled, setParticlesEnabled] = useState(() => {
    const saved = localStorage.getItem("apurbo_particles");
    return saved !== null ? saved === "true" : true;
  });

  const [customCursorEnabled, setCustomCursorEnabled] = useState(() => {
    const saved = localStorage.getItem("apurbo_cursor");
    return saved !== null ? saved === "true" : true;
  });

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("apurbo_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("apurbo_lang", lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("apurbo_sound", String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem("apurbo_particles", String(particlesEnabled));
  }, [particlesEnabled]);

  useEffect(() => {
    localStorage.setItem("apurbo_cursor", String(customCursorEnabled));
  }, [customCursorEnabled]);

  // Command palette keyboard shortcut listener (Cmd+K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  const setLang = (l) => setLangState(l);
  const toggleLang = () =>
    setLangState((prev) => (prev === "en" ? "bn" : "en"));
  const toggleSound = () => setSoundEnabled((prev) => !prev);
  const toggleParticles = () => setParticlesEnabled((prev) => !prev);
  const toggleCustomCursor = () => setCustomCursorEnabled((prev) => !prev);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
        toggleLang,
        soundEnabled,
        toggleSound,
        particlesEnabled,
        toggleParticles,
        customCursorEnabled,
        toggleCustomCursor,
        commandPaletteOpen,
        setCommandPaletteOpen,
        activeModal,
        setActiveModal,
        selectedProject,
        setSelectedProject,
        hireModalOpen,
        setHireModalOpen,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
