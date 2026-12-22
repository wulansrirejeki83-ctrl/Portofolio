"use client";

import { useActionState, useEffect, useState } from "react";
import {
  Check,
  ExternalLink,
  LoaderCircle,
  Palette,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { saveThemeAction } from "@/app/admin/actions";
import { Notice } from "@/components/admin/notice";
import { useTheme } from "@/components/theme-provider";
import { initialActionState } from "@/lib/action-state";
import {
  ACCENT_COLORS,
  DEFAULT_THEME_SETTINGS,
  THEME_PRESETS,
  type CardStyle,
  type CornerStyle,
  type FontFamily,
  type FontSize,
  type HeaderStyle,
  type ThemePreset,
  type ThemeSettings,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

interface ThemeStudioProps {
  initialTheme: ThemeSettings;
}

export function ThemeStudio({ initialTheme }: ThemeStudioProps) {
  const { applyPreviewSettings, syncServerDefaults } = useTheme();
  const [draft, setDraft] = useState<ThemeSettings>(initialTheme);
  const [state, formAction, isPending] = useActionState(
    saveThemeAction,
    initialActionState,
  );

  // Terapkan pratinjau langsung ke halaman saat admin memilih opsi
  useEffect(() => {
    applyPreviewSettings(draft);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft]);

  // Sinkronkan state tema global ketika server action berhasil menyimpan
  useEffect(() => {
    if (state.status === "success") {
      syncServerDefaults(draft);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status]);

  function selectPreset(key: ThemePreset) {
    const p = THEME_PRESETS[key];
    if (!p) return;
    setDraft((prev) => ({
      ...prev,
      preset: key,
      surface: key,
      accent: p.defaultAccent,
      font: p.defaultFont,
      cardStyle: p.defaultCardStyle,
      headerStyle: p.defaultHeaderStyle,
      corners: p.defaultCorners,
      paperGrain: p.defaultPaperGrain,
    }));
  }

  return (
    <form action={formAction} className="space-y-8">
      <input type="hidden" name="themePayload" value={JSON.stringify(draft)} />

      {state.status === "error" && state.message && (
        <Notice tone="error">{state.message}</Notice>
      )}
      {state.status === "success" && state.message && (
        <Notice tone="success">{state.message}</Notice>
      )}

      {/* Bagian 1: Pilihan Tema Keseluruhan */}
      <section className="border border-line bg-paper-soft p-6 sm:p-7 theme-rounded space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
              Langkah Cepat (Keseluruhan)
            </p>
            <h2 className="mt-1 font-display text-2xl text-ink">
              8 Pilihan Suasana Siap Pakai
            </h2>
            <p className="mt-1 font-serif text-sm text-mute">
              Klik salah satu tema di bawah untuk mengganti seluruh nuansa website, lalu
              sesuaikan komponen tertentu di bagian bawah jika diinginkan.
            </p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 border border-line px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] text-ink-soft transition-colors hover:border-accent hover:text-accent theme-btn"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Lihat Situs Publik
          </Link>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => {
            const preset = THEME_PRESETS[key];
            const isSelected = draft.surface === key && draft.preset === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => selectPreset(key)}
                className={cn(
                  "relative flex flex-col items-start rounded-xl border p-4 text-left transition-all",
                  isSelected
                    ? "border-accent bg-paper ring-2 ring-accent/30 shadow-md"
                    : "border-line bg-paper/50 hover:border-line-strong hover:bg-paper",
                )}
              >
                {key === "modern" && (
                  <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-accent">
                    <Sparkles className="h-2.5 w-2.5" />
                    Santai &amp; Tidak Kaku
                  </span>
                )}

                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-display text-lg font-semibold text-ink">
                    {preset.name}
                  </span>
                  {isSelected && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  )}
                </div>

                <span className="mt-0.5 text-[11px] font-medium text-accent">
                  {preset.tagline}
                </span>

                {/* Mini Color Swatch Bar */}
                <div className="mt-3 flex w-full items-center gap-1.5">
                  <span
                    className="h-4 flex-1 rounded border border-black/10"
                    style={{ backgroundColor: preset.paper }}
                    title="Latar"
                  />
                  <span
                    className="h-4 flex-1 rounded border border-black/10"
                    style={{ backgroundColor: preset.paperSoft }}
                    title="Permukaan Card"
                  />
                  <span
                    className="h-4 flex-1 rounded"
                    style={{ backgroundColor: preset.defaultAccent }}
                    title="Warna Aksen"
                  />
                  <span
                    className="h-4 flex-1 rounded"
                    style={{ backgroundColor: preset.ink }}
                    title="Teks"
                  />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-mute">
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bagian 2: Kustomisasi Terpisah (Per Komponen) */}
      <section className="border border-line bg-paper-soft p-6 sm:p-7 theme-rounded space-y-7">
        <div className="border-b border-line pb-4">
          <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
            Kustomisasi Terpisah (Per Komponen)
          </p>
          <h2 className="mt-1 font-display text-2xl text-ink">
            Atur Warna, Font, Card, dan Header Secara Mandiri
          </h2>
          <p className="mt-1 font-serif text-sm text-mute">
            Ingin mengubah warna aksen saja, font saja, atau bentuk card saja? Atur bebas di
            sini tanpa merubah bagian lainnya.
          </p>
        </div>

        {/* 1. Pilihan Banyak Warna Aksen */}
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              1. Pilihan Warna Aksen ({ACCENT_COLORS.length} Warna + Bebas)
            </label>
            <span className="font-mono text-xs text-mute">{draft.accent}</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
            {ACCENT_COLORS.map((item) => {
              const active =
                draft.accent.toLowerCase() === item.color.toLowerCase();
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, accent: item.color }))}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all",
                    active
                      ? "border-accent bg-paper ring-2 ring-accent/30 font-semibold"
                      : "border-line bg-paper/40 hover:border-line-strong hover:bg-paper",
                  )}
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full shadow-sm"
                    style={{ backgroundColor: item.color }}
                  >
                    {active && <Check className="h-3.5 w-3.5 stroke-[3] text-white" />}
                  </span>
                  <span className="truncate text-xs text-ink">{item.name}</span>
                </button>
              );
            })}

            {/* Custom Color Picker */}
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-dashed border-line-strong bg-paper/40 p-2.5 transition-all hover:border-accent hover:bg-paper">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line bg-paper-soft"
                style={{ backgroundColor: draft.accent }}
              >
                <Palette className="h-3.5 w-3.5 text-white mix-blend-difference" />
              </span>
              <span className="text-xs font-medium text-ink">Pilih Bebas</span>
              <input
                type="color"
                value={draft.accent}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, accent: e.target.value }))
                }
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {/* 2. Warna Latar / Kertas Terpisah */}
        <div>
          <label className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
            2. Warna Latar Halaman Saja (Surface)
          </label>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-8">
            {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => {
              const p = THEME_PRESETS[key];
              const active = draft.surface === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, surface: key }))}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center transition-all",
                    active
                      ? "border-accent bg-paper ring-2 ring-accent/30 font-semibold"
                      : "border-line bg-paper/40 hover:border-line-strong",
                  )}
                >
                  <span
                    className="h-7 w-7 rounded-full border border-black/15 shadow-sm"
                    style={{ backgroundColor: p.paper }}
                  />
                  <span className="text-[11px] text-ink">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Gaya Huruf (Font) */}
        <div>
          <label className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
            3. Gaya Huruf Saja (Tipografi)
          </label>
          <div className="grid gap-3 sm:grid-cols-4">
            {(
              [
                {
                  id: "sans",
                  title: "Modern Santai",
                  desc: "Bersih & kasual (Inter)",
                  sampleClass: "font-sans",
                },
                {
                  id: "hybrid",
                  title: "Editorial Kasual",
                  desc: "Judul sastra, isi modern",
                  sampleClass: "font-serif italic",
                },
                {
                  id: "serif",
                  title: "Sastra Klasik",
                  desc: "Nuansa buku & puisi",
                  sampleClass: "font-serif",
                },
                {
                  id: "mono",
                  title: "Mesin Ketik",
                  desc: "Gaya naskah indie retro",
                  sampleClass: "font-mono",
                },
              ] as const
            ).map((opt) => {
              const active = draft.font === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({ ...prev, font: opt.id as FontFamily }))
                  }
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-3.5 text-left transition-all",
                    active
                      ? "border-accent bg-paper ring-2 ring-accent/30"
                      : "border-line bg-paper/40 hover:border-line-strong",
                  )}
                >
                  <span className={cn("text-xl font-bold text-ink", opt.sampleClass)}>
                    Aa Bb Cc
                  </span>
                  <span className="mt-1.5 text-xs font-semibold text-ink">
                    {opt.title}
                  </span>
                  <span className="text-[11px] text-mute">{opt.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Gaya Card & 5. Gaya Navbar */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              4. Gaya Card Karya Saja
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {(
                [
                  { id: "minimal", title: "Minimalis", desc: "Tanpa bingkai/bayangan" },
                  { id: "bordered", title: "Bingkai Halus", desc: "Garis rapi di sekeliling" },
                  { id: "elevated", title: "Bayangan Lembut", desc: "Efek mengambang modern" },
                  { id: "tinted", title: "Latar Lembut", desc: "Permukaan berwarna halus" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({ ...prev, cardStyle: opt.id as CardStyle }))
                  }
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    draft.cardStyle === opt.id
                      ? "border-accent bg-paper ring-2 ring-accent/30"
                      : "border-line bg-paper/40 hover:border-line-strong",
                  )}
                >
                  <div className="text-xs font-semibold text-ink">{opt.title}</div>
                  <div className="mt-0.5 text-[11px] text-mute">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              5. Gaya Header / Navbar Atas
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  { id: "classic", title: "Penuh", desc: "Menempel penuh" },
                  { id: "floating", title: "Melayang", desc: "Kotak melayang santai" },
                  { id: "minimal", title: "Polos", desc: "Tanpa garis batas" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({ ...prev, headerStyle: opt.id as HeaderStyle }))
                  }
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    draft.headerStyle === opt.id
                      ? "border-accent bg-paper ring-2 ring-accent/30"
                      : "border-line bg-paper/40 hover:border-line-strong",
                  )}
                >
                  <div className="text-xs font-semibold text-ink">{opt.title}</div>
                  <div className="mt-0.5 text-[11px] text-mute">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 6. Bentuk Sudut, 7. Ukuran Teks, 8. Tekstur Kertas */}
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <label className="mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              6. Bentuk Sudut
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
                  onClick={() =>
                    setDraft((prev) => ({ ...prev, corners: opt.id as CornerStyle }))
                  }
                  className={cn(
                    "border p-2.5 text-center text-xs transition-all",
                    opt.id === "sharp"
                      ? "rounded-none"
                      : opt.id === "rounded"
                        ? "rounded-lg"
                        : "rounded-full",
                    draft.corners === opt.id
                      ? "border-accent bg-paper font-semibold text-ink ring-2 ring-accent/30"
                      : "border-line bg-paper/40 text-mute hover:text-ink",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              7. Ukuran Huruf Baca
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
                  onClick={() =>
                    setDraft((prev) => ({ ...prev, fontSize: opt.id as FontSize }))
                  }
                  className={cn(
                    "rounded-lg border p-2.5 text-center text-xs transition-all",
                    draft.fontSize === opt.id
                      ? "border-accent bg-paper font-semibold text-ink ring-2 ring-accent/30"
                      : "border-line bg-paper/40 text-mute hover:text-ink",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              8. Tekstur Kertas
            </label>
            <button
              type="button"
              onClick={() =>
                setDraft((prev) => ({ ...prev, paperGrain: !prev.paperGrain }))
              }
              className="flex w-full items-center justify-between rounded-xl border border-line bg-paper/40 px-3.5 py-2.5 text-left transition-all hover:border-line-strong"
            >
              <span className="text-xs font-medium text-ink">
                {draft.paperGrain ? "Aktif (Bertekstur)" : "Mati (Bersih Flat)"}
              </span>
              <span
                className={cn(
                  "relative inline-flex h-5 w-9 items-center rounded-full transition-colors",
                  draft.paperGrain ? "bg-accent" : "bg-line-strong",
                )}
              >
                <span
                  className={cn(
                    "inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform",
                    draft.paperGrain ? "translate-x-4.5" : "translate-x-1",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Bagian 3: Live Preview */}
      <section className="border border-line bg-paper p-6 sm:p-7 theme-rounded space-y-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-mute">
          Pratinjau Langsung Komponen
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Preview Hero + Tombol */}
          <div className="space-y-4 border border-line bg-paper-soft p-5 theme-rounded">
            <p className="text-[10px] uppercase tracking-[0.24em] text-mute">
              Cuplikan Beranda
            </p>
            <h3 className="font-display text-3xl leading-tight text-ink">
              Kata yang{" "}
              <em className="italic" style={{ color: draft.accent }}>
                tinggal
              </em>{" "}
              setelah senja.
            </h3>
            <p className="font-serif text-sm leading-relaxed text-ink-soft">
              Kumpulan puisi, cerpen, dan esai yang ditulis dari ruang kelas dan
              perjalanan pulang.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <span
                className="theme-btn inline-flex items-center px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-paper-soft"
                style={{ backgroundColor: draft.accent }}
              >
                Jelajahi Karya
              </span>
              <span className="theme-btn inline-flex items-center border border-line-strong px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-ink">
                Tentang Penulis
              </span>
            </div>
          </div>

          {/* Preview Card Karya */}
          <div className="theme-card space-y-2.5">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-mute">
              <span style={{ color: draft.accent }}>Puisi</span>
              <span className="h-px w-5 bg-line-strong" />
              <span>18 Oktober 2026</span>
            </div>
            <h4 className="font-display text-2xl leading-tight text-ink">
              Jejak yang Tertinggal
            </h4>
            <p className="font-serif text-sm leading-relaxed text-ink-soft">
              Tentang langkah yang berhenti di depan rumah yang sudah lama
              ditinggalkan...
            </p>
            <div className="border-t border-line/70 pt-3 text-[10px] uppercase tracking-[0.2em]">
              <span style={{ color: draft.accent }}>Baca karya →</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tombol Aksi */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <button
          type="button"
          onClick={() => setDraft(DEFAULT_THEME_SETTINGS)}
          className="inline-flex items-center gap-2 border border-line px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-colors hover:border-ink hover:text-ink theme-btn"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Kembalikan ke Modern Santai
        </button>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2.5 bg-accent px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper-soft shadow-md transition-all hover:opacity-95 disabled:opacity-60 theme-btn"
        >
          {isPending ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Menyimpan Tema...
            </>
          ) : (
            <>
              <Check className="h-4 w-4" />
              Simpan sebagai Tema Utama Website
            </>
          )}
        </button>
      </div>
    </form>
  );
}
