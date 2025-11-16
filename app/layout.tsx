import type { Metadata } from "next";
import { IBM_Plex_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"]
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"]
});

export const metadata: Metadata = {
  title: "Tomasz Władysław Barczyk — Light 1",
  description:
    "Global CEO of Light 1 — architecting strategic diversification across technology, automotive, and agritech ecosystems.",
  metadataBase: new URL("https://agentic-412df607.vercel.app"),
  openGraph: {
    type: "website",
    title: "Tomasz Władysław Barczyk — Global CEO of Light 1",
    description:
      "Synergizing operational excellence and future-ready technology for global impact.",
    url: "https://agentic-412df607.vercel.app"
  },
  twitter: {
    card: "summary_large_image",
    title: "Tomasz Władysław Barczyk — Light 1",
    description:
      "Synergizing operational excellence and future-ready technology for global impact."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className={`${plexSans.variable} ${spaceMono.variable}`}>
      <body className="font-sans bg-night text-white antialiased">
        {children}
      </body>
    </html>
  );
}
