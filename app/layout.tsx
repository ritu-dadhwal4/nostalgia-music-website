import type { Metadata, Viewport } from "next";
import {
  Inter,
  Playfair_Display,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "./data/site";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-src",
});

const display = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
  variable: "--font-display-src",
});

const devanagari = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  display: "swap",
  weight: "400",
  variable: "--font-devanagari-src",
});

export const metadata: Metadata = {
  title: `${site.titleHindi} — ${site.name}`,
  description:
    "A ten-song 90s Bollywood radio: one glass player, one street corner, endless memories.",
  openGraph: {
    title: `${site.titleHindi} — ${site.name}`,
    description: "Ten songs from the decade of cassette tapes and long train rides.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d0908",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${devanagari.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
