"use client";

import { useState } from "react";
import { Check, Moon, Palette, RotateCcw, Sparkles, Sun, Type, X } from "lucide-react";
import {
  ACCENT_COLORS,
  THEME_PRESETS,
  type CornerStyle,
  type FontFamily,
  type FontSize,
  type ThemePreset,
} from "@/lib/theme";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

export function ThemeCustomizer() {
  const {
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
  } = useTheme();

  const [activeTab, setActiveTab] = useState<"preset" | "custom">("preset");

  return (
    <>
      {/* Floating Action Button */}
      <aside
        aria-label="Pengaturan tampilan"
        className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
      >
        <button
          type="button"
          onClick={openCustomizer}
          aria-label="Buka Pengaturan Tema dan Tampilan"
          className="group flex items-center gap-2.5 rounded-full border border-line-strong bg-paper-soft/95 px-3.5 py-2.5 text-xs font-medium text-ink shadow-lg backdrop-blur-md transition-all duration-300 hover:border-accent hover:shadow-xl hover:scale-105 active:scale-95"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-accent transition-transform duration-300 group-hover:rotate-45">
            <Palette className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline tracking-wider uppercase text-[11px] font-semibold text-ink-soft group-hover:text-ink">
            Gaya & Suasana
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: settings.accent }}
            title="Warna aksen aktif"
          />
        </button>
      </aside>

      {/* Backdrop & Modal */}
      {isCustomizerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="theme-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300"
            onClick={closeCustomizer}
          />

          {/* Dialog Container */}
          <div className="relative w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-line-strong bg-paper-soft shadow-2xl transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line px-6 py-4.5 bg-paper/50">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Sparkles className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 id="theme-modal-title" className="font-display text-xl font-semibold leading-tight text-ink">
                    Personalisasi Tampilan
                  </h2>
                  <p className="text-[12px] text-mute">
                    Pilih suasana yang pas, mulai dari santai hingga klasik
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCustomizer}
                className="rounded-lg p-2 text-mute hover:bg-paper-deep hover:text-ink transition-colors"
                aria-label="Tutup modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-line px-6 bg-paper/30">
              <button
                type="button"
                onClick={() => setActiveTab("preset")}
                className={cn(
                  "relative py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-colors",
                  activeTab === "preset"
                    ? "text-accent"
                    : "text-mute hover:text-ink",
                )}
              >
                Pilihan Suasana (Preset)
                {activeTab === "preset" && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("custom")}
                className={cn(
                  "relative py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-colors",
                  activeTab === "custom"
                    ? "text-accent"
                    : "text-mute hover:text-ink",
                )}
              >
                Kustomisasi Detail
                {activeTab === "custom" && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                )}
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {activeTab === "preset" ? (
                /* TAB 1: PRESET SELECTION */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-wider font-semibold text-mute">
                      Pilih Karakter Tampilan
                    </p>
                    <span className="text-[11px] text-mute">
                      Klik salah satu untuk langsung menerapkan
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => {
                      const preset = THEME_PRESETS[key];
                      const isSelected = settings.preset === key;
                      const isModern = key === "modern";

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setPreset(key)}
                          className={cn(
                            "group relative flex flex-col items-start p-4 rounded-xl border text-left transition-all duration-200",
                            isSelected
                              ? "border-accent bg-paper shadow-md ring-2 ring-accent/30"
                              : "border-line bg-paper/60 hover:border-line-strong hover:bg-paper",
                          )}
                        >
                          {/* Recommended Badge for Modern */}
                          {isModern && (
                            <span className="absolute -top-2.5 right-3 rounded-full bg-accent px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-paper-soft shadow">
                              Santai & Segar
                            </span>
                          )}

                          <div className="flex w-full items-center justify-between">
                            <span className="font-display text-base font-semibold text-ink">
                              {preset.name}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {/* Swatches */}
                              <span
                                className="h-3.5 w-3.5 rounded-full border border-black/10 shadow-sm"
                                style={{ backgroundColor: preset.paper }}
                                title="Latar"
                              />
                              <span
                                className="h-3.5 w-3.5 rounded-full shadow-sm"
                                style={{ backgroundColor: preset.defaultAccent }}
                                title="Aksen"
                              />
                              {isSelected && (
                                <Check className="ml-1 h-4 w-4 text-accent stroke-[3]" />
                              )}
                            </div>
                          </div>

                          <span className="mt-1 text-[11px] font-medium text-accent">
                            {preset.tagline}
                          </span>

                          <p className="mt-2 text-xs leading-relaxed text-mute">
                            {preset.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* TAB 2: DETAILED CUSTOMIZATION */
                <div className="space-y-6">
                  {/* Font Family */}
                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-mute block mb-2.5">
                      Gaya Huruf (Tipografi)
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setFont("sans")}
                        className={cn(
                          "flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all",
                          settings.font === "sans"
                            ? "border-accent bg-paper ring-2 ring-accent/30 font-semibold"
                            : "border-line bg-paper/50 hover:bg-paper text-ink-soft",
                        )}
                      >
                        <span className="text-base font-sans font-bold">Aa</span>
                        <span className="mt-1 text-xs">Modern Santai</span>
                        <span className="text-[10px] text-mute">Sans-serif bersih</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFont("serif")}
                        className={cn(
                          "flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all",
                          settings.font === "serif"
                            ? "border-accent bg-paper ring-2 ring-accent/30 font-semibold"
                            : "border-line bg-paper/50 hover:bg-paper text-ink-soft",
                        )}
                      >
                        <span className="text-base font-serif italic font-bold">Aa</span>
                        <span className="mt-1 text-xs">Sastra Klasik</span>
                        <span className="text-[10px] text-mute">Serif buku naskah</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFont("mono")}
                        className={cn(
                          "flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all",
                          settings.font === "mono"
                            ? "border-accent bg-paper ring-2 ring-accent/30 font-semibold"
                            : "border-line bg-paper/50 hover:bg-paper text-ink-soft",
                        )}
                      >
                        <span className="text-base font-mono font-bold">Aa</span>
                        <span className="mt-1 text-xs">Mesin Ketik</span>
                        <span className="text-[10px] text-mute">Monospace retro</span>
                      </button>
                    </div>
                  </div>

                  {/* Accent Colors */}
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <label className="text-xs uppercase tracking-wider font-semibold text-mute">
                        Warna Aksen Penegas
                      </label>
                      <span className="text-[11px] text-mute">
                        Memengaruhi tombol, link, dan garis
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      {ACCENT_COLORS.map((item) => {
                        const isChosen = settings.accent.toLowerCase() === item.color.toLowerCase();
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setAccent(item.color)}
                            title={item.name}
                            className={cn(
                              "relative flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-110 shadow-sm",
                              isChosen ? "ring-2 ring-offset-2 ring-ink" : "",
                            )}
                            style={{ backgroundColor: item.color }}
                          >
                            {isChosen && <Check className="h-4 w-4 text-white stroke-[3]" />}
                          </button>
                        );
                      })}

                      {/* Custom Color Input */}
                      <label
                        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-paper cursor-pointer hover:scale-110 transition-transform shadow-sm"
                        title="Pilih warna custom sendiri"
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

                  {/* Corner Style & Font Size */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Corners */}
                    <div>
                      <label className="text-xs uppercase tracking-wider font-semibold text-mute block mb-2">
                        Bentuk Sudut (Kesan)
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "sharp", label: "Tegas", sub: "Klasik" },
                            { id: "rounded", label: "Lembut", sub: "Santai" },
                            { id: "pill", label: "Bulat", sub: "Kasual" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCorners(opt.id as CornerStyle)}
                            className={cn(
                              "p-2 text-center border text-xs transition-all",
                              opt.id === "sharp" ? "rounded-none" : opt.id === "rounded" ? "rounded-lg" : "rounded-full",
                              settings.corners === opt.id
                                ? "border-accent bg-paper ring-1 ring-accent text-ink font-semibold"
                                : "border-line bg-paper/50 text-mute hover:text-ink",
                            )}
                          >
                            <div>{opt.label}</div>
                            <div className="text-[10px] text-mute">{opt.sub}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Font Size */}
                    <div>
                      <label className="text-xs uppercase tracking-wider font-semibold text-mute block mb-2">
                        Ukuran Teks Baca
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
                              "p-2 text-center rounded-lg border text-xs transition-all",
                              settings.fontSize === opt.id
                                ? "border-accent bg-paper ring-1 ring-accent text-ink font-semibold"
                                : "border-line bg-paper/50 text-mute hover:text-ink",
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Paper Grain Toggle */}
                  <div className="flex items-center justify-between p-3.5 rounded-xl border border-line bg-paper/40">
                    <div>
                      <span className="text-xs font-semibold text-ink block">
                        Tekstur Kertas (Noise Grain)
                      </span>
                      <span className="text-[11px] text-mute">
                        Matikan jika ingin tampilan flat modern yang super bersih.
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
                          "inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow",
                          settings.paperGrain ? "translate-x-6" : "translate-x-1",
                        )}
                      />
                    </button>
                  </div>
                </div>
              )}

              {/* LIVE PREVIEW BOX */}
              <div className="rounded-xl border border-line bg-paper p-4">
                <span className="text-[10px] uppercase tracking-wider text-mute block mb-2 font-semibold">
                  Pratinjau Langsung (Live Preview):
                </span>
                <div className="rounded-lg border border-line/80 bg-paper-soft p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: settings.accent }}
                    />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-mute">
                      Puisi · Cuplikan
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-ink leading-snug">
                    Kata yang{" "}
                    <span style={{ color: settings.accent }} className="italic">
                      tinggal
                    </span>{" "}
                    setelah senja.
                  </h4>
                  <p className="font-serif text-xs leading-relaxed text-ink-soft">
                    Di ujung gang, senja menunda pulang dan bayang-bayang memanjang seperti doa...
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between border-t border-line px-6 py-3.5 bg-paper/50">
              <button
                type="button"
                onClick={resetTheme}
                className="flex items-center gap-1.5 text-xs text-mute hover:text-ink transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset ke Standar</span>
              </button>
              <button
                type="button"
                onClick={closeCustomizer}
                className="rounded-lg bg-accent px-5 py-2 text-xs font-semibold uppercase tracking-wider text-paper-soft shadow hover:opacity-95 active:scale-95 transition-all"
              >
                Terapkan & Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
