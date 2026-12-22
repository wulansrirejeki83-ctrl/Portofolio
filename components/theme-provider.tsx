"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_THEME_SETTINGS,
  sanitizeThemeSettings,
  type ThemeSettings,
} from "@/lib/theme";

interface ThemeContextType {
  settings: ThemeSettings;
  applyPreviewSettings: (next: ThemeSettings) => void;
  syncServerDefaults: (next: ThemeSettings) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function applyThemeToDom(settings: ThemeSettings) {
  if (typeof document === "undefined") return;
  const doc = document.documentElement;
  doc.setAttribute("data-theme", settings.surface || settings.preset);
  doc.setAttribute("data-font", settings.font);
  doc.setAttribute("data-card", settings.cardStyle);
  doc.setAttribute("data-header", settings.headerStyle);
  doc.setAttribute("data-corners", settings.corners);
  doc.setAttribute("data-size", settings.fontSize);
  doc.setAttribute("data-grain", settings.paperGrain ? "true" : "false");

  if (settings.accent) {
    doc.style.setProperty("--theme-accent-custom", settings.accent);
  } else {
    doc.style.removeProperty("--theme-accent-custom");
  }
}

export function ThemeProvider({
  children,
  initialTheme = DEFAULT_THEME_SETTINGS,
}: {
  children: React.ReactNode;
  initialTheme?: ThemeSettings;
}) {
  const [settings, setSettings] = useState<ThemeSettings>(() =>
    sanitizeThemeSettings(initialTheme),
  );

  // Selalu ikuti tema global yang disimpan admin di server
  useEffect(() => {
    const cleanServer = sanitizeThemeSettings(initialTheme);
    setSettings(cleanServer);
    applyThemeToDom(cleanServer);
  }, [initialTheme]);

  const applyPreviewSettings = (next: ThemeSettings) => {
    const clean = sanitizeThemeSettings(next, settings);
    setSettings(clean);
    applyThemeToDom(clean);
  };

  const syncServerDefaults = (next: ThemeSettings) => {
    const clean = sanitizeThemeSettings(next);
    setSettings(clean);
    applyThemeToDom(clean);
  };

  return (
    <ThemeContext.Provider
      value={{
        settings,
        applyPreviewSettings,
        syncServerDefaults,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
