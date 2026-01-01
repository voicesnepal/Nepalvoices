"use client";

import React from "react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "700", "900"] 
});

// Sandwich Dropdown Menu Component
function SandwichDropdown() {
  const [isOpen, setIsOpen] = React.useState(false);

  const categories = [
    { nepali: "राजनीति", english: "राजनीति", slug: "politics" },
    { nepali: "समाज", english: "समाज", slug: "society" },
    { nepali: "अर्थतन्त्र", english: "अर्थतन्त्र", slug: "economy" },
    { nepali: "विज्ञान प्रविधि", english: "विज्ञान प्रविधि", slug: "technology" },
    { nepali: "कला साहित्य", english: "कला साहित्य", slug: "arts" },
    { nepali: "खेलकुद", english: "खेलकुद", slug: "sports" },
    { nepali: "विश्व", english: "विश्व", slug: "world" },
    { nepali: "Podcast", english: "Podcast", slug: "podcast" }
  ];

  const getCategoryUrl = (categorySlug: string): string => {
    return `https://news.nepalvoices.com/news/category/${categorySlug}/`;
  };

  return (
    <div className="relative group sandwich-dropdown">
      {/* Sandwich Menu Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-4 md:px-10 md:py-7 text-xl md:text-2xl font-semibold text-nepal-black transition-all duration-200 flex items-center gap-3 md:gap-5 rounded-xl hover:bg-clip-text hover:text-transparent hover:bg-linear-to-r hover:from-[#CC0001] hover:to-[#004AAD] hover:bg-gray-50"

      >
        {/* Hamburger Icon */}
        <div className="flex flex-col gap-1.5 md:gap-2.5">
          <div className={`w-6 h-1 md:w-9 md:h-1.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}></div>
          <div className={`w-6 h-1 md:w-9 md:h-1.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-6 h-1 md:w-9 md:h-1.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></div>
        </div>
        <span className="text-lg md:text-2xl tracking-wide">Menu</span>
      </button>
      
      {/* Dropdown Menu */}
      <div className={`absolute top-full left-0 mt-3 ml-2 md:ml-4 w-[calc(100vw-1rem)] md:w-96 lg:w-120 bg-white shadow-2xl border border-gray-200 rounded-2xl transition-all duration-300 z-50 ${
        isOpen ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'
      } md:group-hover:opacity-100 md:group-hover:visible md:group-hover:scale-100`}>
        <div className="py-5">
          {/* Categories Section */}
          <div className="border-b border-gray-200 pb-4">
            <h3 className="px-4 md:px-10 py-4 text-lg md:text-xl font-bold text-nepal-black border-b border-gray-100 mb-2">
              Categories
            </h3>
            {categories.map((category) => (
              <a 
                key={category.english}
                href={getCategoryUrl(category.slug)}
                onClick={() => setIsOpen(false)}
                className="block px-4 md:px-10 py-4 md:py-5 text-base md:text-lg text-nepal-black transition-all duration-200 border-b border-gray-100 last:border-b-0 group/item hover:bg-clip-text hover:text-transparent hover:bg-linear-to-r hover:from-[#CC0001] hover:to-[#004AAD] hover:bg-gray-50"

              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold tracking-wide">{category.english}</span>
                  <svg className="w-5 h-5 md:w-6 md:h-6 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
          
          {/* Subscribe/Login Section */}
          <div className="pt-4">
            <h3 className="px-4 md:px-10 py-4 text-lg md:text-xl font-bold text-nepal-black border-b border-gray-100 mb-2">
              Account
            </h3>
            <div className="px-4 md:px-10 py-5 space-y-4">
              <button 
                onClick={() => setIsOpen(false)}
                className="w-full text-nepal-black border-2 border-nepal-orange transition-all duration-300 font-bold px-4 md:px-8 py-3 md:py-4 text-base md:text-lg rounded-xl text-center tracking-wide hover:scale-[1.02] active:scale-[0.98] hover:bg-clip-text hover:text-transparent hover:bg-linear-to-r hover:from-[#CC0001] hover:to-[#004AAD]"

              >
                Subscribe
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-full bg-nepal-orange text-white px-4 md:px-8 py-3 md:py-4 transition-all duration-300 font-bold text-base md:text-lg rounded-xl text-center tracking-wide hover:scale-[1.02] active:scale-[0.98] hover:text-transparent hover:bg-clip-text hover:bg-linear-to-r hover:from-[#CC0001] hover:to-[#004AAD]"

              >
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// BBC-Style Header Component
export default function Header() {
  return (
    <header className="bg-white border-b-4 border-nepal-orange fixed top-0 left-0 right-0 z-50 shadow-xl w-full">
      {/* Main Header Bar */}
      <div className="bg-white">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="flex items-center justify-between py-4 md:py-7 lg:py-10">
            {/* Left - Sandwich Menu */}
            <div className="flex items-center">
              <SandwichDropdown />
            </div>

            {/* Center - Title Only - Responsive font sizes */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-auto">
              <h1 className={`${playfair.className} text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-center leading-tight tracking-tight`}>
                <span className="text-[#CC0001]">Nepal</span>
                <span className="text-[#004AAD]"> Voices</span>
              </h1>
            </div>

            {/* Right - Date Display - Hidden on mobile */}
            <div className="flex items-center">
              <div className="text-right hidden lg:block">
                <div className="text-lg md:text-xl lg:text-2xl text-gray-700 font-semibold tracking-wide">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long'
                  })}
                </div>
                <div className="text-base md:text-lg lg:text-xl text-gray-600 whitespace-nowrap tracking-wide">
                  {new Date().toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}