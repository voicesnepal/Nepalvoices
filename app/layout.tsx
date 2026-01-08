import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Add Inter font for better compatibility with your page.tsx
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nepal Voices - Trusted News from Nepal",
  description: "Independent journalism and latest news from Nepal",
  keywords: ["Nepal news", "Nepal voices", "news", "Nepal", "Himalayas"],
  authors: [{ name: "Nepal Voices" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased bg-white text-black`}
        suppressHydrationWarning
      >
        <Header/>
        {children}
      </body>
    </html>
  );
}