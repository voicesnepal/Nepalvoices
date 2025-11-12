import React from "react";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import BreakingNewsBanner from "./components/BreakingNewsBanner";

// Fonts - NYT Style (Load on server)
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
}

// Server component - fetch data on server
async function getPosts(page: number = 1): Promise<Post[]> {
  try {
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nepalvoices.com/'
      : 'http://localhost:3000';
    
    const res = await fetch(`${baseUrl}/api/posts?page=${page}`, {
      next: { revalidate: 60 }
    });
    
    if (!res.ok) {
      console.error(`Failed to fetch posts: ${res.status} ${res.statusText}`);
      return [];
    }
    
    const posts = await res.json();
    console.log(`Fetched ${posts.length} posts`); // Debug log
    return posts;
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

// Red & Orange gradient backgrounds for cards with navy accents
const gradients = [
  "bg-gradient-to-r from-red-500 to-orange-500",
  "bg-gradient-to-r from-red-600 to-orange-400",
  "bg-gradient-to-r from-blue-900 to-red-500",
  "bg-gradient-to-r from-red-500 to-orange-400",
  "bg-gradient-to-r from-red-600 to-orange-500",
  "bg-gradient-to-r from-blue-800 to-orange-500",
  "bg-gradient-to-r from-red-500 to-orange-600",
  "bg-gradient-to-r from-red-600 to-blue-900"
];

function getGradient(index: number) {
  return gradients[index % gradients.length];
}

function getCleanContent(content: string | null) {
  if (!content) return "No preview available.";
  return content.replace(/<[^>]*>/g, '').substring(0, 150) + '...';
}

// UPDATED FUNCTION: Directly opens WordPress posts
function getPostUrl(post: Post): string {
  // Use the WordPress post link directly - this opens the actual WordPress post
  if (post.link) return post.link;
  
  // Fallback: Construct URL from slug/URI
  if (post.uri) {
    // Remove leading slash if present and ensure proper URL
    const cleanUri = post.uri.startsWith('/') ? post.uri.substring(1) : post.uri;
    return `https://news.nepalvoices.com/${cleanUri}`;
  }
  
  // Final fallback using slug
  return `https://news.nepalvoices.com/${post.slug}`;
}

// NEW FUNCTION: Get WordPress category URLs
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

export default async function HomePage() {
  // Fetch initial posts on server
  const initialPosts = await getPosts(1);

  // Debug: Log what we received
  console.log('Initial posts received:', initialPosts.length);
  if (initialPosts.length > 0) {
    console.log('First post sample:', {
      id: initialPosts[0].id,
      title: initialPosts[0].title,
      uri: initialPosts[0].uri,
      link: initialPosts[0].link
    });
  }

  // Get the first 3 posts for rotating breaking news
  const breakingNewsPosts = initialPosts.slice(0, 3);
  const featuredPosts = initialPosts.slice(0, 3);
  const latestPosts = initialPosts.slice(3);

  // UPDATED: Nepali categories with WordPress links
  const categories = [
    "राजनीति",
    "समाज", 
    "अर्थतन्त्र",
    "विज्ञान प्रविधि",
    "कला साहित्य",
    "खेलकुद",
    "विश्व",
    "Podcast"
  ];

  return (
    <div className={`${inter.className} min-h-screen text-blue-100 relative`}>
      {/* Nepal-themed Background with Mountains */}
      <div className="fixed inset-0 z-0">
        {/* Dark mode background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-blue-900 to-gray-800"></div>
        
        {/* Distant Himalayas silhouette */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-gray-700 to-transparent opacity-20">
          <div className="absolute bottom-0 w-full h-32 bg-gradient-to-r from-gray-600 via-gray-700 to-gray-600 opacity-30 rounded-t-full"></div>
        </div>
        
        {/* Nepal Map Outline - Subtle */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 opacity-10">
          <div className="relative w-full h-full">
            <div className="absolute top-0 left-0 w-full h-full border-2 border-blue-300 rounded-lg transform rotate-45"></div>
            <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border border-red-400 rounded-full"></div>
          </div>
        </div>
        
        {/* Flag-inspired triangles */}
        <div className="absolute top-10 left-10 w-32 h-48 opacity-20">
          <div className="w-0 h-0 border-l-[60px] border-l-transparent border-b-[80px] border-b-red-400 border-r-[60px] border-r-transparent"></div>
          <div className="w-0 h-0 border-l-[40px] border-l-transparent border-t-[60px] border-t-blue-300 border-r-[40px] border-r-transparent ml-10 -mt-20"></div>
        </div>
        
        {/* Mountain peaks pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-48 opacity-25">
          <div className="flex justify-between items-end h-full px-8">
            <div className="w-16 h-24 bg-gradient-to-t from-gray-500 to-gray-300 mountain-peak"></div>
            <div className="w-20 h-32 bg-gradient-to-t from-gray-600 to-gray-400 mountain-peak"></div>
            <div className="w-24 h-40 bg-gradient-to-t from-gray-700 to-gray-500 mountain-peak"></div>
            <div className="w-20 h-36 bg-gradient-to-t from-gray-600 to-gray-400 mountain-peak"></div>
            <div className="w-16 h-28 bg-gradient-to-t from-gray-500 to-gray-300 mountain-peak"></div>
            <div className="w-12 h-20 bg-gradient-to-t from-gray-400 to-gray-200 mountain-peak"></div>
          </div>
        </div>
        
        {/* Prayer flags pattern */}
        <div className="absolute top-20 right-8 opacity-20">
          <div className="flex space-x-1">
            <div className="w-1 h-16 bg-blue-300"></div>
            <div className="w-1 h-20 bg-gray-300"></div>
            <div className="w-1 h-18 bg-red-400"></div>
            <div className="w-1 h-14 bg-green-400"></div>
            <div className="w-1 h-22 bg-yellow-300"></div>
          </div>
        </div>
      </div>
      
      {/* Content Container */}
      <div className="relative z-10">
        {/* NYT Top Bar */}
        <div className="border-b border-orange-800 bg-gray-900/90 backdrop-blur-md sticky top-0 z-50 shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            {/* Top Navigation */}
            <div className="flex items-center justify-between py-2 text-xs text-blue-200">
              <div className="flex items-center space-x-4">
                <span>{new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
                <span className="cursor-pointer hover:text-red-300 transition-colors">Today's Paper</span>
              </div>
              <div className="flex items-center space-x-4">
                {/* CHANGED: Subscribe to English */}
                <button className="text-blue-200 hover:text-red-300 transition-colors">Subscribe</button>
                {/* CHANGED: Login to English */}
                <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-4 py-1 text-xs rounded-full hover:from-red-700 hover:to-orange-600 transition-all shadow-lg border border-blue-300">
                  Login
                </button>
              </div>
            </div>

            {/* Main Header */}
            <header className="py-4 text-center border-t border-orange-800">
              <div className="flex items-center justify-center space-x-4 mb-2">
                {/* Left: Nepalese Pagoda/Stupa inspired design */}
                <div className="relative w-10 h-12">
                  <div className="absolute bottom-0 w-10 h-4 bg-gradient-to-b from-blue-700 to-red-500 rounded-t-lg"></div>
                  <div className="absolute bottom-4 left-2 w-6 h-6 bg-gradient-to-b from-red-500 to-orange-400 rounded-full"></div>
                  <div className="absolute top-0 left-4 w-2 h-4 bg-yellow-400"></div>
                </div>
                
                <h1 className={`${playfair.className} text-5xl font-black tracking-tight bg-gradient-to-r from-blue-300 via-red-400 to-orange-400 bg-clip-text text-transparent`}>
                  Nepal Voices
                </h1>
                
                {/* Right: Himalayan Mountain inspired design */}
                <div className="relative w-12 h-12">
                  <div className="absolute bottom-0 w-12 h-3 bg-gradient-to-b from-gray-400 to-gray-200 rounded-t-lg"></div>
                  <div className="absolute bottom-3 left-2 w-0 h-0 border-l-[20px] border-l-transparent border-b-[25px] border-b-gray-300 border-r-[20px] border-r-transparent"></div>
                  <div className="absolute bottom-4 left-8 w-0 h-0 border-l-[12px] border-l-transparent border-b-[18px] border-b-gray-400 border-r-[12px] border-r-transparent"></div>
                  <div className="absolute bottom-6 left-4 w-4 h-2 bg-gray-300 rounded-full"></div>
                </div>
              </div>
              {/* CHANGED: Slogan to English */}
              <p className="text-xs text-blue-300 uppercase tracking-widest">
                Trusted News from the Himalayas
              </p>
            </header>

            {/* UPDATED: Main Navigation with Nepali categories */}
            <nav className="border-t border-b border-orange-800 bg-gradient-to-r from-blue-900/20 to-red-900/20 backdrop-blur-sm">
              <div className="flex justify-center py-3">
                <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm font-medium max-w-6xl mx-auto px-4">
                  {categories.map((category) => (
                    <a 
                      key={category} 
                      href={getCategoryUrl(category)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-200 hover:text-red-300 uppercase tracking-wide transition-colors font-semibold duration-300 whitespace-nowrap px-2 py-1 text-xs md:text-sm hover:bg-blue-800/30 rounded-md"
                    >
                      {category}
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Debug Info - Remove in production */}
          {initialPosts.length === 0 && (
            <div className="bg-yellow-900/50 border border-yellow-600 rounded-lg p-4 mb-6">
              <p className="text-yellow-200 text-center">
                No posts loaded. Check console for errors and verify API endpoint.
              </p>
            </div>
          )}

          {/* Client-side interactive content */}
          <div id="news-container">
            {/* Breaking News Banner - Client Component with rotation */}
            {breakingNewsPosts.length > 0 && (
              <BreakingNewsBanner posts={breakingNewsPosts} />
            )}

            {/* Featured Section */}
            {featuredPosts.length > 0 ? (
              <section className="mb-12">
                <div className="flex items-center mb-6">
                  <div className="w-1 h-8 bg-blue-300 mr-3 rounded-full shadow"></div>
                  <h2 className={`${playfair.className} text-3xl font-bold text-blue-100 bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm`}>
                    Featured Stories
                  </h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {featuredPosts.map((post, index) => (
                    <div
                      key={post.id}
                      className="news-card featured-card border-2 border-blue-800 hover:border-red-600 transition-colors duration-300 bg-gray-800/95 backdrop-blur-md shadow-xl"
                      data-post-id={post.id}
                    >
                      {/* Article Image Placeholder */}
                      <div className={`card-image h-48 ${getGradient(index)} relative overflow-hidden`}>
                        <div className="absolute top-3 left-3 bg-blue-700 text-white px-2 py-1 rounded text-xs font-bold shadow-lg">
                          🇳🇵 Featured
                        </div>
                        <div className="image-overlay"></div>
                      </div>
                      
                      {/* Article Content */}
                      <div className="p-5">
                        {/* UPDATED: Link opens WordPress post directly */}
                        <h3 className={`${playfair.className} text-xl font-bold mb-3 line-clamp-2 text-blue-100`}>
                          <a
                            href={getPostUrl(post)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-red-300 transition-colors duration-300 block"
                          >
                            {post.title || post.slug}
                          </a>
                        </h3>
                        
                        <time dateTime={post.date} className="text-xs text-blue-400 block mb-3">
                          {new Date(post.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </time>

                        {/* Hover Preview - Smooth Netflix Style */}
                        <div className="hover-content">
                          <p className="text-sm text-blue-300 leading-relaxed mb-4">
                            {getCleanContent(post.content)}
                          </p>
                          <div className="flex items-center justify-between">
                            {/* UPDATED: Button opens WordPress post directly */}
                            <a
                              href={getPostUrl(post)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="read-more-btn bg-gradient-to-r from-blue-700 to-red-500 hover:from-blue-600 hover:to-red-400 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 font-semibold"
                            >
                              Read Full Story
                            </a>
                            <span className="text-xs text-blue-400">5 min read</span>
                          </div>
                        </div>

                        {/* Static Read More */}
                        <div className="static-content">
                          {/* UPDATED: Link opens WordPress post directly */}
                          <a
                            href={getPostUrl(post)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-400 hover:text-blue-300 font-medium transition-colors duration-300 inline-block mt-2"
                          >
                            Read more →
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : (
              <div className="text-center py-12 bg-gray-800/50 rounded-lg mb-12">
                <p className="text-blue-300">No featured posts available.</p>
              </div>
            )}

            {/* Latest Stories Section */}
            {latestPosts.length > 0 ? (
              <section className="mb-12">
                <div className="flex items-center mb-6">
                  <div className="w-1 h-8 bg-red-400 mr-3 rounded-full shadow"></div>
                  <h2 className={`${playfair.className} text-3xl font-bold text-blue-100 bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm`}>
                    Latest Stories
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {latestPosts.map((post, index) => (
                    <div
                      key={post.id}
                      className="news-card standard-card border border-blue-800 hover:border-orange-600 transition-colors duration-300 bg-gray-800/95 backdrop-blur-md shadow-lg"
                      data-post-id={post.id}
                    >
                      {/* Article Image Placeholder */}
                      <div className={`card-image h-40 ${getGradient(index + 3)} relative overflow-hidden`}>
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold shadow-lg">
                          New
                        </div>
                        <div className="image-overlay"></div>
                      </div>
                      
                      {/* Article Content */}
                      <div className="p-4">
                        {/* UPDATED: Link opens WordPress post directly */}
                        <h3 className={`${playfair.className} text-lg font-bold mb-2 line-clamp-3 text-blue-100`}>
                          <a
                            href={getPostUrl(post)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-red-300 transition-colors duration-300 block"
                          >
                            {post.title || post.slug}
                          </a>
                        </h3>
                        
                        <time dateTime={post.date} className="text-xs text-blue-400 block mb-3">
                          {new Date(post.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </time>

                        {/* Hover Preview - Smooth Netflix Style */}
                        <div className="hover-content compact">
                          <p className="text-xs text-blue-300 leading-relaxed mb-3">
                            {getCleanContent(post.content)}
                          </p>
                          {/* UPDATED: Button opens WordPress post directly */}
                          <a
                            href={getPostUrl(post)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="read-more-btn compact-btn bg-gradient-to-r from-blue-700 to-orange-400 hover:from-blue-600 hover:to-orange-300 text-white px-3 py-2 rounded-lg text-xs shadow-lg transition-all duration-300 font-semibold w-full text-center block"
                          >
                            Read Story
                          </a>
                        </div>

                        {/* Static Read More */}
                        <div className="static-content">
                          {/* UPDATED: Link opens WordPress post directly */}
                          <a
                            href={getPostUrl(post)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-400 hover:text-blue-300 text-xs font-medium transition-colors duration-300"
                          >
                            Read more →
                          </a>
                        </div>
                      </div>

                      {/* Smooth Hover Overlay Effect */}
                      <div className="smooth-overlay"></div>
                    </div>
                  ))}
                </div>
              </section>
            ) : initialPosts.length > 0 && (
              <div className="text-center py-8 bg-gray-800/50 rounded-lg">
                <p className="text-blue-300">No additional stories available.</p>
              </div>
            )}

            {/* Show message if no posts at all */}
            {initialPosts.length === 0 && (
              <div className="text-center py-16 bg-gray-800/50 rounded-lg">
                <h3 className={`${playfair.className} text-2xl font-bold text-blue-100 mb-4`}>
                  No News Available
                </h3>
                <p className="text-blue-300 max-w-2xl mx-auto">
                  We're currently unable to load the latest news. Please check back later or 
                  <a href="https://news.nepalvoices.com" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-blue-300 ml-1">
                    visit our news source directly
                  </a>.
                </p>
              </div>
            )}

            {/* Call to Action Section */}
            <div className="mb-12 bg-gradient-to-r from-blue-800 via-red-600 to-orange-500 rounded-2xl p-8 text-white text-center backdrop-blur-sm shadow-2xl relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-4 left-4 text-2xl opacity-30">🇳🇵</div>
              <div className="absolute bottom-4 right-4 text-2xl opacity-30">🏔️</div>
              
              <div className="relative z-10">
                <h3 className={`${playfair.className} text-2xl font-bold mb-4`}>
                  Stay Informed with Nepal Voices
                </h3>
                <p className="mb-6 text-blue-200 max-w-2xl mx-auto">
                  Get the latest news, in-depth analysis, and exclusive stories from the heart of the Himalayas delivered to your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="px-4 py-3 rounded-lg text-gray-900 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-orange-300 backdrop-blur-sm border border-gray-300"
                  />
                  <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-6 py-3 rounded-lg font-bold hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border border-yellow-300">
                    Subscribe Now
                  </button>
                </div>
              </div>
            </div>

            {/* Loading area for infinite scroll */}
            <div id="loader-area" className="text-center py-12 border-t border-blue-800 hidden">
              <div className="inline-flex items-center bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-300 border-r-transparent mr-3"></div>
                <span className="text-sm text-blue-300">Loading more stories from Nepal...</span>
              </div>
            </div>

            {/* Intersection observer target */}
            <div id="scroll-loader" className="h-1"></div>
          </div>
        </div>

        {/* UPDATED: Footer in English */}
        <footer className="bg-gradient-to-r from-blue-800 via-blue-700 to-red-700 text-white border-t-4 border-orange-500 backdrop-blur-md shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className={`${playfair.className} font-bold text-lg mb-4`}>
                  <span className="bg-red-500 px-2 py-1 rounded shadow">NEWS</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li><a href="https://news.nepalvoices.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Home Page</a></li>
                  <li><a href="https://news.nepalvoices.com/category/world" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">World</a></li>
                  <li><a href="https://news.nepalvoices.com/category/politics" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Politics</a></li>
                  <li><a href="https://news.nepalvoices.com/category/economy" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Economy</a></li>
                  <li><a href="https://news.nepalvoices.com/category/sports" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Sports</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4">
                  <span className="bg-orange-400 px-2 py-1 rounded shadow">OPINION</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li><a href="https://news.nepalvoices.com/category/opinion" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Today's Opinions</a></li>
                  <li><a href="https://news.nepalvoices.com/category/editorials" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Editorials</a></li>
                  <li><a href="https://news.nepalvoices.com/category/columnists" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Columnists</a></li>
                  <li><a href="https://news.nepalvoices.com/category/letters" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Letters</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4">
                  <span className="bg-red-500 px-2 py-1 rounded shadow">SUBSCRIBE</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li><a href="https://news.nepalvoices.com/subscribe" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Digital Subscriptions</a></li>
                  <li><a href="https://news.nepalvoices.com/gift-subscriptions" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Gift Subscriptions</a></li>
                  <li><a href="https://news.nepalvoices.com/group-subscriptions" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Group Subscriptions</a></li>
                  <li><a href="https://news.nepalvoices.com/newsletters" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Email Newsletters</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4">
                  <span className="bg-orange-400 px-2 py-1 rounded shadow">COMPANY</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li><a href="https://news.nepalvoices.com/about" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">About</a></li>
                  <li><a href="https://news.nepalvoices.com/contact" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Contact</a></li>
                  <li><a href="https://news.nepalvoices.com/careers" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Careers</a></li>
                  <li><a href="https://news.nepalvoices.com/advertise" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Advertise</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-blue-600 mt-8 pt-8 text-sm text-blue-300">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="flex items-center space-x-2 mb-4 md:mb-0">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-300 to-red-400 rounded-full shadow"></div>
                  <p>© {new Date().getFullYear()} Nepal Voices. All rights reserved.</p>
                </div>
                <div className="flex space-x-6">
                  <a href="https://news.nepalvoices.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Privacy Policy</a>
                  <a href="https://news.nepalvoices.com/terms-of-service" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Terms of Service</a>
                  <a href="https://news.nepalvoices.com/sitemap" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors duration-300">Site Map</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
