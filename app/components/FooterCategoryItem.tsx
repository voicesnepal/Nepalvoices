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

interface FooterCategoryItemProps {
  nepali: string;
  english: string;
  delay?: number;
}

export default function FooterCategoryItem({ 
  nepali, 
  english, 
  delay = 0 
}: FooterCategoryItemProps) {
  const handleCategoryClick = () => {
    // Open the category page in the same tab
    window.location.href = getCategoryUrl(nepali);
  };

  return (
    <li>
      <button
        onClick={handleCategoryClick}
        className="text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 block py-1 bg-transparent border-none text-left cursor-pointer w-full"
        style={{ animationDelay: `${delay}ms` }}
      >
        {english}
      </button>
    </li>
  );
}