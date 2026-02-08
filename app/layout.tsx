import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Root Layout Metadata
 * SEO configuration for the entire application
 * Includes Open Graph and Twitter Card metadata for social sharing
 */
export const metadata: Metadata = {
  title: {
    default: "In the Hood - Hyperlocal Neighborhood Marketplace",
    template: "%s | In the Hood",
  },
  description: "Connect with your community. Buy, sell, and trade locally. Real-time auctions, social feeds, and HoodCoins rewards.",
  keywords: ["marketplace", "neighborhood", "local", "community", "auctions", "social", "hyperlocal"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://in-the-hood-2.lindy.site",
    siteName: "In the Hood",
    title: "In the Hood - Hyperlocal Neighborhood Marketplace",
    description: "Connect with your community. Buy, sell, and trade locally. Real-time auctions, social feeds, and HoodCoins rewards.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "In the Hood - Hyperlocal Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "In the Hood",
    description: "Hyperlocal neighborhood marketplace with real-time auctions",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logos/app-icon.png",
  },
};

/**
 * Root Layout Component
 * Wraps entire application with:
 * - Theme provider for dark mode support
 * - Header navigation component
 * - Footer component
 * - Global styling and fonts
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Structured data for search engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "In the Hood",
              url: "https://in-the-hood-2.lindy.site",
              logo: "https://in-the-hood-2.lindy.site/images/logos/logo-primary.png",
              description: "Hyperlocal neighborhood marketplace connecting communities through real-time auctions and social commerce",
              sameAs: [
                "https://twitter.com/inthehood",
                "https://instagram.com/inthehood",
              ],
            }),
          }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} antialiased bg-[#0A0A0A] text-white`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {/* Header with navigation and logo */}
          <Header />
          
          {/* Main content area */}
          <main className="min-h-screen">
            {children}
          </main>
          
          {/* Footer with links and copyright */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
