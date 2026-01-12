"use client";

import React, { useState } from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import {House, X, Menu, ChevronDown, Facebook, Youtube } from "lucide-react";
import { usePathname } from "next/navigation";
import { Category } from "@/lib/type";
import NepaliDateTime from "./NepaliDateTime";
import Image from "next/image";
import { useMobileMenu } from "./MobileMenuContext"; 
import HeaderAd from "./HeaderAd";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});
const categories: Category[] = [
  { nepali: "समाचार", english: "News", slug: "news" },
  { nepali: "राजनीति", english: "News", slug: "politics" },
  { nepali: "समाज", english: "News", slug: "society" },
  { nepali: "अर्थतन्त्र", english: "अर्थतन्त्र", slug: "economy" },
  { nepali: "विज्ञान प्रविधि", english: "विज्ञान प्रविधि", slug: "technology" },
  { nepali: "कला साहित्य", english: "कला साहित्य", slug: "arts" },
  { nepali: "खेलकुद", english: "खेलकुद", slug: "sports" },
  { nepali: "विश्व", english: "विश्व", slug: "world" },
  { nepali: "Podcast", english: "Podcast", slug: "podcast" },
];

const dropdownCategories: string[] = [
  "news",
  "economy",
  "technology",
  "arts",
  "others",
];
// Sandwich Dropdown Menu Component
function SandwichDropdown() {
  const [isOpen, setIsOpen] = React.useState(false);

  const categories = [
    { nepali: "राजनीति", english: "राजनीति", slug: "politics" },
    { nepali: "समाज", english: "समाज", slug: "society" },
    { nepali: "अर्थतन्त्र", english: "अर्थतन्त्र", slug: "economy" },
    {
      nepali: "विज्ञान प्रविधि",
      english: "विज्ञान प्रविधि",
      slug: "technology",
    },
    { nepali: "कला साहित्य", english: "कला साहित्य", slug: "arts" },
    { nepali: "खेलकुद", english: "खेलकुद", slug: "sports" },
    { nepali: "विश्व", english: "विश्व", slug: "world" },
    { nepali: "Podcast", english: "Podcast", slug: "podcast" },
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
          <div
            className={`w-6 h-1 md:w-9 md:h-1.5 bg-current transition-all duration-300 ${
              isOpen ? "rotate-45 translate-y-2.5" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-1 md:w-9 md:h-1.5 bg-current transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-1 md:w-9 md:h-1.5 bg-current transition-all duration-300 ${
              isOpen ? "-rotate-45 -translate-y-2.5" : ""
            }`}
          ></div>
        </div>
        <span className="text-lg md:text-2xl tracking-wide">Menu</span>
      </button>

      {/* Dropdown Menu */}
      <div
        className={`absolute top-full left-0 mt-3 ml-2 md:ml-4 w-[calc(100vw-1rem)] md:w-96 lg:w-120 bg-white shadow-2xl border border-gray-200 rounded-2xl transition-all duration-300 z-50 ${
          isOpen
            ? "opacity-100 visible scale-100"
            : "opacity-0 invisible scale-95"
        } md:group-hover:opacity-100 md:group-hover:visible md:group-hover:scale-100`}
      >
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
                  <span className="font-semibold tracking-wide">
                    {category.english}
                  </span>
                  <svg
                    className="w-5 h-5 md:w-6 md:h-6 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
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
  const pathname = usePathname() || "";
  const { mobileMenuOpen, setMobileMenuOpen } = useMobileMenu(); // <CHANGE> use context instead of useState
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(
    null
  );

  return (
    <header className="bg-white border-b-4 border-nepal-orange fixed top-0 left-0 right-0 z-50  shadow-xl w-full" 
    style={{ height: "auto" }}

>
      {/* TOP BAR */}
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12  pb-1 relative">
        <div className="flex items-center justify-end gap-3 mb-4">
          <Link
            href={""}
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Facebook size={20} />
          </Link>
          <Link
            href={""}
            className="text-gray-600 hover:text-red-600 transition-colors"
          >
            <Youtube size={20} />
          </Link>
          <Link
            href={""}
            className="text-gray-600 hover:text-black transition-colors"
          >
            X
          </Link>
        </div>

        {/* Logo and Nepali date/time */}

        <div className="flex flex-col gap-1 items-center justify-center">
            <Link href={"/"}><div className="flex items-center ">
              <Image src="/NVLOGO.png" width={50} height={50} alt="Logo" />
              <h1
                className={`${playfair.className} text-3xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight`}
              >
                <span className="text-[#CC0001]">Nepal</span>
                <span className="text-[#004AAD]"> Voices</span>
              </h1>
            </div></Link>
            <NepaliDateTime />
          </div>
          {/* <div className="absolute z-99 top-0 left-[100px]">
          <HeaderAd />
          </div> */}

      </div>
      {/* NAVBAR */}
      <nav className="bg-[#004AAD] sticky top-0 z-50 shadow-md">
        <div className="max-w-[1920px] mx-auto flex items-start lg:items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 py-2">
          {/* Hamburger / X icon */}
          <button
            className="bg-white rounded-full w-10 h-10 flex items-center justify-center lg:hidden shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>

          {/* Desktop / Mobile Menu */}
          <div
            className={`flex flex-col lg:flex-row lg:items-center lg:gap-8 w-full lg:w-auto transition-all duration-300 ${
              mobileMenuOpen
                ? "max-h-[1000px]"
                : "max-h-0 overflow-hidden lg:max-h-full"
            }`}
          >
            {/* Home */}
            <Link
              href="/"
              className={`flex items-center justify-center w-14 h-10 shrink-0 rounded transition mb-2 lg:mb-0 ${
                pathname === "/" ? "bg-[#e3110e]" : ""
              }`}
            >
              <House className="text-white" />
            </Link>

            {/* Categories */}
            <ul className="flex flex-col lg:flex-row items-start lg:items-center gap-2 lg:gap-4 w-full">
              {categories.map((item: Category, index) => {
                const isActive = pathname.includes(item.slug || "");
                const hasDropdown = dropdownCategories.includes(
                  item.slug || ""
                );

                return (
                  <li key={index} className="relative w-full lg:w-auto">
                    {/* Category Link */}
                   <Link href={`/${item.slug}`}>
                   <button
                      // onClick={() => {
                      //   if (mobileDropdownOpen === item.slug) {
                      //     setMobileDropdownOpen(null);
                      //   } else {
                      //     setMobileDropdownOpen(item.slug || null);
                      //   }
                      // }}
                      className={`flex items-center justify-between px-4 py-2 h-10 w-full lg:w-auto font-bold text-md md:text-lg rounded transition
                        ${
                          isActive
                            ? "bg-[#e3110e] text-white"
                            : "text-white hover:bg-red-600"
                        }
                        lg:hover:bg-red-600`}
                    >
                       {item.nepali} {/*{hasDropdown && <ChevronDown size={15} />} */}
                    </button>

                   </Link>
                    {/* {hasDropdown && (
                      <ul className="absolute top-full left-0 mt-2 w-48 bg-white shadow-2xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 hidden lg:block">
                        <li>
                          <Link
                            href="#"
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                          >
                            Dummy 1
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                          >
                            Dummy 2
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                          >
                            Dummy 3
                          </Link>
                        </li>
                      </ul>
                    )}

                   
                    {hasDropdown && mobileDropdownOpen === item.slug && (
                      <ul className="lg:hidden flex flex-col bg-gray-50 rounded-lg mt-1 shadow-inner">
                        <li>
                          <Link
                            href="#"
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                          >
                            Dummy 1
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                          >
                            Dummy 2
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                          >
                            Dummy 3
                          </Link>
                        </li>
                      </ul>
                    )} */}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}