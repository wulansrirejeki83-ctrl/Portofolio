"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_THEME_SETTINGS,
  THEME_PRESETS,
  THEME_STORAGE_KEY,
  type CornerStyle,
  type FontFamily,
  type FontSize,
  type ThemePreset,
  type ThemeSettings,
} from "@/lib/theme";

interface ThemeContextType {
  settings: ThemeSettings;
  setPreset: (preset: ThemePreset) => void;
  setAccent: (accent: string) => void;
  setFont: (font: FontFamily) => void;
  setCorners: (corners: CornerStyle) => void;
  setFontSize: (size: FontSize) => void;
  setPaperGrain: (enabled: boolean) => void;
  resetTheme: () => void;
  isCustomizerOpen: boolean;
  openCustomizer: () => void;
  closeCustomizer: () => void;
  toggleCustomizer: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyThemeToDom(settings: ThemeSettings) {
  if (typeof document === "undefined") return;
  const doc = document.documentElement;
  doc.setAttribute("data-theme", settings.preset);
  doc.setAttribute("data-font", settings.font);
  doc.setAttribute("data-corners", settings.corners);
  doc.setAttribute("data-size", settings.fontSize);
  doc.setAttribute("data-grain", settings.paperGrain ? "true" : "false");

  if (settings.accent) {
    doc.style.setProperty("--theme-accent-custom", settings.accent);
  } else {
    doc.style.removeProperty("--theme-accent-custom");
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Baca preferensi dari localStorage setelah mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(THEME_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const merged: ThemeSettings = {
          ...DEFAULT_THEME_SETTINGS,
          ...parsed,
        };
        setSettings(merged);
        applyThemeToDom(merged);
      } else {
        applyThemeToDom(DEFAULT_THEME_SETTINGS);
      }
    } catch {
      applyThemeToDom(DEFAULT_THEME_SETTINGS);
    }
    setMounted(true);
  }, []);

  // Update DOM dan simpan saat settings berubah
  const updateSettings = (newSettings: ThemeSettings) => {
    setSettings(newSettings);
    applyThemeToDom(newSettings);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(newSettings));
    } catch {
      // Storage penuh atau private mode
    }
  };

  const setPreset = (preset: ThemePreset) => {
    const config = THEME_PRESETS[preset];
    if (!config) return;
    updateSettings({
      ...settings,
      preset,
      accent: config.defaultAccent,
      font: config.defaultFont,
      corners: config.defaultCorners,
    });
  };

  const setAccent = (accent: string) => {
    updateSettings({ ...settings, accent });
  };

  const setFont = (font: FontFamily) => {
    updateSettings({ ...settings, font });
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

  const resetTheme = () => {
    updateSettings(DEFAULT_THEME_SETTINGS);
  };

  const openCustomizer = () => setIsCustomizerOpen(true);
  const closeCustomizer = () => setIsCustomizerOpen(false);
  const toggleCustomizer = () => setIsCustomizerOpen((prev) => !prev);

  return (
    <ThemeContext.Provider
      value={{
        settings,
        setPreset,
        setAccent,
        setFont,
        setCorners,
        setFontSize,
        setPaperGrain,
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
