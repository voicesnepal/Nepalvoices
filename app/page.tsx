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

// Updated Post interface to include featuredImage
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
    
    // Log image URLs for debugging
    posts.forEach((post: Post, index: number) => {
      console.log(`Post ${index + 1} image:`, post.featuredImage);
    });
    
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

function getCleanContent(content: string | null) {
  if (!content) return "No preview available.";
  // Remove HTML tags and limit length
  const cleanText = content.replace(/<[^>]*>/g, '').replace(/\[[^\]]*\]/g, '');
  return cleanText.substring(0, 150) + (cleanText.length > 150 ? '...' : '');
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

// Fallback posts in case API fails
const fallbackPosts: Post[] = [
  {
    id: "1",
    uri: "welcome-to-nepal-voices",
    title: "Welcome to Nepal Voices",
    slug: "welcome-to-nepal-voices",
    status: "publish",
    link: "https://news.nepalvoices.com/welcome-to-nepal-voices",
    date: new Date().toISOString(),
    content: "Welcome to Nepal Voices - your trusted source for news from the Himalayas. We bring you the latest updates, stories, and insights from Nepal and beyond.",
    featuredImage: null
  },
  {
    id: "2",
    uri: "exploring-himalayan-culture",
    title: "Exploring the Rich Culture of the Himalayas",
    slug: "exploring-himalayan-culture",
    status: "publish",
    link: "https://news.nepalvoices.com/exploring-himalayan-culture",
    date: new Date().toISOString(),
    content: "Discover the diverse and vibrant cultures that thrive in the Himalayan region, from ancient traditions to modern innovations.",
    featuredImage: null
  },
  {
    id: "3",
    uri: "nepal-economic-growth",
    title: "Nepal's Economic Growth and Development",
    slug: "nepal-economic-growth",
    status: "publish",
    link: "https://news.nepalvoices.com/nepal-economic-growth",
    date: new Date().toISOString(),
    content: "Latest updates on Nepal's economic progress, infrastructure development, and opportunities for investment and growth.",
    featuredImage: null
  }
];

// Image component with fallback - FIXED TYPE ISSUE
function NewsImage({ src, alt, className, fallbackGradient }: { 
  src: string | null | undefined; 
  alt: string; 
  className: string;
  fallbackGradient: string;
}) {
  // Handle null, undefined, or empty string
  if (!src) {
    return (
      <div className={`${className} ${fallbackGradient} flex items-center justify-center text-white font-bold`}>
        {alt.substring(0, 2)}
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        // If image fails to load, show gradient fallback
        const target = e.target as HTMLImageElement;
        target.style.display = 'none';
        const fallback = target.nextElementSibling as HTMLElement;
        if (fallback) {
          fallback.classList.remove('hidden');
        }
      }}
    />
  );
}

export default async function HomePage() {
  let initialPosts: Post[] = [];
  
  try {
    // Fetch initial posts on server
    initialPosts = await getPosts(1);
    
    // If no posts from API, use fallback
    if (initialPosts.length === 0) {
      console.log('Using fallback posts');
      initialPosts = fallbackPosts;
    }

    console.log('Posts to display:', initialPosts.length);
    if (initialPosts.length > 0) {
      console.log('Sample post:', {
        id: initialPosts[0].id,
        title: initialPosts[0].title,
        featuredImage: initialPosts[0].featuredImage
      });
    }
  } catch (error) {
    console.error('Error in HomePage:', error);
    initialPosts = fallbackPosts;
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

          {/* Client-side interactive content */}
          <div id="news-container">
            {/* Breaking News Banner */}
            {breakingNewsPosts.length > 0 && (
              <BreakingNewsBanner posts={breakingNewsPosts} />
            )}

            {/* Featured Section */}
            {featuredPosts.length > 0 ? (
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
                      className="news-card featured-card border-2 border-blue-800 hover:border-red-600 transition-colors duration-300 bg-gray-800/95 backdrop-blur-md shadow-xl"
                      data-post-id={post.id}
                    >
                      {/* Article Image - Now using actual WordPress images */}
                      <div className="card-image h-48 relative overflow-hidden">
                        <NewsImage 
                          src={post.featuredImage || null}
                          alt={post.title || "Featured News"}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          fallbackGradient={getGradient(index)}
                        />
                        {/* Fallback gradient (hidden by default) */}
                        <div className={`hidden absolute inset-0 ${getGradient(index)} flex items-center justify-center text-white font-bold text-lg`}>
                          {post.title ? post.title.substring(0, 2) : "NV"}
                        </div>
                        <div className="absolute top-3 left-3 bg-blue-700 text-white px-2 py-1 rounded text-xs font-bold shadow-lg">
                          🇳🇵 Featured
                        </div>
                        <div className="image-overlay"></div>
                      </div>
                      
                      {/* Article Content */}
                      <div className="p-5">
                        <h3 className={`${playfair.className} text-xl font-bold mb-3 line-clamp-2 text-blue-100`}>
                          <a
                            href={getPostUrl(post)}
                            className="hover:text-red-300 transition-colors duration-300 block"
                          >
                            {post.title || "Untitled Post"}
                          </a>
                        </h3>
                        
                        <time dateTime={post.date} className="text-xs text-blue-400 block mb-3">
                          {new Date(post.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </time>

                        <div className="hover-content">
                          <p className="text-sm text-blue-300 leading-relaxed mb-4">
                            {getCleanContent(post.content)}
                          </p>
                          <div className="flex items-center justify-between">
                            <a
                              href={getPostUrl(post)}
                              className="read-more-btn bg-gradient-to-r from-blue-700 to-red-500 hover:from-blue-600 hover:to-red-400 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 font-semibold"
                            >
                              Read Full Story
                            </a>
                            <span className="text-xs text-blue-400">5 min read</span>
                          </div>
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
                    Latest Stories / नयाँ समाचार
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {latestPosts.map((post, index) => (
                    <div
                      key={post.id}
                      className="news-card standard-card border border-blue-800 hover:border-orange-600 transition-colors duration-300 bg-gray-800/95 backdrop-blur-md shadow-lg"
                      data-post-id={post.id}
                    >
                      {/* Article Image - Now using actual WordPress images */}
                      <div className="card-image h-40 relative overflow-hidden">
                        <NewsImage 
                          src={post.featuredImage || null}
                          alt={post.title || "Latest News"}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          fallbackGradient={getGradient(index + 3)}
                        />
                        {/* Fallback gradient (hidden by default) */}
                        <div className={`hidden absolute inset-0 ${getGradient(index + 3)} flex items-center justify-center text-white font-bold`}>
                          {post.title ? post.title.substring(0, 2) : "NV"}
                        </div>
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold shadow-lg">
                          New
                        </div>
                        <div className="image-overlay"></div>
                      </div>
                      
                      {/* Article Content */}
                      <div className="p-4">
                        <h3 className={`${playfair.className} text-lg font-bold mb-2 line-clamp-3 text-blue-100`}>
                          <a
                            href={getPostUrl(post)}
                            className="hover:text-red-300 transition-colors duration-300 block"
                          >
                            {post.title || "Untitled Post"}
                          </a>
                        </h3>
                        
                        <time dateTime={post.date} className="text-xs text-blue-400 block mb-3">
                          {new Date(post.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </time>

                        <div className="hover-content compact">
                          <p className="text-xs text-blue-300 leading-relaxed mb-3">
                            {getCleanContent(post.content)}
                          </p>
                          <a
                            href={getPostUrl(post)}
                            className="read-more-btn compact-btn bg-gradient-to-r from-blue-700 to-orange-400 hover:from-blue-600 hover:to-orange-300 text-white px-3 py-2 rounded-lg text-xs shadow-lg transition-all duration-300 font-semibold w-full text-center block"
                          >
                            Read Story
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
                  <a href="https://news.nepalvoices.com" className="text-red-400 hover:text-blue-300 ml-1">
                    visit our news source directly
                  </a>.
                </p>
              </div>
            )}

            {/* Call to Action Section */}
            <div className="mb-12 bg-gradient-to-r from-blue-800 via-red-600 to-orange-500 rounded-2xl p-8 text-white text-center backdrop-blur-sm shadow-2xl relative overflow-hidden">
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
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-blue-800 via-blue-700 to-red-700 text-white border-t-4 border-orange-500 backdrop-blur-md shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className={`${playfair.className} font-bold text-lg mb-4`}>
                  <span className="bg-red-500 px-2 py-1 rounded shadow">NEWS</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li><a href="https://news.nepalvoices.com" className="hover:text-orange-300 transition-colors duration-300">Home Page</a></li>
                  <li><a href="https://news.nepalvoices.com/category/world" className="hover:text-orange-300 transition-colors duration-300">World</a></li>
                  <li><a href="https://news.nepalvoices.com/category/politics" className="hover:text-orange-300 transition-colors duration-300">Politics</a></li>
                  <li><a href="https://news.nepalvoices.com/category/economy" className="hover:text-orange-300 transition-colors duration-300">Economy</a></li>
                  <li><a href="https://news.nepalvoices.com/category/sports" className="hover:text-orange-300 transition-colors duration-300">Sports</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4">
                  <span className="bg-orange-400 px-2 py-1 rounded shadow">OPINION</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li><a href="https://news.nepalvoices.com/category/opinion" className="hover:text-orange-300 transition-colors duration-300">Today's Opinions</a></li>
                  <li><a href="https://news.nepalvoices.com/category/editorials" className="hover:text-orange-300 transition-colors duration-300">Editorials</a></li>
                  <li><a href="https://news.nepalvoices.com/category/columnists" className="hover:text-orange-300 transition-colors duration-300">Columnists</a></li>
                  <li><a href="https://news.nepalvoices.com/category/letters" className="hover:text-orange-300 transition-colors duration-300">Letters</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4">
                  <span className="bg-red-500 px-2 py-1 rounded shadow">SUBSCRIBE</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li><a href="https://news.nepalvoices.com/subscribe" className="hover:text-orange-300 transition-colors duration-300">Digital Subscriptions</a></li>
                  <li><a href="https://news.nepalvoices.com/gift-subscriptions" className="hover:text-orange-300 transition-colors duration-300">Gift Subscriptions</a></li>
                  <li><a href="https://news.nepalvoices.com/group-subscriptions" className="hover:text-orange-300 transition-colors duration-300">Group Subscriptions</a></li>
                  <li><a href="https://news.nepalvoices.com/newsletters" className="hover:text-orange-300 transition-colors duration-300">Email Newsletters</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4">
                  <span className="bg-orange-400 px-2 py-1 rounded shadow">COMPANY</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li><a href="https://news.nepalvoices.com/about" className="hover:text-orange-300 transition-colors duration-300">About</a></li>
                  <li><a href="https://news.nepalvoices.com/contact" className="hover:text-orange-300 transition-colors duration-300">Contact</a></li>
                  <li><a href="https://news.nepalvoices.com/careers" className="hover:text-orange-300 transition-colors duration-300">Careers</a></li>
                  <li><a href="https://news.nepalvoices.com/advertise" className="hover:text-orange-300 transition-colors duration-300">Advertise</a></li>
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
                  <a href="https://news.nepalvoices.com/privacy-policy" className="hover:text-orange-300 transition-colors duration-300">Privacy Policy</a>
                  <a href="https://news.nepalvoices.com/terms-of-service" className="hover:text-orange-300 transition-colors duration-300">Terms of Service</a>
                  <a href="https://news.nepalvoices.com/sitemap" className="hover:text-orange-300 transition-colors duration-300">Site Map</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
