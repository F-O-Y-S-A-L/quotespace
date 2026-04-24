import { ReactNode } from 'react';
import '../index.css';
import { ThemeProvider } from '../context/ThemeContext';
import { QuoteProvider } from '../context/QuoteContext';

// src/app/layout.tsx বা metadata.ts এ ব্যবহার করো
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotespace - Inspiring Quotes Collection",
  description:
    "Discover and share inspiring quotes on life, motivation, design, and technology. Curated for thinkers and dreamers.",
  metadataBase: new URL("https://quotespace-sigma.vercel.app/"),
  icons: {
    icon: "/quote-svgrepo-com.svg",
  },
  openGraph: {
    title: "Quotespace - Inspiring Quotes Collection",
    description:
      "A modern platform to explore, favorite, and share quotes across categories like Motivation, Tech, Life, and Design.",
    url: "https://quotespace-sigma.vercel.app/",
    siteName: "Quotespace",
    images: [
      {
        url: "/quotespace.jpg",
        width: 1200,
        height: 630,
        alt: "Quotespace Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quotespace - Inspiring Quotes Collection",
    description:
      "Browse and share quotes that inspire creativity, motivation, and wisdom.",
    images: ["/quotespace.jpg"],
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <QuoteProvider>
            {children}
          </QuoteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
