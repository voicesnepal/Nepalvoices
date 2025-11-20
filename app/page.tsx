import React from "react";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import BreakingNewsBanner from "./components/BreakingNewsBanner";
import NewsImage from "./components/NewsImage";
import CategoryButton from "./components/CategoryButton";
import FooterCategoryItem from "./components/FooterCategoryItem";

// Fonts - Modern Style
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "700", "900"] 
});
const inter = Inter({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"] 
});

// Post interface
interface Post {
  id: string;
  uri: string | null;
  title: string | null;
  slug: string;
  status: string;
  link: string;
  date: string;
  content: string | null;
  featuredImage?: string | null;
  excerpt?: string | null;
  images?: string[];
}

// Server component - fetch data on server
async function getPosts(page: number = 1): Promise<Post[]> {
  try {
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nepalvoices.com'
      : 'http://localhost:3000';
    
    const apiUrl = `${baseUrl}/api/posts?page=${page}`;
    
    const res = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }
    });
    
    if (!res.ok) {
      return [];
    }
    
    const posts = await res.json();
    
    if (!Array.isArray(posts)) {
      return [];
    }
    
    return posts;
  } catch (error) {
    return [];
  }
}

// Function to decode HTML entities and clean content
function decodeHtmlEntities(text: string | null): string {
  if (!text) return "No preview available.";
  
  const decodedText = text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&rdquo;/g, '"')
    .replace(/&ldquo;/g, '"')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '...');
  
  return decodedText;
}

function getCleanContent(content: string | null): string {
  if (!content) return "No preview available.";
  
  const decodedContent = decodeHtmlEntities(content);
  
  const cleanText = decodedContent
    .replace(/<[^>]*>/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  
  return cleanText.substring(0, 200) + (cleanText.length > 200 ? '...' : '');
}

function getCleanTitle(title: string | null): string {
  if (!title) return "Untitled Post";
  return decodeHtmlEntities(title);
}

// Function to extract multiple images from post content
function extractImagesFromContent(content: string | null): string[] {
  if (!content) return [];
  
  const imageUrls: string[] = [];
  const imgRegex = /<img[^>]+src="([^">]+)"/g;
  let match;
  
  while ((match = imgRegex.exec(content)) !== null) {
    if (match[1] && match[1].startsWith('http')) {
      imageUrls.push(match[1]);
    }
  }
  
  return imageUrls;
}

// Directly opens WordPress posts in same tab
function getPostUrl(post: Post): string {
  if (post.link) return post.link;
  if (post.uri) {
    const cleanUri = post.uri.startsWith('/') ? post.uri.substring(1) : post.uri;
    return `https://news.nepalvoices.com/${cleanUri}`;
  }
  return `https://news.nepalvoices.com/${post.slug}`;
}

// Floating animation wrapper
function FloatingElement({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div 
      className="animate-float"
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Logo Component
function Logo({ size = "medium" }: { size?: "small" | "medium" | "large" }) {
  const sizeClasses = {
    small: "w-12 h-12",
    medium: "w-14 h-14", 
    large: "w-16 h-16"
  };

  return (
    <div className={`${sizeClasses[size]} bg-gray-50 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden`}>
      <img 
        src="/NVLOGO.png"
        alt="Nepal Voices"
        className="w-full h-full object-contain p-1"
      />
    </div>
  );
}

export default async function HomePage() {
  let initialPosts: Post[] = [];
  
  try {
    initialPosts = await getPosts(1);
    
    // Extract multiple images from post content for each post
    initialPosts = initialPosts.map(post => ({
      ...post,
      images: extractImagesFromContent(post.content)
    }));
    
  } catch (error) {
    console.error('Error in HomePage:', error);
  }

  // Categories with Nepali names
  const categories = [
    { nepali: "राजनीति", english: "राजनीति" },
    { nepali: "समाज", english: "समाज" },
    { nepali: "अर्थतन्त्र", english: "अर्थतन्त्र" },
    { nepali: "विज्ञान प्रविधि", english: "विज्ञान प्रविधि" },
    { nepali: "कला साहित्य", english: "कला साहित्य" },
    { nepali: "खेलकुद", english: "खेलकुद" },
    { nepali: "विश्व", english: "विश्व" },
    { nepali: "Podcast", english: "Podcast" }
  ];

  // If no posts, show fallback message
  if (initialPosts.length === 0) {
    return (
      <div className={`${inter.className} min-h-screen bg-white text-[#000000]`}>
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center space-x-3">
                <Logo size="small" />
                <h1 className={`${playfair.className} text-3xl font-black`}>
                  <span className="text-[#000000]">Nepal</span>
                  <span className="text-[#E93B32]"> Voices</span>
                </h1>
              </div>
            </div>
            
            {/* Category Navigation */}
            <nav className="border-t border-gray-100 py-3">
              <div className="flex justify-center">
                <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
                  {categories.map((category, index) => (
                    <CategoryButton
                      key={category.english}
                      nepali={category.nepali}
                      english={category.english}
                      delay={300 + index * 100}
                    />
                  ))}
                </div>
              </div>
            </nav>
          </div>
        </div>
        
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center animate-fade-in-up">
            <h1 className={`${playfair.className} text-4xl font-bold mb-4`}>
              <span className="text-[#000000]">Nepal</span>
              <span className="text-[#E93B32]"> Voices</span>
            </h1>
            <p className="text-gray-600">Unable to load news content. Please check the console for errors.</p>
          </div>
        </div>
      </div>
    );
  }

  // Get posts for different sections
  const featuredPost = initialPosts[0];
  const secondaryPosts = initialPosts.slice(1, 4);
  const trendingPosts = initialPosts.slice(4, 8);
  const latestPosts = initialPosts.slice(8);

  return (
    <div className={`${inter.className} min-h-screen bg-white text-[#000000] overflow-x-hidden`}>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#E93B32]/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#000000]/5 rounded-full blur-3xl animate-pulse-slower"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#E93B32]/3 rounded-full blur-3xl animate-pulse-medium"></div>
      </div>

      {/* Top Navigation Bar - Modern Style */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 transition-all duration-300 hover:bg-white/95">
        <div className="max-w-7xl mx-auto px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-4">
            {/* Left - Date */}
            <div className="text-sm text-gray-600 animate-fade-in">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>

            {/* Center - Logo & Title */}
            <FloatingElement delay={200}>
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                  <Logo size="medium" />
                </div>
                <h1 className={`${playfair.className} text-4xl font-black group-hover:scale-105 transition-transform duration-300`}>
                  <span className="text-[#000000]">Nepal</span>
                  <span className="text-[#E93B32]"> Voices</span>
                </h1>
              </div>
            </FloatingElement>

            {/* Right - Auth */}
            <div className="flex items-center space-x-4 animate-fade-in">
              <button className="text-[#000000] hover:text-[#E93B32] transition-all duration-300 text-sm font-medium hover:scale-105">
                Subscribe
              </button>
              <button className="bg-gradient-to-r from-[#E93B32] to-[#ff6b6b] text-white px-6 py-2 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm font-medium shadow-md">
                Login
              </button>
            </div>
          </div>

          {/* Main Navigation with Category Buttons */}
          <nav className="border-t border-gray-100 py-3">
            <div className="flex justify-center">
              <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
                {categories.map((category, index) => (
                  <FloatingElement key={category.english} delay={300 + index * 100}>
                    <CategoryButton
                      nepali={category.nepali}
                      english={category.english}
                    />
                  </FloatingElement>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Rest of your page content remains exactly the same until the footer... */}

      {/* Footer - Modern Style */}
      <footer className="bg-gradient-to-br from-[#000000] to-gray-900 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#E93B32] rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E93B32] rounded-full blur-3xl animate-pulse-slower"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          {/* Newsletter Subscription */}
          <FloatingElement delay={1000}>
            <div className="border-b border-gray-700 pb-12 mb-12">
              <div className="max-w-2xl mx-auto text-center">
                <h4 className={`${playfair.className} text-3xl font-bold mb-4`}>
                  <span className="text-white">Stay Updated with </span>
                  <span className="text-[#E93B32]">Nepal Voices</span>
                </h4>
                <p className="text-gray-300 mb-6 text-lg">
                  Get the latest news and insights from Nepal delivered to your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-grow px-6 py-4 bg-white/10 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-[#E93B32] transition-all duration-300 backdrop-blur-sm"
                  />
                  <button className="bg-gradient-to-r from-[#E93B32] to-[#ff6b6b] text-white px-8 py-4 rounded-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold whitespace-nowrap shadow-lg">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </FloatingElement>

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <FloatingElement delay={1100}>
                <div className="flex items-center space-x-4 mb-6">
                  <Logo size="small" />
                  <h3 className={`${playfair.className} text-2xl font-bold`}>
                    <span className="text-white">Nepal</span>
                    <span className="text-[#E93B32]"> Voices</span>
                  </h3>
                </div>
                <p className="text-gray-300 mb-6 max-w-md text-lg leading-relaxed">
                  Trusted news from the heart of the Himalayas. Delivering accurate, timely coverage of Nepal and the world.
                </p>
                <div className="flex space-x-4">
                  {['Facebook', 'Twitter', 'Instagram', 'YouTube'].map((social, index) => (
                    <a 
                      key={social}
                      href="#" 
                      className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#E93B32] hover:scale-110 transition-all duration-300 backdrop-blur-sm"
                      style={{ animationDelay: `${1200 + index * 100}ms` }}
                    >
                      <span className="text-white font-semibold text-sm">{social[0]}</span>
                    </a>
                  ))}
                </div>
              </FloatingElement>
            </div>

            {/* Quick Links */}
            <div>
              <FloatingElement delay={1300}>
                <h4 className={`${playfair.className} font-semibold mb-6 text-xl text-white`}>
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  {['About Us', 'Contact', 'Advertise', 'Careers', 'Privacy Policy'].map((link, index) => (
                    <li key={link}>
                      <a 
                        href={`/${link.toLowerCase().replace(' ', '-')}`} 
                        className="text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 block py-1"
                        style={{ animationDelay: `${1400 + index * 100}ms` }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </FloatingElement>
            </div>

            {/* Categories */}
            <div>
              <FloatingElement delay={1500}>
                <h4 className={`${playfair.className} font-semibold mb-6 text-xl text-white`}>
                  Categories
                </h4>
                <ul className="space-y-3">
                  {categories.slice(0, 6).map((category, index) => (
                    <FooterCategoryItem
                      key={category.english}
                      nepali={category.nepali}
                      english={category.english}
                      delay={1600 + index * 100}
                    />
                  ))}
                </ul>
              </FloatingElement>
            </div>
          </div>

          {/* Bottom Footer */}
          <FloatingElement delay={1700}>
            <div className="border-t border-gray-700 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="text-gray-400 text-sm mb-4 md:mb-0">
                  © {new Date().getFullYear()} Nepal Voices. All rights reserved.
                </div>
                <div className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm">
                  {['Terms', 'Privacy', 'Sitemap', 'Accessibility'].map((item, index) => (
                    <a 
                      key={item}
                      href={`/${item.toLowerCase()}`} 
                      className="hover:text-white transition-colors duration-300"
                      style={{ animationDelay: `${1800 + index * 100}ms` }}
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
              <div className="text-center mt-6">
                <p className="text-gray-500 text-sm">
                  Proudly serving Nepal and the global community with trusted journalism.
                </p>
              </div>
            </div>
          </FloatingElement>
        </div>
      </footer>
    </div>
  );
}