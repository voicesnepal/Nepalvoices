import React from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import NewsImage from './components/NewsImage';
import Header from './components/Header';
import Footer from './components/Footer';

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
      ? 'https://www.nepalvoices.com'
      : 'http://localhost:3000';
    
    const apiUrl = `${baseUrl}/api/posts?page=${page}`;
    
    console.log('Fetching from:', apiUrl);
    
    const res = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store'
    });
    
    console.log('Response status:', res.status);
    
    if (!res.ok) {
      console.error(`Failed to fetch posts: ${res.status} ${res.statusText}`);
      return [];
    }
    
    const posts = await res.json();
    
    if (!Array.isArray(posts)) {
      console.error('Invalid response from API:', posts);
      return [];
    }
    
    console.log('Fetched', posts.length, 'posts');
    
    return posts;
  } catch (error) {
    console.error('Error fetching posts:', error);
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

// Function to get clean content with specific length for different sections
function getCleanContent(content: string | null, maxLength: number = 200): string {
  if (!content) return "No preview available.";
  
  const decodedContent = decodeHtmlEntities(content);
  
  const cleanText = decodedContent
    .replace(/<[^>]*>/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\b\d+\/\d+\b/g, '')
    .replace(/\b\d+ of \d+\b/gi, '')
    .replace(/https?:\/\/[^\s]+/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\b(?:Photo|Image|Source|Credit|Getty|Reuters|AFP|AP|PTI)\b.*/gi, '')
    .replace(/\s+\./g, '.')
    .replace(/\s+,/g, ',')
    .trim();
  
  if (cleanText.length > maxLength) {
    const truncated = cleanText.substring(0, maxLength);
    const lastPeriod = truncated.lastIndexOf('.');
    const lastQuestion = truncated.lastIndexOf('?');
    const lastExclamation = truncated.lastIndexOf('!');
    const breakPoint = Math.max(lastPeriod, lastQuestion, lastExclamation);
    
    if (breakPoint > maxLength * 0.5) {
      return truncated.substring(0, breakPoint + 1) + '..';
    }
    
    const lastSpace = truncated.lastIndexOf(' ');
    if (lastSpace > maxLength * 0.7) {
      return truncated.substring(0, lastSpace) + '...';
    }
    
    return truncated + '...';
  }
  
  return cleanText;
}

function getCleanTitle(title: string | null): string {
  if (!title) return "Untitled Post";
  
  const decodedTitle = decodeHtmlEntities(title);
  
  return decodedTitle
    .replace(/\b\d+\/\d+\b/g, '')
    .replace(/\b\d+ of \d+\b/gi, '')
    .replace(/\[[^\]]*\]/g, '')
    .trim();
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

// Opens WordPress posts in same tab
function getPostUrl(post: Post): string {
  if (post.link) return post.link;
  if (post.uri) {
    const cleanUri = post.uri.startsWith('/') ? post.uri.substring(1) : post.uri;
    return `https://news.nepalvoices.com/${cleanUri}`;
  }
  return `https://news.nepalvoices.com/${post.slug}`;
}

// Main HomePage Component
export default async function HomePage() {
  let initialPosts: Post[] = [];
  
  try {
    initialPosts = await getPosts(1);
    
    initialPosts = initialPosts.map(post => ({
      ...post,
      images: extractImagesFromContent(post.content)
    }));
    
  } catch (error) {
    console.error('Error in HomePage:', error);
  }

  if (initialPosts.length === 0) {
    return (
      <div className={`${inter.className} min-h-screen text-nepal-black w-full gradient-white-to-orange`}>
        <Header />
        
        <div className="pt-32 md:pt-48 lg:pt-64"></div>
        
        <div className="flex items-center justify-center min-h-[60vh] w-full px-mobile-safe">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-nepal-black">Nepal</span>
              <span className="text-[#E93B32]"> Voices</span>
            </h1>
            <p className="text-gray-600">Unable to load news content. Please check the console for errors.</p>
          </div>
        </div>
        
        <div className="h-24 bg-transparent"></div>
        
        <Footer />
      </div>
    );
  }

  const featuredPost = initialPosts[0];
  const secondaryPosts = initialPosts.slice(1, 4);
  const trendingPosts = initialPosts.slice(4, 10);
  const latestPosts = initialPosts.slice(10);

  return (
    <div className={`${inter.className} min-h-screen text-[#000000] overflow-x-hidden w-full gradient-white-to-orange`}>
      <Header />

      <div className="pt-32 md:pt-48 lg:pt-64"></div>

      <main className="w-full">
        <div className="h-8 md:h-12 lg:h-20 bg-transparent"></div>
        
        {featuredPost && (
          <section className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 w-full max-w-[1920px] mx-auto px-mobile-safe">
              <div className="lg:col-span-2 group cursor-pointer w-full">
                <a href={getPostUrl(featuredPost)} className="block w-full h-full">
                  <div className="relative overflow-hidden rounded-xl md:rounded-2xl bg-white shadow-lg md:shadow-2xl hover:shadow-xl md:hover:shadow-3xl transition-all duration-500 w-full h-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
                    <div className="absolute inset-0 w-full h-full">
                      <NewsImage 
                        post={featuredPost}
                        images={featuredPost.images}
                        className="w-full h-full object-cover"
                        fallbackGradient="bg-gradient-to-br from-gray-200 to-gray-300"
                        isFeatured={true}
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-12 z-10 bg-gradient-to-t from-[#000000]/90 via-[#000000]/50 to-transparent">
                      <span className="bg-[#E93B32] text-white px-4 py-1.5 md:px-6 md:py-2 rounded-lg text-sm md:text-base font-bold uppercase tracking-wide inline-block mb-4 md:mb-6 shadow-lg">
                        Featured Story
                      </span>
                      <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-4 md:mb-6 lg:mb-8 leading-tight">
                        {getCleanTitle(featuredPost.title)}
                      </h2>
                      <p className="text-gray-200 text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed mb-4 md:mb-6 lg:mb-8 line-clamp-3 md:line-clamp-4">
                        {getCleanContent(featuredPost.content, 200)}
                      </p>
                    </div>
                  </div>
                </a>
              </div>

              <div className="space-y-6 md:space-y-8 w-full">
                {secondaryPosts.map((post) => (
                  <a 
                    key={post.id} 
                    href={getPostUrl(post)}
                    className="group cursor-pointer bg-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl hover:shadow-xl md:hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden w-full block"
                  >
                    <div className="flex flex-col h-full">
                      <div className="flex-shrink-0 w-full h-36 md:h-40 lg:h-48 bg-gray-100 overflow-hidden">
                        <NewsImage 
                          post={post}
                          images={post.images}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          fallbackGradient="bg-gradient-to-br from-gray-200 to-gray-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0 p-4 md:p-5 lg:p-6 flex flex-col">
                        <div className="space-y-2 md:space-y-3">
                          <h3 className="font-bold text-lg md:text-xl leading-tight group-hover:text-[#E93B32] transition-colors duration-300 line-clamp-2 md:line-clamp-3">
                            {getCleanTitle(post.title)}
                          </h3>
                          <p className="text-gray-600 text-sm md:text-base leading-relaxed line-clamp-2 md:line-clamp-3">
                            {getCleanContent(post.content, 120)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="h-12 md:h-16 lg:h-20 bg-transparent"></div>

        {trendingPosts.length > 0 && (
          <section className="w-full">
            <div className="w-full max-w-[1920px] mx-auto px-mobile-safe">
              <div className="flex items-center mb-6 md:mb-8 border-b-4 border-[#E93B32] pb-3 md:pb-4">
                <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#000000]">
                  Trending Now
                </h2>
              </div>
              
              <div className="h-4 md:h-6 bg-transparent"></div>
              
              <div className="relative w-full">
                <div className="flex overflow-x-auto pb-4 md:pb-6 gap-4 md:gap-6 scrollbar-hide">
                  {trendingPosts.map((post) => (
                    <a 
                      key={post.id} 
                      href={getPostUrl(post)}
                      className="group cursor-pointer bg-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl hover:shadow-xl md:hover:shadow-2xl transition-all duration-300 border border-gray-100 flex-shrink-0 w-72 md:w-80 lg:w-96 min-w-72 md:min-w-80 lg:min-w-96 overflow-hidden flex flex-col"
                    >
                      <div className="relative w-full h-48 md:h-56 lg:h-64 bg-gray-100 overflow-hidden">
                        <NewsImage 
                          post={post}
                          images={post.images}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          fallbackGradient="bg-gradient-to-br from-gray-200 to-gray-300"
                        />
                      </div>
                      
                      <div className="p-4 md:p-5 flex flex-col">
                        <h3 className="font-bold text-base md:text-lg leading-tight group-hover:text-[#E93B32] transition-colors duration-300 line-clamp-2 mb-2 md:mb-3">
                          {getCleanTitle(post.title)}
                        </h3>
                        
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 md:line-clamp-3">
                          {getCleanContent(post.content, 150)}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
                
                <div className="absolute top-0 right-0 w-8 md:w-12 lg:w-16 h-full bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-8 md:w-12 lg:w-16 h-full bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
              </div>
            </div>
          </section>
        )}

        <div className="h-12 md:h-16 lg:h-20 bg-transparent"></div>

        {latestPosts.length > 0 && (
          <section className="w-full">
            <div className="w-full max-w-[1920px] mx-auto px-mobile-safe">
              <div className="flex items-center mb-6 md:mb-8 border-b-4 border-[#000000] pb-3 md:pb-4">
                <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#000000]">
                  Latest Stories
                </h2>
              </div>
              
              <div className="h-4 md:h-6 bg-transparent"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 w-full">
                {latestPosts.map((post) => (
                  <a 
                    key={post.id} 
                    href={getPostUrl(post)}
                    className="group cursor-pointer bg-white rounded-xl md:rounded-2xl p-4 md:p-5 lg:p-6 shadow-lg md:shadow-xl hover:shadow-xl md:hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#E93B32]/30 w-full block"
                  >
                    <div className="flex gap-4 md:gap-5 lg:gap-6 w-full items-start">
                      <div className="flex-1 min-w-0 space-y-3 md:space-y-4">
                        <h3 className="font-bold text-lg md:text-xl leading-tight group-hover:text-[#E93B32] transition-colors duration-300 line-clamp-2 md:line-clamp-3">
                          {getCleanTitle(post.title)}
                        </h3>
                        
                        <p className="text-gray-700 text-sm md:text-base leading-relaxed line-clamp-2 md:line-clamp-3">
                          {getCleanContent(post.content, 120)}
                        </p>
                      </div>
                      
                      <div className="flex-shrink-0 w-16 h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 bg-gray-100 rounded-lg md:rounded-xl overflow-hidden shadow-md md:shadow-lg group-hover:shadow-xl md:group-hover:shadow-xl transition-shadow duration-300">
                        <NewsImage 
                          post={post}
                          images={post.images}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          fallbackGradient="bg-gradient-to-br from-gray-200 to-gray-300"
                        />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="h-16 md:h-20 lg:h-24 bg-transparent"></div>
        
      </main>

      <Footer />
    </div>
  );
}