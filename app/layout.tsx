import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Lora } from "next/font/google";
import { site } from "@/lib/site";
import { getSiteTheme } from "@/lib/store";
import { buildThemeInitScript } from "@/lib/theme";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeCustomizer } from "@/components/theme-customizer";
import "./globals.css";

export const dynamic = "force-dynamic";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display-face",
  display: "swap",
});

const serif = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif-face",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Arsip Sastra`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "karya sastra",
    "puisi",
    "cerpen",
    "esai",
    "guru bahasa indonesia",
    "arsip sastra",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: `${site.name} — Arsip Sastra`,
    title: `${site.name} — Arsip Sastra`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Arsip Sastra`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  colorScheme: "light dark",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialTheme = await getSiteTheme();
  const initScript = buildThemeInitScript(initialTheme);

  return (
    <html
      lang="id"
      suppressHydrationWarning
      data-theme={initialTheme.surface || initialTheme.preset}
      data-font={initialTheme.font}
      data-card={initialTheme.cardStyle}
      data-header={initialTheme.headerStyle}
      data-corners={initialTheme.corners}
      data-size={initialTheme.fontSize}
      data-grain={initialTheme.paperGrain ? "true" : "false"}
      style={
        {
          "--theme-accent-custom": initialTheme.accent,
        } as React.CSSProperties
      }
      className={`${display.variable} ${serif.variable} ${sans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider initialTheme={initialTheme}>
          {children}
          <ThemeCustomizer />
        </ThemeProvider>
      </body>
    </html>
  );
}
