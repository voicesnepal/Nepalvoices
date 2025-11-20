import React from "react";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import BreakingNewsBanner from "./components/BreakingNewsBanner";
import NewsImage from "./components/NewsImage";
<<<<<<< HEAD
import CategoryButton from "./components/CategoryButton";
import FooterCategoryItem from "./components/FooterCategoryItem";

// Fonts - Modern Style
=======

// Fonts - NYT Style (Load on server)
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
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
<<<<<<< HEAD
  images?: string[];
=======
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
}

// Server component - fetch data on server
async function getPosts(page: number = 1): Promise<Post[]> {
  try {
<<<<<<< HEAD
=======
    console.log('Fetching posts from API...');
    
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nepalvoices.com'
      : 'http://localhost:3000';
    
    const apiUrl = `${baseUrl}/api/posts?page=${page}`;
<<<<<<< HEAD
=======
    console.log('API URL:', apiUrl);
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
    
    const res = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }
    });
    
    if (!res.ok) {
<<<<<<< HEAD
=======
      console.error(`API response not OK: ${res.status} ${res.statusText}`);
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
      return [];
    }
    
    const posts = await res.json();
<<<<<<< HEAD
    
    if (!Array.isArray(posts)) {
=======
    console.log(`Successfully fetched ${posts.length} posts`);
    
    if (!Array.isArray(posts)) {
      console.error('Posts is not an array:', posts);
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
      return [];
    }
    
    return posts;
  } catch (error) {
<<<<<<< HEAD
    return [];
=======
    console.error("Error fetching posts:", error);
    return [];
  }
}

// Red & Orange gradient backgrounds for cards with navy accents (fallback)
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

// Function to decode HTML entities and clean content
function decodeHtmlEntities(text: string | null): string {
  if (!text) return "No preview available.";
  
  // Replace common HTML entities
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
  
  // First decode HTML entities
  const decodedContent = decodeHtmlEntities(content);
  
  // Remove HTML tags and limit length
  const cleanText = decodedContent
    .replace(/<[^>]*>/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .trim();
  
  return cleanText.substring(0, 200) + (cleanText.length > 200 ? '...' : '');
}

// Function to clean title (remove HTML entities)
function getCleanTitle(title: string | null): string {
  if (!title) return "Untitled Post";
  return decodeHtmlEntities(title);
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

export default async function HomePage() {
  let initialPosts: Post[] = [];
  
  try {
    // Fetch initial posts on server
    initialPosts = await getPosts(1);
    
    console.log('=== FINAL DEBUG INFO ===');
    initialPosts.forEach((post, index) => {
      console.log(`Post ${index + 1}:`, {
        title: post.title,
        hasFeaturedImage: !!post.featuredImage,
        hasContent: !!post.content,
        originalTitle: post.title,
        cleanedTitle: getCleanTitle(post.title)
      });
    });
    console.log('=== END DEBUG INFO ===');

  } catch (error) {
    console.error('Error in HomePage:', error);
  }

  // If no posts, show fallback message
  if (initialPosts.length === 0) {
    return (
      <div className={`${inter.className} min-h-screen text-blue-100 relative`}>
        {/* Nepal-themed Background with Mountains */}
        <div className="fixed inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-blue-900 to-gray-800"></div>
          
          {/* Mountain Background Elements - More Transparent */}
          <div className="mountain-background">
            <div className="snow-peaks"></div>
            <div className="himalayan-range"></div>
            <div className="distant-mountains"></div>
            
            {/* Nepal Cultural Accents */}
            <div className="nepal-flag-accent"></div>
            <div className="prayer-flags">
              <div className="prayer-flag"></div>
              <div className="prayer-flag"></div>
              <div className="prayer-flag"></div>
              <div className="prayer-flag"></div>
              <div className="prayer-flag"></div>
            </div>
            
            {/* Stupa Element */}
            <div className="stupa-element"></div>
            
            {/* Temple Element */}
            <div className="temple-element"></div>
          </div>
          
          {/* Subtle Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-gray-900/40"></div>
        </div>
        
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className={`${playfair.className} text-4xl font-bold mb-4`}>
              <span className="text-black">Nepal</span>
              <span className="text-red-orange"> Voices</span>
            </h1>
            <p className="text-blue-300">Unable to load news content. Please check the console for errors.</p>
          </div>
        </div>
      </div>
    );
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
  }
}

<<<<<<< HEAD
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
=======
  // Get posts for different sections
  const breakingNewsPosts = initialPosts.slice(0, 3);
  const featuredPosts = initialPosts.slice(0, 3);
  const latestPosts = initialPosts.slice(3);

  // Nepali categories with WordPress links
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
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751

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
<<<<<<< HEAD
    <div 
      className="animate-float"
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
=======
    <div className={`${inter.className} min-h-screen text-blue-100 relative`}>
      {/* Nepal-themed Background with Mountains */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-blue-900 to-gray-800"></div>
        
        {/* Mountain Background Elements - More Transparent */}
        <div className="mountain-background">
          <div className="snow-peaks"></div>
          <div className="himalayan-range"></div>
          <div className="distant-mountains"></div>
          
          {/* Nepal Cultural Accents */}
          <div className="nepal-flag-accent"></div>
          <div className="prayer-flags">
            <div className="prayer-flag"></div>
            <div className="prayer-flag"></div>
            <div className="prayer-flag"></div>
            <div className="prayer-flag"></div>
            <div className="prayer-flag"></div>
          </div>
          
          {/* Stupa Element */}
          <div className="stupa-element"></div>
          
          {/* Temple Element */}
          <div className="temple-element"></div>
        </div>
        
        {/* Subtle Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-gray-900/40"></div>
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* NYT Top Bar */}
        <div className="border-b border-orange-800 bg-gray-900/90 backdrop-blur-md sticky top-0 z-50 shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            {/* Top Navigation */}
            <div className="flex items-center justify-between py-1.5 text-xs text-blue-200">
              <div className="flex items-center space-x-4">
                <span>{new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center space-x-4">
                <button className="text-blue-200 hover:text-red-300 transition-colors">Subscribe</button>
                <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-3 py-0.5 text-xs rounded-full hover:from-red-700 hover:to-orange-600 transition-all shadow-lg border border-blue-300">
                  Login
                </button>
              </div>
            </div>

            {/* Main Header */}
            <header className="py-3 text-center border-t border-orange-800">
              <div className="flex items-center justify-center space-x-4 mb-1">
                <h1 className={`${playfair.className} text-3xl font-black tracking-tight`}>
                  <span className="text-black">Nepal</span>
                  <span className="text-red-orange"> Voices</span>
                </h1>
              </div>
              <p className="text-xs text-red-orange-subtle uppercase tracking-widest">
                Trusted News from the Himalayas
              </p>
            </header>

            {/* Main Navigation with Nepali categories */}
            <nav className="border-t border-b border-orange-800 bg-gradient-to-r from-blue-900/20 to-red-900/20 backdrop-blur-sm">
              <div className="flex justify-center py-2">
                <div className="flex flex-wrap justify-center gap-3 md:gap-4 text-xs font-medium max-w-6xl mx-auto px-4">
                  {categories.map((category) => (
                    <a 
                      key={category} 
                      href={getCategoryUrl(category)}
                      className="text-blue-200 hover:text-red-300 uppercase tracking-wide transition-colors font-semibold duration-300 whitespace-nowrap px-1.5 py-0.5 text-xs hover:bg-blue-800/30 rounded-md"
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
        <div className="flex-grow">
          <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Debug Info */}
            {initialPosts.length === 0 && (
              <div className="bg-yellow-900/50 border border-yellow-600 rounded-lg p-4 mb-6">
                <p className="text-yellow-200 text-center">
                  No posts loaded. Check console for errors and verify API endpoint.
                </p>
              </div>
            )}

            <div id="news-container">
              {/* Breaking News Banner */}
              {breakingNewsPosts.length > 0 && (
                <BreakingNewsBanner posts={breakingNewsPosts} />
              )}

              {/* Featured Section */}
              {featuredPosts.length > 0 && (
                <section className="mb-12">
                  <div className="flex items-center mb-6">
                    <div className="w-1 h-8 bg-blue-300 mr-3 rounded-full shadow"></div>
                    <h2 className={`${playfair.className} text-3xl font-bold text-blue-100 bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm`}>
                      Featured Stories / विशेष समाचार
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {featuredPosts.map((post, index) => (
                      <div
                        key={post.id}
                        className="news-card featured-card group flex flex-col h-full border-2 border-blue-800 hover:border-red-600 transition-all duration-500 bg-gray-800/95 backdrop-blur-md shadow-xl rounded-lg overflow-hidden hover:shadow-2xl hover:scale-[1.02]"
                      >
                        {/* Article Image - Perfectly Aligned Container */}
                        <div className="card-image h-52 w-full relative overflow-hidden bg-gray-700 flex-shrink-0">
                          <NewsImage 
                            post={post}
                            className="w-full h-full object-cover"
                            fallbackGradient={getGradient(index)}
                            isFeatured={true}
                          />
                          <div className="absolute top-3 left-3 bg-blue-700/90 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm">
                            🇳🇵 Featured
                          </div>
                        </div>
                        
                        {/* Article Content */}
                        <div className="p-6 flex flex-col flex-grow">
                          <h3 className={`${playfair.className} text-xl font-bold mb-3 text-blue-100 group-hover:text-blue-50 transition-colors duration-300 min-h-[3.5rem] flex items-start`}>
                            <a
                              href={getPostUrl(post)}
                              className="hover:text-red-300 transition-colors duration-300 line-clamp-2"
                            >
                              {getCleanTitle(post.title)}
                            </a>
                          </h3>
                          
                          <time dateTime={post.date} className="text-xs text-blue-400 mb-4 flex-shrink-0">
                            {new Date(post.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </time>

                          <div className="hover-content mt-auto">
                            <p className="text-sm text-blue-300 leading-relaxed mb-4 line-clamp-3 min-h-[4rem] group-hover:text-blue-200 transition-colors duration-300">
                              {getCleanContent(post.content)}
                            </p>
                            <div className="flex items-center justify-between pt-3 border-t border-blue-700/30">
                              <a
                                href={getPostUrl(post)}
                                className="read-more-btn bg-gradient-to-r from-blue-700 to-red-500 hover:from-blue-600 hover:to-red-400 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 font-semibold text-sm hover:shadow-red-500/25 hover:scale-105"
                              >
                                Read Full Story
                              </a>
                              <span className="text-xs text-blue-400 group-hover:text-blue-300 transition-colors">5 min read</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Latest Stories Section */}
              {latestPosts.length > 0 && (
                <section className="mb-12">
                  <div className="flex items-center mb-6">
                    <div className="w-1 h-8 bg-red-400 mr-3 rounded-full shadow"></div>
                    <h2 className={`${playfair.className} text-3xl font-bold text-blue-100 bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm`}>
                      Latest Stories / नयाँ समाचार
                    </h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {latestPosts.map((post, index) => (
                      <div
                        key={post.id}
                        className="news-card standard-card group flex flex-col h-full border border-blue-800 hover:border-orange-600 transition-all duration-500 bg-gray-800/95 backdrop-blur-md shadow-lg rounded-lg overflow-hidden hover:shadow-xl hover:scale-[1.02]"
                      >
                        {/* Article Image - Perfectly Aligned Container */}
                        <div className="card-image h-44 w-full relative overflow-hidden bg-gray-700 flex-shrink-0">
                          <NewsImage 
                            post={post}
                            className="w-full h-full object-cover"
                            fallbackGradient={getGradient(index + 3)}
                          />
                          <div className="absolute top-2 left-2 bg-red-500/90 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm">
                            New
                          </div>
                        </div>
                        
                        {/* Article Content */}
                        <div className="p-5 flex flex-col flex-grow">
                          <h3 className={`${playfair.className} text-lg font-bold mb-3 text-blue-100 group-hover:text-blue-50 transition-colors duration-300 min-h-[4rem] flex items-start`}>
                            <a
                              href={getPostUrl(post)}
                              className="hover:text-red-300 transition-colors duration-300 line-clamp-3"
                            >
                              {getCleanTitle(post.title)}
                            </a>
                          </h3>
                          
                          <time dateTime={post.date} className="text-xs text-blue-400 mb-3 flex-shrink-0">
                            {new Date(post.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </time>

                          <div className="hover-content compact mt-auto">
                            <p className="text-xs text-blue-300 leading-relaxed mb-4 line-clamp-3 min-h-[3rem] group-hover:text-blue-200 transition-colors duration-300">
                              {getCleanContent(post.content)}
                            </p>
                            <a
                              href={getPostUrl(post)}
                              className="read-more-btn compact-btn bg-gradient-to-r from-blue-700 to-orange-400 hover:from-blue-600 hover:to-orange-300 text-white px-4 py-2 rounded-lg text-sm shadow-lg transition-all duration-300 font-semibold w-full text-center block hover:shadow-orange-500/25 hover:scale-105"
                            >
                              Read Story
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>

        {/* Footer - Compact Version with Transparent Background */}
        <footer className="bg-gradient-to-b from-gray-900/70 to-blue-900/60 backdrop-blur-sm border-t border-orange-800/50 mt-auto">
          <div className="max-w-7xl mx-auto px-4 py-8">
            
            {/* Newsletter Subscription - Moved to Top */}
            <div className="border-b border-blue-800/50 pb-6 mb-6">
              <div className="max-w-md mx-auto text-center">
                <h4 className={`${playfair.className} text-lg font-semibold mb-2 text-blue-200`}>
                  Stay Updated
                </h4>
                <p className="text-blue-300 mb-3 text-sm">
                  Subscribe to our newsletter for the latest news from Nepal Voices.
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-grow px-3 py-2 bg-gray-800/80 border border-blue-700/50 rounded-lg text-blue-100 placeholder-blue-400 focus:outline-none focus:border-red-500 transition-colors text-sm backdrop-blur-sm"
                  />
                  <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-4 py-2 rounded-lg hover:from-red-700 hover:to-orange-600 transition-all shadow-lg font-semibold whitespace-nowrap text-sm">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Main Footer Content - Compact */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {/* Brand Section */}
              <div className="lg:col-span-2">
                <h3 className={`${playfair.className} text-xl font-bold mb-3`}>
                  <span className="text-black">Nepal</span>
                  <span className="text-red-orange"> Voices</span>
                </h3>
                <p className="text-blue-300 mb-3 text-sm max-w-md">
                  Trusted news from the heart of the Himalayas. Delivering accurate, timely coverage of Nepal and the world.
                </p>
                <div className="flex space-x-3">
                  <a href="#" className="text-blue-300 hover:text-red-400 transition-colors">
                    <span className="sr-only">Facebook</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-blue-300 hover:text-red-400 transition-colors">
                    <span className="sr-only">Twitter</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-blue-300 hover:text-red-400 transition-colors">
                    <span className="sr-only">Instagram</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.24 14.816 3.75 13.665 3.75 12.368s.49-2.448 1.376-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.886.875 1.376 2.026 1.376 3.323s-.49 2.448-1.376 3.323c-.875.807-2.026 1.297-3.323 1.297z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-blue-300 hover:text-red-400 transition-colors">
                    <span className="sr-only">YouTube</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className={`${playfair.className} font-semibold mb-3 text-blue-200`}>
                  Quick Links
                </h4>
                <ul className="space-y-1.5 text-sm">
                  <li><a href="/about" className="text-blue-300 hover:text-red-400 transition-colors">About Us</a></li>
                  <li><a href="/contact" className="text-blue-300 hover:text-red-400 transition-colors">Contact</a></li>
                  <li><a href="/advertise" className="text-blue-300 hover:text-red-400 transition-colors">Advertise</a></li>
                  <li><a href="/careers" className="text-blue-300 hover:text-red-400 transition-colors">Careers</a></li>
                  <li><a href="/privacy" className="text-blue-300 hover:text-red-400 transition-colors">Privacy Policy</a></li>
                </ul>
              </div>

              {/* Categories */}
              <div>
                <h4 className={`${playfair.className} font-semibold mb-3 text-blue-200`}>
                  Categories
                </h4>
                <ul className="space-y-1.5 text-sm">
                  {categories.slice(0, 6).map((category) => (
                    <li key={category}>
                      <a 
                        href={getCategoryUrl(category)}
                        className="text-blue-300 hover:text-red-400 transition-colors text-xs"
                      >
                        {category}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Footer - Compact */}
            <div className="border-t border-blue-800/50 pt-4">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="text-blue-400 text-xs mb-3 md:mb-0">
                  © {new Date().getFullYear()} Nepal Voices. All rights reserved.
                </div>
                <div className="flex flex-wrap justify-center gap-3 text-blue-400 text-xs">
                  <a href="/terms" className="hover:text-red-400 transition-colors">Terms</a>
                  <a href="/privacy" className="hover:text-red-400 transition-colors">Privacy</a>
                  <a href="/sitemap" className="hover:text-red-400 transition-colors">Sitemap</a>
                  <a href="/accessibility" className="hover:text-red-400 transition-colors">Accessibility</a>
                </div>
              </div>
              <div className="text-center mt-2">
                <p className="text-blue-500 text-xs">
                  Proudly serving Nepal and the global community.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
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