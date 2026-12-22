export type ThemePreset =
  | "modern"
  | "sky"
  | "peach"
  | "lavender"
  | "sage"
  | "cozy"
  | "classic"
  | "midnight";

export type FontFamily = "sans" | "hybrid" | "serif" | "mono";
export type CardStyle = "minimal" | "bordered" | "elevated" | "tinted";
export type HeaderStyle = "classic" | "floating" | "minimal";
export type CornerStyle = "sharp" | "rounded" | "pill";
export type FontSize = "sm" | "md" | "lg";

export interface AccentColor {
  id: string;
  name: string;
  color: string;
  deep: string;
}

export const ACCENT_COLORS: AccentColor[] = [
  { id: "blue", name: "Biru Samudra", color: "#2563eb", deep: "#1d4ed8" },
  { id: "teal", name: "Teal Segar", color: "#0d9488", deep: "#0f766e" },
  { id: "sage", name: "Hijau Sage", color: "#2e7d32", deep: "#1b5e20" },
  { id: "amber", name: "Kuning Kunyit", color: "#d97706", deep: "#b45309" },
  { id: "orange", name: "Oranye Senja", color: "#ea580c", deep: "#c2410c" },
  { id: "coral", name: "Koral Ceria", color: "#f43f5e", deep: "#e11d48" },
  { id: "terracotta", name: "Terakota", color: "#8c3a2b", deep: "#6f2c20" },
  { id: "rose", name: "Mawar Kasual", color: "#db2777", deep: "#be185d" },
  { id: "purple", name: "Ungu Kreatif", color: "#7c3aed", deep: "#6d28d9" },
  { id: "indigo", name: "Indigo Modern", color: "#4f46e5", deep: "#4338ca" },
  { id: "coffee", name: "Cokelat Kopi", color: "#92400e", deep: "#78350f" },
  { id: "slate", name: "Slate Minimalis", color: "#475569", deep: "#334155" },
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
  defaultCardStyle: CardStyle;
  defaultHeaderStyle: HeaderStyle;
  defaultCorners: CornerStyle;
  defaultPaperGrain: boolean;
  isDark?: boolean;
}

export const THEME_PRESETS: Record<ThemePreset, PresetConfig> = {
  modern: {
    id: "modern",
    name: "Modern Santai",
    tagline: "Segar & Anti-Kaku",
    description:
      "Putih bersih dengan aksen biru modern dan sudut membulat. Ringan, santai, dan mudah dibaca.",
    paper: "#f8fafc",
    paperSoft: "#ffffff",
    paperDeep: "#f1f5f9",
    ink: "#0f172a",
    inkSoft: "#334155",
    mute: "#64748b",
    line: "#e2e8f0",
    defaultAccent: "#2563eb",
    defaultFont: "sans",
    defaultCardStyle: "elevated",
    defaultHeaderStyle: "classic",
    defaultCorners: "rounded",
    defaultPaperGrain: false,
  },
  sky: {
    id: "sky",
    name: "Langit Pagi",
    tagline: "Cerah & Lapang",
    description:
      "Nuansa biru langit lembut yang ceria, santai, dan sangat ramah untuk pembaca muda.",
    paper: "#f0f7ff",
    paperSoft: "#ffffff",
    paperDeep: "#e0efff",
    ink: "#0c1e35",
    inkSoft: "#284160",
    mute: "#5c7699",
    line: "#cfe2f7",
    defaultAccent: "#0d9488",
    defaultFont: "sans",
    defaultCardStyle: "bordered",
    defaultHeaderStyle: "floating",
    defaultCorners: "pill",
    defaultPaperGrain: false,
  },
  peach: {
    id: "peach",
    name: "Senja Persik",
    tagline: "Hangat & Ceria",
    description:
      "Latar persik pastel yang ramah dengan sentuhan koral ceria. Terasa hidup namun tetap lembut di mata.",
    paper: "#fff7f2",
    paperSoft: "#ffffff",
    paperDeep: "#fdece2",
    ink: "#2d1a14",
    inkSoft: "#593b32",
    mute: "#8c6b60",
    line: "#f2d8cb",
    defaultAccent: "#ea580c",
    defaultFont: "hybrid",
    defaultCardStyle: "elevated",
    defaultHeaderStyle: "floating",
    defaultCorners: "rounded",
    defaultPaperGrain: false,
  },
  lavender: {
    id: "lavender",
    name: "Lavender Kreatif",
    tagline: "Artistik & Kasual",
    description:
      "Sentuhan ungu pastel modern yang artistik dan ekspresif, cocok untuk portofolio kreatif.",
    paper: "#f7f5ff",
    paperSoft: "#ffffff",
    paperDeep: "#ede9fe",
    ink: "#1e1633",
    inkSoft: "#423663",
    mute: "#726791",
    line: "#ddd6fe",
    defaultAccent: "#7c3aed",
    defaultFont: "hybrid",
    defaultCardStyle: "bordered",
    defaultHeaderStyle: "classic",
    defaultCorners: "rounded",
    defaultPaperGrain: false,
  },
  sage: {
    id: "sage",
    name: "Pena Alam",
    tagline: "Teduh & Damai",
    description:
      "Warna teh matcha muda yang menenangkan mata saat membaca puisi atau renungan.",
    paper: "#f4f7f4",
    paperSoft: "#fcfffc",
    paperDeep: "#e5ede5",
    ink: "#1a261c",
    inkSoft: "#344636",
    mute: "#566c59",
    line: "#cddccd",
    defaultAccent: "#2e7d32",
    defaultFont: "hybrid",
    defaultCardStyle: "tinted",
    defaultHeaderStyle: "minimal",
    defaultCorners: "rounded",
    defaultPaperGrain: false,
  },
  cozy: {
    id: "cozy",
    name: "Kopi & Senja",
    tagline: "Hangat & Akrab",
    description:
      "Nuansa kafe buku dengan kertas latte hangat dan aroma karamel yang bersahabat.",
    paper: "#faf6f0",
    paperSoft: "#fffdfa",
    paperDeep: "#f2ebe1",
    ink: "#292524",
    inkSoft: "#57534e",
    mute: "#78716c",
    line: "#e7e0d6",
    defaultAccent: "#d97706",
    defaultFont: "hybrid",
    defaultCardStyle: "bordered",
    defaultHeaderStyle: "classic",
    defaultCorners: "rounded",
    defaultPaperGrain: true,
  },
  classic: {
    id: "classic",
    name: "Klasik Naskah",
    tagline: "Arsip Sastra",
    description:
      "Kertas naskah klasik bertekstur dengan aksen terakota dan tipografi sastra tradisional.",
    paper: "#f8f3ea",
    paperSoft: "#fffdf8",
    paperDeep: "#efe5d4",
    ink: "#221e19",
    inkSoft: "#4d463b",
    mute: "#6f6657",
    line: "#ded3c1",
    defaultAccent: "#8c3a2b",
    defaultFont: "serif",
    defaultCardStyle: "minimal",
    defaultHeaderStyle: "classic",
    defaultCorners: "sharp",
    defaultPaperGrain: true,
  },
  midnight: {
    id: "midnight",
    name: "Malam Penulis",
    tagline: "Mode Gelap Nyaman",
    description:
      "Latar obsidian gelap yang lembut dan nyaman untuk membaca tanpa silau di malam hari.",
    paper: "#12151b",
    paperSoft: "#1a1f28",
    paperDeep: "#242a36",
    ink: "#f1f5f9",
    inkSoft: "#cbd5e1",
    mute: "#94a3b8",
    line: "#2c3444",
    defaultAccent: "#38bdf8",
    defaultFont: "sans",
    defaultCardStyle: "bordered",
    defaultHeaderStyle: "classic",
    defaultCorners: "rounded",
    defaultPaperGrain: false,
    isDark: true,
  },
};

export interface ThemeSettings {
  preset: ThemePreset;
  surface: ThemePreset;
  accent: string;
  font: FontFamily;
  cardStyle: CardStyle;
  headerStyle: HeaderStyle;
  corners: CornerStyle;
  fontSize: FontSize;
  paperGrain: boolean;
}

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  preset: "modern",
  surface: "modern",
  accent: "#2563eb",
  font: "sans",
  cardStyle: "elevated",
  headerStyle: "classic",
  corners: "rounded",
  fontSize: "md",
  paperGrain: false,
};

export const THEME_STORAGE_KEY = "sastra_theme_override_v2";

const VALID_PRESETS = new Set<string>(Object.keys(THEME_PRESETS));
const VALID_FONTS = new Set<string>(["sans", "hybrid", "serif", "mono"]);
const VALID_CARDS = new Set<string>(["minimal", "bordered", "elevated", "tinted"]);
const VALID_HEADERS = new Set<string>(["classic", "floating", "minimal"]);
const VALID_CORNERS = new Set<string>(["sharp", "rounded", "pill"]);
const VALID_SIZES = new Set<string>(["sm", "md", "lg"]);

export function sanitizeThemeSettings(
  input: Partial<ThemeSettings> | null | undefined,
  fallback: ThemeSettings = DEFAULT_THEME_SETTINGS,
): ThemeSettings {
  const src = input ?? {};
  const preset =
    src.preset && VALID_PRESETS.has(src.preset)
      ? (src.preset as ThemePreset)
      : fallback.preset;
  const surface =
    src.surface && VALID_PRESETS.has(src.surface)
      ? (src.surface as ThemePreset)
      : src.preset && VALID_PRESETS.has(src.preset)
        ? (src.preset as ThemePreset)
        : fallback.surface;
  const accent =
    typeof src.accent === "string" && /^#[0-9a-fA-F]{6}$/.test(src.accent.trim())
      ? src.accent.trim()
      : fallback.accent;
  const font =
    src.font && VALID_FONTS.has(src.font)
      ? (src.font as FontFamily)
      : fallback.font;
  const cardStyle =
    src.cardStyle && VALID_CARDS.has(src.cardStyle)
      ? (src.cardStyle as CardStyle)
      : fallback.cardStyle;
  const headerStyle =
    src.headerStyle && VALID_HEADERS.has(src.headerStyle)
      ? (src.headerStyle as HeaderStyle)
      : fallback.headerStyle;
  const corners =
    src.corners && VALID_CORNERS.has(src.corners)
      ? (src.corners as CornerStyle)
      : fallback.corners;
  const fontSize =
    src.fontSize && VALID_SIZES.has(src.fontSize)
      ? (src.fontSize as FontSize)
      : fallback.fontSize;
  const paperGrain =
    typeof src.paperGrain === "boolean" ? src.paperGrain : fallback.paperGrain;

  return {
    preset,
    surface,
    accent,
    font,
    cardStyle,
    headerStyle,
    corners,
    fontSize,
    paperGrain,
  };
}

export function buildThemeInitScript(serverDefaults: ThemeSettings): string {
  const safeDefaults = JSON.stringify(sanitizeThemeSettings(serverDefaults));
  return `
(function() {
  try {
    var def = ${safeDefaults};
    var raw = localStorage.getItem("${THEME_STORAGE_KEY}");
    var s = raw ? Object.assign({}, def, JSON.parse(raw)) : def;
    var doc = document.documentElement;
    doc.setAttribute("data-theme", s.surface || s.preset || "modern");
    doc.setAttribute("data-font", s.font || "sans");
    doc.setAttribute("data-card", s.cardStyle || "elevated");
    doc.setAttribute("data-header", s.headerStyle || "classic");
    doc.setAttribute("data-corners", s.corners || "rounded");
    doc.setAttribute("data-size", s.fontSize || "md");
    doc.setAttribute("data-grain", s.paperGrain ? "true" : "false");
    if (s.accent) {
      doc.style.setProperty("--theme-accent-custom", s.accent);
    }
  } catch (e) {}
})();
`.trim();
}
