"use client";

import { useEffect, useState } from "react";
import SummaryLogo from "./SummaryLogo";

export default function SummaryButton() {
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setShowLabel(true);
    }, 5000);

    const hideTimer = setTimeout(() => {
      setShowLabel(false);
    }, 7000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="fixed bottom-3 right-2 sm:bottom-10 sm:right-12 z-50">
      <div
        className={`flex items-center overflow-hidden rounded-full shadow-lg transition-all duration-300 ease-out
          ${showLabel ? "w-[200px]" : "w-[52px]"}
          bg-linear-to-r from-[#CC0001] to-[#004AAD]
        `}
      >
        {/* Icon */}
        <button
          aria-label="Summarize news"
          className="h-[52px] w-[52px] flex items-center justify-center shrink-0"
        >
          <SummaryLogo />
        </button>

        {/* Expanding label */}
        <span
          className={`whitespace-nowrap text-white text-sm font-medium transition-opacity duration-200
            ${showLabel ? "opacity-100 ml-2 pr-4" : "opacity-0"}
          `}
        >
          Summarize News
        </span>
      </div>
    </div>
  );
}
