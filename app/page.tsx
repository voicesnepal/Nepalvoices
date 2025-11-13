import React from "react";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import BreakingNewsBanner from "./components/BreakingNewsBanner";
import NewsImage from "./components/NewsImage";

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
  featuredImage?: string | null;
  excerpt?: string | null;
}

// Server component - fetch data on server
async function getPosts(page: number = 1): Promise<Post[]> {
  try {
    console.log('Fetching posts from API...');
    
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nepalvoices.com'
      : 'http://localhost:3000';
    
    const apiUrl = `${baseUrl}/api/posts?page=${page}`;
    console.log('API URL:', apiUrl);
    
    const res = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }
    });
    
    if (!res.ok) {
      console.error(`API response not OK: ${res.status} ${res.statusText}`);
      return [];
    }
    
    const posts = await res.json();
    console.log(`Successfully fetched ${posts.length} posts`);
    
    if (!Array.isArray(posts)) {
      console.error('Posts is not an array:', posts);
      return [];
    }
    
    return posts;
  } catch (error) {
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
        <div className="fixed inset-0 z-0 bg-gradient-to-b from-gray-900 via-blue-900 to-gray-800"></div>
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className={`${playfair.className} text-4xl font-bold mb-4`}>Nepal Voices</h1>
            <p className="text-blue-300">Unable to load news content. Please check the console for errors.</p>
          </div>
        </div>
      </div>
    );
  }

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

  return (
    <div className={`${inter.className} min-h-screen text-blue-100 relative`}>
      {/* Nepal-themed Background with Mountains */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-blue-900 to-gray-800"></div>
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
              </div>
              <div className="flex items-center space-x-4">
                <button className="text-blue-200 hover:text-red-300 transition-colors">Subscribe</button>
                <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-4 py-1 text-xs rounded-full hover:from-red-700 hover:to-orange-600 transition-all shadow-lg border border-blue-300">
                  Login
                </button>
              </div>
            </div>

            {/* Main Header */}
            <header className="py-4 text-center border-t border-orange-800">
              <div className="flex items-center justify-center space-x-4 mb-2">
                <h1 className={`${playfair.className} text-5xl font-black tracking-tight bg-gradient-to-r from-blue-300 via-red-400 to-orange-400 bg-clip-text text-transparent`}>
                  Nepal Voices
                </h1>
              </div>
              <p className="text-xs text-blue-300 uppercase tracking-widest">
                Trusted News from the Himalayas
              </p>
            </header>

            {/* Main Navigation with Nepali categories */}
            <nav className="border-t border-b border-orange-800 bg-gradient-to-r from-blue-900/20 to-red-900/20 backdrop-blur-sm">
              <div className="flex justify-center py-3">
                <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm font-medium max-w-6xl mx-auto px-4">
                  {categories.map((category) => (
                    <a 
                      key={category} 
                      href={getCategoryUrl(category)}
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
    </div>
  );
}
