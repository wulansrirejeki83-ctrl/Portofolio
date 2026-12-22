"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Palette, RotateCcw, Sparkles, X } from "lucide-react";
import {
  ACCENT_COLORS,
  THEME_PRESETS,
  type CardStyle,
  type CornerStyle,
  type FontFamily,
  type FontSize,
  type HeaderStyle,
  type ThemePreset,
} from "@/lib/theme";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

export function ThemeCustomizer() {
  const pathname = usePathname();
  const {
    settings,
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
    resetTheme,
    isCustomizerOpen,
    openCustomizer,
    closeCustomizer,
  } = useTheme();

  const [activeTab, setActiveTab] = useState<"preset" | "custom">("preset");
  const isAdminThemePage = pathname === "/admin/tema";

  return (
    <>
      {/* Floating Action Button (disembunyikan di /admin/tema karena sudah ada studio penuh) */}
      {!isAdminThemePage && (
        <aside
          aria-label="Pengaturan tampilan"
          className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
        >
          <button
            type="button"
            onClick={openCustomizer}
            aria-label="Buka Pengaturan Tema dan Tampilan"
            className="group flex items-center gap-2.5 rounded-full border border-line-strong bg-paper-soft/95 px-3.5 py-2.5 text-xs font-medium text-ink shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-accent hover:shadow-xl active:scale-95"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-accent transition-transform duration-300 group-hover:rotate-45">
              <Palette className="h-3.5 w-3.5" />
            </span>
            <span className="hidden text-[11px] font-semibold uppercase tracking-wider text-ink-soft group-hover:text-ink sm:inline">
              Gaya &amp; Suasana
            </span>
            <span
              className="h-2.5 w-2.5 rounded-full border border-black/10"
              style={{ backgroundColor: settings.accent }}
              title="Warna aksen aktif"
            />
          </button>
        </aside>
      )}

      {/* Backdrop & Modal */}
      {isCustomizerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="theme-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-ink/45 backdrop-blur-sm transition-opacity duration-300"
            onClick={closeCustomizer}
          />

          <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line-strong bg-paper-soft shadow-2xl transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line bg-paper/50 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h2
                    id="theme-modal-title"
                    className="font-display text-xl font-semibold leading-tight text-ink"
                  >
                    Personalisasi Tampilan
                  </h2>
                  <p className="text-[12px] text-mute">
                    Ubah tema keseluruhan atau atur warna, font, dan card secara terpisah
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCustomizer}
                className="rounded-lg p-2 text-mute transition-colors hover:bg-paper-deep hover:text-ink"
                aria-label="Tutup modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-line bg-paper/30 px-6">
              <button
                type="button"
                onClick={() => setActiveTab("preset")}
                className={cn(
                  "relative px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors",
                  activeTab === "preset"
                    ? "text-accent"
                    : "text-mute hover:text-ink",
                )}
              >
                Tema Keseluruhan ({Object.keys(THEME_PRESETS).length})
                {activeTab === "preset" && (
                  <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-accent" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("custom")}
                className={cn(
                  "relative px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors",
                  activeTab === "custom"
                    ? "text-accent"
                    : "text-mute hover:text-ink",
                )}
              >
                Atur Per Komponen
                {activeTab === "custom" && (
                  <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-accent" />
                )}
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              {activeTab === "preset" ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-mute">
                      Pilih Suasana Siap Pakai
                    </p>
                    <span className="text-[11px] text-mute">
                      Mengubah warna, font, dan gaya card sekaligus
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => {
                      const preset = THEME_PRESETS[key];
                      const isSelected =
                        settings.surface === key && settings.preset === key;

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setPreset(key)}
                          className={cn(
                            "group relative flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-200",
                            isSelected
                              ? "border-accent bg-paper ring-2 ring-accent/30 shadow-md"
                              : "border-line bg-paper/60 hover:border-line-strong hover:bg-paper",
                          )}
                        >
                          {key === "modern" && (
                            <span className="absolute -top-2.5 right-3 rounded-full bg-accent px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-paper-soft shadow">
                              Santai &amp; Segar
                            </span>
                          )}

                          <div className="flex w-full items-center justify-between">
                            <span className="font-display text-base font-semibold text-ink">
                              {preset.name}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span
                                className="h-3.5 w-3.5 rounded-full border border-black/15 shadow-sm"
                                style={{ backgroundColor: preset.paper }}
                                title="Latar"
                              />
                              <span
                                className="h-3.5 w-3.5 rounded-full shadow-sm"
                                style={{ backgroundColor: preset.defaultAccent }}
                                title="Aksen"
                              />
                              {isSelected && (
                                <Check className="ml-1 h-4 w-4 stroke-[3] text-accent" />
                              )}
                            </div>
                          </div>

                          <span className="mt-1 text-[11px] font-medium text-accent">
                            {preset.tagline}
                          </span>
                          <p className="mt-1.5 text-xs leading-relaxed text-mute">
                            {preset.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* 1. Warna Latar / Surface saja */}
                  <div>
                    <div className="mb-2.5 flex items-center justify-between">
                      <label className="text-xs font-semibold uppercase tracking-wider text-mute">
                        1. Warna Latar &amp; Kertas (Terpisah)
                      </label>
                      <span className="text-[11px] text-mute">
                        Ganti latar tanpa mengubah font/card
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                      {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => {
                        const preset = THEME_PRESETS[key];
                        const active = settings.surface === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setSurface(key)}
                            title={preset.name}
                            className={cn(
                              "flex flex-col items-center gap-1 rounded-lg border p-2 text-center transition-all",
                              active
                                ? "border-accent bg-paper ring-2 ring-accent/30"
                                : "border-line bg-paper/40 hover:border-line-strong",
                            )}
                          >
                            <span
                              className="h-6 w-6 rounded-full border border-black/15 shadow-sm"
                              style={{ backgroundColor: preset.paper }}
                            />
                            <span className="line-clamp-1 text-[10px] font-medium text-ink-soft">
                              {preset.name.split(" ")[0]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Warna Aksen */}
                  <div>
                    <div className="mb-2.5 flex items-center justify-between">
                      <label className="text-xs font-semibold uppercase tracking-wider text-mute">
                        2. Warna Aksen Utama
                      </label>
                      <span className="text-[11px] text-mute">
                        Tombol, link, dan sorotan
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {ACCENT_COLORS.map((item) => {
                        const isChosen =
                          settings.accent.toLowerCase() === item.color.toLowerCase();
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setAccent(item.color)}
                            title={item.name}
                            className={cn(
                              "relative flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-transform hover:scale-110",
                              isChosen && "ring-2 ring-ink ring-offset-2",
                            )}
                            style={{ backgroundColor: item.color }}
                          >
                            {isChosen && (
                              <Check className="h-4 w-4 stroke-[3] text-white" />
                            )}
                          </button>
                        );
                      })}

                      <label
                        className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-paper shadow-sm transition-transform hover:scale-110"
                        title="Pilih warna bebas"
                      >
                        <Palette className="h-4 w-4 text-mute" />
                        <input
                          type="color"
                          value={settings.accent}
                          onChange={(e) => setAccent(e.target.value)}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  {/* 3. Gaya Huruf (Font) */}
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-mute">
                      3. Gaya Huruf (Font Saja)
                    </label>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {(
                        [
                          {
                            id: "sans",
                            title: "Modern Santai",
                            desc: "Sans-serif bersih",
                            previewClass: "font-sans",
                          },
                          {
                            id: "hybrid",
                            title: "Editorial",
                            desc: "Judul serif, isi sans",
                            previewClass: "font-serif italic",
                          },
                          {
                            id: "serif",
                            title: "Sastra Klasik",
                            desc: "Full serif buku",
                            previewClass: "font-serif",
                          },
                          {
                            id: "mono",
                            title: "Mesin Ketik",
                            desc: "Monospace retro",
                            previewClass: "font-mono",
                          },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFont(item.id as FontFamily)}
                          className={cn(
                            "flex flex-col items-center rounded-xl border p-2.5 text-center transition-all",
                            settings.font === item.id
                              ? "border-accent bg-paper font-semibold ring-2 ring-accent/30"
                              : "border-line bg-paper/50 text-ink-soft hover:bg-paper",
                          )}
                        >
                          <span className={cn("text-base font-bold", item.previewClass)}>
                            Aa
                          </span>
                          <span className="mt-1 text-xs">{item.title}</span>
                          <span className="text-[10px] text-mute">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4. Gaya Card & 5. Gaya Header */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mute">
                        4. Gaya Card Karya
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: "minimal", label: "Minimalis" },
                            { id: "bordered", label: "Bingkai" },
                            { id: "elevated", label: "Bayangan" },
                            { id: "tinted", label: "Berwarna" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCardStyle(opt.id as CardStyle)}
                            className={cn(
                              "rounded-lg border p-2 text-xs transition-all",
                              settings.cardStyle === opt.id
                                ? "border-accent bg-paper font-semibold text-ink ring-1 ring-accent"
                                : "border-line bg-paper/50 text-mute hover:text-ink",
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mute">
                        5. Gaya Navbar Atas
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "classic", label: "Penuh" },
                            { id: "floating", label: "Melayang" },
                            { id: "minimal", label: "Polos" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setHeaderStyle(opt.id as HeaderStyle)}
                            className={cn(
                              "rounded-lg border p-2 text-xs transition-all",
                              settings.headerStyle === opt.id
                                ? "border-accent bg-paper font-semibold text-ink ring-1 ring-accent"
                                : "border-line bg-paper/50 text-mute hover:text-ink",
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 6. Bentuk Sudut & 7. Ukuran Huruf */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mute">
                        6. Bentuk Sudut Elemen
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "sharp", label: "Tegas" },
                            { id: "rounded", label: "Lembut" },
                            { id: "pill", label: "Bulat" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCorners(opt.id as CornerStyle)}
                            className={cn(
                              "border p-2 text-center text-xs transition-all",
                              opt.id === "sharp"
                                ? "rounded-none"
                                : opt.id === "rounded"
                                  ? "rounded-lg"
                                  : "rounded-full",
                              settings.corners === opt.id
                                ? "border-accent bg-paper font-semibold text-ink ring-1 ring-accent"
                                : "border-line bg-paper/50 text-mute hover:text-ink",
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mute">
                        7. Ukuran Teks Baca
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "sm", label: "Kompak" },
                            { id: "md", label: "Standar" },
                            { id: "lg", label: "Lapang" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setFontSize(opt.id as FontSize)}
                            className={cn(
                              "rounded-lg border p-2 text-center text-xs transition-all",
                              settings.fontSize === opt.id
                                ? "border-accent bg-paper font-semibold text-ink ring-1 ring-accent"
                                : "border-line bg-paper/50 text-mute hover:text-ink",
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 8. Tekstur Kertas */}
                  <div className="flex items-center justify-between rounded-xl border border-line bg-paper/40 p-3.5">
                    <div>
                      <span className="block text-xs font-semibold text-ink">
                        Tekstur Kertas (Noise Grain)
                      </span>
                      <span className="text-[11px] text-mute">
                        Matikan untuk tampilan flat modern yang super bersih.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPaperGrain(!settings.paperGrain)}
                      className={cn(
                        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                        settings.paperGrain ? "bg-accent" : "bg-line-strong",
                      )}
                      aria-label="Toggle tekstur kertas"
                    >
                      <span
                        className={cn(
                          "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
                          settings.paperGrain ? "translate-x-6" : "translate-x-1",
                        )}
                      />
                    </button>
                  </div>
                </div>
              )}

              {/* Live Preview */}
              <div className="rounded-xl border border-line bg-paper p-4">
                <span className="mb-2.5 block text-[10px] font-semibold uppercase tracking-wider text-mute">
                  Pratinjau Langsung:
                </span>
                <div className="theme-card space-y-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: settings.accent }}
                    />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-mute">
                      Puisi · Cuplikan Card
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold leading-snug text-ink">
                    Kata yang{" "}
                    <span style={{ color: settings.accent }} className="italic">
                      tinggal
                    </span>{" "}
                    setelah senja.
                  </h4>
                  <p className="font-serif text-xs leading-relaxed text-ink-soft">
                    Di ujung gang, senja menunda pulang dan bayang-bayang memanjang
                    seperti doa...
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-line bg-paper/50 px-6 py-3.5">
              <button
                type="button"
                onClick={resetTheme}
                className="flex items-center gap-1.5 text-xs text-mute transition-colors hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>
                  {hasOverride ? "Kembali ke Tema Penulis" : "Reset Tema"}
                </span>
              </button>
              <button
                type="button"
                onClick={closeCustomizer}
                className="rounded-lg bg-accent px-5 py-2 text-xs font-semibold uppercase tracking-wider text-paper-soft shadow transition-all hover:opacity-95 active:scale-95"
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
