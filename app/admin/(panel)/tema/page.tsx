import type { Metadata } from "next";

import { PageHeader } from "@/components/admin/page-header";
import { ThemeStudio } from "@/components/admin/theme-studio";
import { getSiteTheme } from "@/lib/store";

export const metadata: Metadata = { title: "Tema & Tampilan" };

export default async function AdminThemePage() {
  const initialTheme = await getSiteTheme();

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Personalisasi Tampilan"
        title="Atur tema & suasana website"
        description="Pilih satu tema siap pakai atau ubah warna, font, gaya card, dan navbar secara terpisah. Perubahan yang disimpan menjadi tampilan utama bagi seluruh pengunjung."
      />

      <ThemeStudio initialTheme={initialTheme} />
    </div>
  );
}
