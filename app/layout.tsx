import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import SummaryLogo from "./components/SummaryLogo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
        {children}

        {/* Summary Button*/}
        <div className="fixed bottom-3 right-4         sm:bottom-10 sm:right-12 z-50 group">
          <button className="h-[52px] w-[52px] rounded-full bg-linear-to-r from-[#CC0001] to-[#004AAD] flex items-center justify-center shadow-lg cursor-pointer">
            <SummaryLogo />
          </button>

          <span className="absolute bottom-[-30px] left-1/2 transform -translate-x-1/2 w-max px-[5px] py-[5px] bg-black text-white text-lg rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            Summarize News
          </span>
        </div>

      </body>
    </html>
  );
}
