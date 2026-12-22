export type ThemePreset = "modern" | "cozy" | "sage" | "classic" | "midnight";
export type FontFamily = "sans" | "serif" | "mono";
export type CornerStyle = "sharp" | "rounded" | "pill";
export type FontSize = "sm" | "md" | "lg";

export interface AccentColor {
  id: string;
  name: string;
  color: string;
  deep: string;
}

export const ACCENT_COLORS: AccentColor[] = [
  {
    id: "blue",
    name: "Biru Samudra",
    color: "#2563eb",
    deep: "#1d4ed8",
  },
  {
    id: "terracotta",
    name: "Terakota Senja",
    color: "#8c3a2b",
    deep: "#6f2c20",
  },
  {
    id: "sage",
    name: "Hijau Sage",
    color: "#2e7d32",
    deep: "#1b5e20",
  },
  {
    id: "amber",
    name: "Amber Madu",
    color: "#d97706",
    deep: "#b45309",
  },
  {
    id: "rose",
    name: "Mawar Kasual",
    color: "#e11d48",
    deep: "#be123c",
  },
  {
    id: "purple",
    name: "Ungu Kreatif",
    color: "#7c3aed",
    deep: "#6d28d9",
  },
];

export interface PresetConfig {
  id: ThemePreset;
  name: string;
  tagline: string;
  description: string;
  paper: string;
  paperSoft: string;
  paperDeep: string;
  ink: string;
  inkSoft: string;
  mute: string;
  line: string;
  defaultAccent: string;
  defaultFont: FontFamily;
  defaultCorners: CornerStyle;
  isDark?: boolean;
}

export const THEME_PRESETS: Record<ThemePreset, PresetConfig> = {
  modern: {
    id: "modern",
    name: "Modern Santai",
    tagline: "Segar & Kasual",
    description: "Tampilan bersih, santai, dan tidak kaku. Sangat cocok jika ingin suasana yang lebih muda dan bersahabat.",
    paper: "#f8fafc",
    paperSoft: "#ffffff",
    paperDeep: "#f1f5f9",
    ink: "#0f172a",
    inkSoft: "#334155",
    mute: "#64748b",
    line: "#e2e8f0",
    defaultAccent: "#2563eb",
    defaultFont: "sans",
    defaultCorners: "rounded",
  },
  cozy: {
    id: "cozy",
    name: "Kopi & Senja",
    tagline: "Hangat & Akrab",
    description: "Nuansa kafe buku dengan kertas latte hangat dan aroma kayu manis yang santai.",
    paper: "#faf6f0",
    paperSoft: "#fffdfa",
    paperDeep: "#f2ebe1",
    ink: "#292524",
    inkSoft: "#57534e",
    mute: "#78716c",
    line: "#e7e0d6",
    defaultAccent: "#c2410c",
    defaultFont: "serif",
    defaultCorners: "rounded",
  },
  sage: {
    id: "sage",
    name: "Pena Alam",
    tagline: "Teduh & Damai",
    description: "Kertas warna teh matcha muda yang menyejukkan mata untuk membaca karya-karya puitis.",
    paper: "#f4f7f4",
    paperSoft: "#fcfffc",
    paperDeep: "#e5ede5",
    ink: "#1a261c",
    inkSoft: "#344636",
    mute: "#566c59",
    line: "#cddccd",
    defaultAccent: "#2e7d32",
    defaultFont: "sans",
    defaultCorners: "rounded",
  },
  classic: {
    id: "classic",
    name: "Klasik Naskah",
    tagline: "Arsip Vintage",
    description: "Nuansa kertas naskah kuno bertekstur dengan aksen terakota sastra tradisional.",
    paper: "#f8f3ea",
    paperSoft: "#fffdf8",
    paperDeep: "#efe5d4",
    ink: "#221e19",
    inkSoft: "#4d463b",
    mute: "#6f6657",
    line: "#ded3c1",
    defaultAccent: "#8c3a2b",
    defaultFont: "serif",
    defaultCorners: "sharp",
  },
  midnight: {
    id: "midnight",
    name: "Malam Penulis",
    tagline: "Mode Gelap Nyaman",
    description: "Latar obsidian gelap yang lembut dan nyaman untuk membaca tanpa silau di malam hari.",
    paper: "#12151b",
    paperSoft: "#1a1f28",
    paperDeep: "#242a36",
    ink: "#f1f5f9",
    inkSoft: "#cbd5e1",
    mute: "#94a3b8",
    line: "#2c3444",
    defaultAccent: "#38bdf8",
    defaultFont: "sans",
    defaultCorners: "rounded",
    isDark: true,
  },
};

export interface ThemeSettings {
  preset: ThemePreset;
  accent: string;
  font: FontFamily;
  corners: CornerStyle;
  fontSize: FontSize;
  paperGrain: boolean;
}

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  preset: "classic",
  accent: "#8c3a2b",
  font: "serif",
  corners: "sharp",
  fontSize: "md",
  paperGrain: true,
};

export const THEME_STORAGE_KEY = "sastra_theme_settings_v1";

/**
 * Script inline pencegah kedip warna (FOUC).
 * Disisipkan di head layout agar tema dieksekusi sebelum rendering halaman pertama.
 */
export const THEME_INIT_SCRIPT = `
(function() {
  try {
    var raw = localStorage.getItem("${THEME_STORAGE_KEY}");
    var s = raw ? JSON.parse(raw) : null;
    var preset = s && s.preset ? s.preset : "classic";
    var font = s && s.font ? s.font : "serif";
    var corners = s && s.corners ? s.corners : "sharp";
    var fontSize = s && s.fontSize ? s.fontSize : "md";
    var grain = s && typeof s.paperGrain === "boolean" ? s.paperGrain : true;
    var accent = s && s.accent ? s.accent : "";

    var doc = document.documentElement;
    doc.setAttribute("data-theme", preset);
    doc.setAttribute("data-font", font);
    doc.setAttribute("data-corners", corners);
    doc.setAttribute("data-size", fontSize);
    doc.setAttribute("data-grain", grain ? "true" : "false");
    if (accent) {
      doc.style.setProperty("--theme-accent-custom", accent);
    }
  } catch (e) {}
})();
`.trim();
