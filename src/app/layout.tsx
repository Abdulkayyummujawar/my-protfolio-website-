import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Abdulkayyum D. Mujawar — AI Engineer & Co-founder";
const description =
  "The personal portfolio of Abdulkayyum D. Mujawar — AI Engineer, co-founder and Chief AI Officer at BitBoundPay. AI agents, automation, software and hardware projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Abdulkayyum D. Mujawar",
  },
  description,
  applicationName: "Abdulkayyum D. Mujawar",
  authors: [{ name: "Abdulkayyum D. Mujawar" }],
  creator: "Abdulkayyum D. Mujawar",
  keywords: [
    "Abdulkayyum Mujawar",
    "AI Engineer",
    "BitBoundPay",
    "AI agents",
    "agentic AI",
    "prompt engineering",
    "portfolio",
    "AITM Belagavi",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Abdulkayyum D. Mujawar",
    title,
    description,
    images: [
      {
        url: "/backgrounds/home-rooftop-dusk.webp",
        width: 1600,
        height: 864,
        alt: "The portfolio of Abdulkayyum D. Mujawar, set against an illustrated sunset city.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/backgrounds/home-rooftop-dusk.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B100E",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${plexMono.variable} font-body bg-void text-cream h-full antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
