import React from "react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

// Logo Component
function Logo({ size = "medium" }: { size?: "small" | "medium" | "large" }) {
  const sizeClasses = {
    small: "w-14 h-14",
    medium: "w-18 h-18",
    large: "w-24 h-24",
  };

  return (
    <div className={`${sizeClasses[size]} rounded-3xl flex items-center justify-center shadow-md overflow-hidden border border-black`}>
      <img
        src="/NVLOGO.png"
        alt="Nepal Voices"
        className="w-[110%] h-[110%] object-contain -m-[5%]"
      />
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#000000] to-gray-900 text-white w-full">
      <div className="w-full py-10 md:py-14 max-w-[1920px] mx-auto px-4 md:px-8">
        {/* Newsletter Section */}
        <div className="flex flex-col items-center justify-center w-full mb-14 md:mb-18">
          <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto">
            <h4
              className={`${playfair.className} text-xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-5 text-center`}
            >
              <span className="text-white">Stay Updated with </span>
              <span className="text-[#E93B32]">Nepal Voices</span>
            </h4>

            <p className="text-gray-300 text-sm md:text-base text-center mb-5">
              Get the latest news and insights from Nepal delivered to your inbox.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-5 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#E93B32] focus:ring-2 focus:ring-[#E93B32]/20 transition-all w-full max-w-sm text-center"
              />
              <button className="bg-[#E93B32] text-white px-6 py-3 rounded-lg hover:bg-[#d32a2a] transition-all font-bold shadow-md hover:scale-[1.02] active:scale-[0.98]">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          {/* Quick Links */}
          <div className="flex flex-col items-center">
            <h4 className={`${playfair.className} font-bold mb-6 text-xl md:text-2xl`}>
              Quick Links
            </h4>
            <ul className="space-y-3 text-center">
              {[
                "About Us",
                "Advertise",
                "Privacy Policy",
                "Terms of Service",
                "Accessibility",
                "Contact",
              ].map((link) => (
                <li key={link}>
                  <a
                    href={`/${link.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-gray-300 hover:text-[#E93B32] transition"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand */}
          <div className="flex flex-col items-center mt-10">
            <Logo size="medium" />
            <h3
              className={`${playfair.className} text-2xl md:text-3xl font-bold mt-6`}
            >
              <span className="text-white">Nepal</span>
              <span className="text-[#E93B32]"> Voices</span>
            </h3>
            <p className="text-gray-300">Trusted news from Nepal</p>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center">
            <h4 className={`${playfair.className} font-bold mb-6 text-xl md:text-2xl`}>
              Follow Us
            </h4>
            <div className="flex gap-6 text-gray-300">
              {/* Social icons unchanged */}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-5 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Nepal Voices. All rights reserved.</p>
          <p className="text-xs mt-1">
            Committed to journalistic integrity and truth
          </p>
        </div>
      </div>
    </footer>
  );
}
