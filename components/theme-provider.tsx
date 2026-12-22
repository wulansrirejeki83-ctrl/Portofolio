"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_THEME_SETTINGS,
  THEME_PRESETS,
  THEME_STORAGE_KEY,
  sanitizeThemeSettings,
  type CardStyle,
  type CornerStyle,
  type FontFamily,
  type FontSize,
  type HeaderStyle,
  type ThemePreset,
  type ThemeSettings,
} from "@/lib/theme";

interface ThemeContextType {
  settings: ThemeSettings;
  serverDefaults: ThemeSettings;
  hasOverride: boolean;
  setPreset: (preset: ThemePreset) => void;
  setSurface: (surface: ThemePreset) => void;
  setAccent: (accent: string) => void;
  setFont: (font: FontFamily) => void;
  setCardStyle: (cardStyle: CardStyle) => void;
  setHeaderStyle: (headerStyle: HeaderStyle) => void;
  setCorners: (corners: CornerStyle) => void;
  setFontSize: (size: FontSize) => void;
  setPaperGrain: (enabled: boolean) => void;
  applyPreviewSettings: (next: ThemeSettings) => void;
  syncServerDefaults: (next: ThemeSettings) => void;
  resetTheme: () => void;
  isCustomizerOpen: boolean;
  openCustomizer: () => void;
  closeCustomizer: () => void;
  toggleCustomizer: () => void;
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
  const [serverDefaults, setServerDefaults] = useState<ThemeSettings>(() =>
    sanitizeThemeSettings(initialTheme),
  );
  const [settings, setSettings] = useState<ThemeSettings>(() =>
    sanitizeThemeSettings(initialTheme),
  );
  const [hasOverride, setHasOverride] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  // Sinkronkan saat initialTheme dari server berubah (misal setelah admin menyimpan)
  useEffect(() => {
    const cleanServer = sanitizeThemeSettings(initialTheme);
    setServerDefaults(cleanServer);
    try {
      const raw = localStorage.getItem(THEME_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ThemeSettings>;
        const merged = sanitizeThemeSettings(parsed, cleanServer);
        setSettings(merged);
        setHasOverride(true);
        applyThemeToDom(merged);
      } else {
        setSettings(cleanServer);
        setHasOverride(false);
        applyThemeToDom(cleanServer);
      }
    } catch {
      setSettings(cleanServer);
      setHasOverride(false);
      applyThemeToDom(cleanServer);
    }
  }, [initialTheme]);

  const updateSettings = (newSettings: ThemeSettings) => {
    const clean = sanitizeThemeSettings(newSettings, serverDefaults);
    setSettings(clean);
    setHasOverride(true);
    applyThemeToDom(clean);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Abaikan jika storage penuh atau diblokir
    }
  };

  const setPreset = (preset: ThemePreset) => {
    const config = THEME_PRESETS[preset];
    if (!config) return;
    updateSettings({
      ...settings,
      preset,
      surface: preset,
      accent: config.defaultAccent,
      font: config.defaultFont,
      cardStyle: config.defaultCardStyle,
      headerStyle: config.defaultHeaderStyle,
      corners: config.defaultCorners,
      paperGrain: config.defaultPaperGrain,
    });
  };

  const setSurface = (surface: ThemePreset) => {
    updateSettings({ ...settings, surface });
  };

  const setAccent = (accent: string) => {
    updateSettings({ ...settings, accent });
  };

  const setFont = (font: FontFamily) => {
    updateSettings({ ...settings, font });
  };

  const setCardStyle = (cardStyle: CardStyle) => {
    updateSettings({ ...settings, cardStyle });
  };

  const setHeaderStyle = (headerStyle: HeaderStyle) => {
    updateSettings({ ...settings, headerStyle });
  };

  const setCorners = (corners: CornerStyle) => {
    updateSettings({ ...settings, corners });
  };

  const setFontSize = (fontSize: FontSize) => {
    updateSettings({ ...settings, fontSize });
  };

  const setPaperGrain = (paperGrain: boolean) => {
    updateSettings({ ...settings, paperGrain });
  };

  const applyPreviewSettings = (next: ThemeSettings) => {
    const clean = sanitizeThemeSettings(next, serverDefaults);
    setSettings(clean);
    applyThemeToDom(clean);
  };

  const syncServerDefaults = (next: ThemeSettings) => {
    const clean = sanitizeThemeSettings(next);
    setServerDefaults(clean);
    setSettings(clean);
    setHasOverride(false);
    applyThemeToDom(clean);
    try {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // abaikan
    }
  };

  const resetTheme = () => {
    setSettings(serverDefaults);
    setHasOverride(false);
    applyThemeToDom(serverDefaults);
    try {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // abaikan
    }
  };

  const openCustomizer = () => setIsCustomizerOpen(true);
  const closeCustomizer = () => setIsCustomizerOpen(false);
  const toggleCustomizer = () => setIsCustomizerOpen((prev) => !prev);

  return (
    <ThemeContext.Provider
      value={{
        settings,
        serverDefaults,
        hasOverride,
        setPreset,
        setSurface,
        setAccent,
        setFont,
        setCardStyle,
        setHeaderStyle,
        setCorners,
        setFontSize,
        setPaperGrain,
        applyPreviewSettings,
        syncServerDefaults,
        resetTheme,
        isCustomizerOpen,
        openCustomizer,
        closeCustomizer,
        toggleCustomizer,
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
