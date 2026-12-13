import type { Metadata } from "next";
import { Cormorant_Garamond, Lato, Source_Code_Pro } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { PlausibleAnalytics } from "@/components/PlausibleAnalytics";
import { AnalyticsHints } from "@/components/AnalyticsHints";
import { ThemeProvider, themeInitScript } from "../components/ThemeProvider";
// Validate content on build/startup
import "@/content/validate";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const sourceCode = Source_Code_Pro({
  variable: "--font-source-code",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nagarajan Ravikumar · Portfolio",
  description:
    "Software Engineering Manager, Mobile at 7-Eleven, leading 3 teams and 15+ engineers shipping the 7-Eleven, Speedway, and 7Now apps.",
  metadataBase: new URL("https://nagarajanr.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nagarajan Ravikumar · Portfolio",
    description:
      "Software Engineering Manager, Mobile at 7-Eleven, leading 3 teams and 15+ engineers shipping the 7-Eleven, Speedway, and 7Now apps.",
    url: "https://nagarajanr.com",
    siteName: "Nagarajan Ravikumar · Portfolio",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nagarajan Ravikumar Portfolio preview",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nagarajan Ravikumar · Portfolio",
    description:
      "Software Engineering Manager, Mobile at 7-Eleven, leading 3 teams and 15+ engineers shipping the 7-Eleven, Speedway, and 7Now apps.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <AnalyticsHints />
        {/* Applies the stored theme before first paint (no flash, no hydration mismatch). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${cormorant.variable} ${lato.variable} ${sourceCode.variable} bg-background font-body text-foreground antialiased`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only">
          Skip to main content
        </a>
        <PlausibleAnalytics />
        <Analytics />
        <SpeedInsights />
        <ErrorBoundary>
          <ThemeProvider>
            <main id="main-content">
              {children}
            </main>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
