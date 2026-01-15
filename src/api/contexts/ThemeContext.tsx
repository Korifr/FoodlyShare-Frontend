import React, { createContext, useContext, useState, useEffect } from "react";

type ThemeMode = "light" | "dark" | "system";
type Theme = "light" | "dark";

interface ThemeContextProps {
  mode: ThemeMode;           // mode choisi par l'utilisateur
  theme: Theme;              // thème effectif appliqué
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;   // bascule entre light et dark (ignore system)
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem("themeMode") as ThemeMode | null;
    return stored || "system";
  });

  const getSystemTheme = (): Theme => {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const [theme, setTheme] = useState<Theme>(() => {
    if (mode === "system") {
      return getSystemTheme();
    }
    return mode;
  });

  // Met à jour le thème effectif quand le mode ou la préférence système change
  useEffect(() => {
    if (mode === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

      const handleChange = () => setTheme(mediaQuery.matches ? "dark" : "light");

      mediaQuery.addEventListener("change", handleChange);

      // Initialisation
      setTheme(mediaQuery.matches ? "dark" : "light");

      return () => mediaQuery.removeEventListener("change", handleChange);
    } else {
      setTheme(mode);
    }
  }, [mode]);

  // Sauvegarde le mode choisi dans localStorage et applique l'attribut data-theme
  useEffect(() => {
    localStorage.setItem("themeMode", mode);
    document.documentElement.setAttribute("data-theme", theme);
  }, [mode, theme]);

  // Bascule entre light et dark (ignore system)
  const toggleTheme = () => {
    if (mode === "system") {
      // Si on est en system, on force le mode dark
      setMode("dark");
    } else if (mode === "light") {
      setMode("dark");
    } else {
      setMode("light");
    }
  };

  return (
    <ThemeContext.Provider value={{ mode, theme, setMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
