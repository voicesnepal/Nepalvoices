import React from "react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "700", "900"] 
});

// Logo Component
function Logo({ size = "medium" }: { size?: "small" | "medium" | "large" }) {
  const sizeClasses = {
    small: "w-14 h-14",
    medium: "w-18 h-18", 
    large: "w-24 h-24"
  };

  return (
    <div className={`${sizeClasses[size]} rounded-3xl flex items-center shadow-md overflow-hidden border border-black`}>
      <img 
        src="/NVLOGO.png"
        alt="Nepal Voices"
        className="w-full h-full object-contain p-1"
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
            <h4 className={`${playfair.className} text-xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-5 text-center leading-tight w-full`}>
              <span className="text-white">Stay Updated with </span>
              <span className="text-[#E93B32]">Nepal Voices</span>
            </h4>
            
            <div className="w-full text-center mb-4 md:mb-5">
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                Get the latest news and insights from Nepal delivered to your inbox.
              </p>
            </div>
            
            <div className="w-full">
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full justify-center items-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 md:px-5 py-2.5 md:py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#E93B32] focus:ring-2 focus:ring-[#E93B32]/20 transition-all duration-300 text-sm md:text-base w-full max-w-sm text-center"
                />
                <button className="bg-[#E93B32] text-white px-4 md:px-6 py-2.5 md:py-3 rounded-lg hover:bg-[#d32a2a] transition-all duration-300 font-bold whitespace-nowrap shadow-md text-sm md:text-base hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto min-w-[110px]">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Top Section - Three Columns Layout - All Centered */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-14 md:mb-20 w-full">
          {/* Quick Links - Centered */}
          <div className="flex flex-col items-center justify-center">
            <h4 className={`${playfair.className} font-bold mb-6 text-white text-xl md:text-2xl text-center`}>
              Quick Links
            </h4>
            <ul className="space-y-3 text-center">
              {['About Us', 'Advertise', 'Privacy Policy', 'Terms of Service', 'Accessibility', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`/${link.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="text-gray-300 hover:text-white transition-all duration-300 block py-1.5 text-base md:text-lg hover:text-[#E93B32]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nepal Voices Brand Section - Centered */}
          <div className="flex flex-col items-center justify-center">
            <Logo size="medium" />
            <div className="mt-6 text-center">
              <h3 className={`${playfair.className} text-2xl md:text-3xl font-bold mb-2`}>
                <span className="text-white">Nepal</span>
                <span className="text-[#E93B32]"> Voices</span>
              </h3>
              <p className="text-gray-300 text-base">
                Trusted news from Nepal
              </p>
            </div>
          </div>

          {/* Social Media Section - Centered */}
          <div className="flex flex-col items-center justify-center">
            <h4 className={`${playfair.className} font-bold mb-6 text-white text-xl md:text-2xl text-center`}>
              Follow Us
            </h4>
            <div className="flex space-x-4 md:space-x-6 mb-6 justify-center">
              {/* Facebook */}
              <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-110">
                <svg className="w-7 h-7 md:w-8 md:h-8" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z" clipRule="evenodd"/>
                </svg>
                <span className="sr-only">Facebook page</span>
              </a>
              
              {/* Instagram */}
              <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-110">
                <svg className="w-7 h-7 md:w-8 md:h-8" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" clipRule="evenodd"/>
                </svg>
                <span className="sr-only">Instagram page</span>
              </a>
              
              {/* Twitter/X */}
              <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-110">
                <svg className="w-7 h-7 md:w-8 md:h-8" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.795 10.533 20.68 2h-3.073l-5.255 6.517L7.69 2H1l7.806 10.91L1.47 22h3.074l5.705-7.07L15.31 22H22l-8.205-11.467Zm-2.38 2.95L9.97 11.464 4.36 3.627h2.31l4.528 6.317 1.443 2.02 6.018 8.409h-2.31l-4.934-6.89Z"/>
                </svg>
                <span className="sr-only">Twitter page</span>
              </a>
              
              {/* YouTube */}
              <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-110">
                <svg className="w-7 h-7 md:w-8 md:h-8" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M21.7 8.037a4.26 4.26 0 0 0-.789-1.964 2.84 2.84 0 0 0-1.984-.839c-2.767-.2-6.926-.2-6.926-.2s-4.157 0-6.928.2a2.836 2.836 0 0 0-1.983.839 4.225 4.225 0 0 0-.79 1.965 30.146 30.146 0 0 0-.2 3.206v1.5a30.12 30.12 0 0 0 .2 3.206c.094.712.364 1.39.784 1.972.604.536 1.38.837 2.187.848 1.583.15 6.731.2 6.731.2s4.161 0 6.928-.2a2.844 2.844 0 0 0 1.985-.84 4.27 4.27 0 0 0 .787-1.965 30.12 30.12 0 0 0 .2-3.206v-1.516a30.672 30.672 0 0 0-.202-3.206Zm-11.692 6.554v-5.62l5.4 2.819-5.4 2.801Z" clipRule="evenodd"/>
                </svg>
                <span className="sr-only">YouTube channel</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-5 w-full">
          <div className="text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Nepal Voices. All rights reserved.</p>
            <p className="mt-1 text-xs">Committed to journalistic integrity and truth</p>
          </div>
        </div>
      </div>
    </footer>
  );
}