'use client';

import React from 'react';

// Get WordPress category URLs
function getCategoryUrl(categorySlug: string): string {
  const categoryUrls: { [key: string]: string } = {
    "राजनीति": "https://news.nepalvoices.com/category/politics",
    "समाज": "https://news.nepalvoices.com/category/society",
    "अर्थतन्त्र": "https://news.nepalvoices.com/category/economy",
    "विज्ञान प्रविधि": "https://news.nepalvoices.com/category/technology",
    "कला साहित्य": "https://news.nepalvoices.com/category/arts",
    "खेलकुद": "https://news.nepalvoices.com/category/sports",
    "विश्व": "https://news.nepalvoices.com/category/world",
    "Podcast": "https://news.nepalvoices.com/category/podcast"
  };
  
  return categoryUrls[categorySlug] || `https://news.nepalvoices.com/category/${categorySlug.toLowerCase()}`;
}

interface CategoryButtonProps {
  nepali: string;
  english: string;
  delay?: number;
}

export default function CategoryButton({ 
  nepali, 
  english, 
  delay = 0 
}: CategoryButtonProps) {
  const handleCategoryClick = () => {
    // Open the category page in the same tab
    window.location.href = getCategoryUrl(nepali);
  };

  return (
    <button
      onClick={handleCategoryClick}
      className="text-gray-700 hover:text-[#E93B32] uppercase tracking-wide transition-all duration-300 font-semibold whitespace-nowrap py-2 px-4 relative group bg-transparent border-none cursor-pointer"
      style={{ animationDelay: `${delay}ms` }}
    >
      {english}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E93B32] group-hover:w-full transition-all duration-300"></span>
    </button>
  );
}