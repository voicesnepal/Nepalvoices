<<<<<<< HEAD
// app/components/BreakingNewsBanner.tsx
'use client';

import React from "react";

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

export default function BreakingNewsBanner({ posts }: { posts: Post[] }) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  // Auto-rotation effect
  React.useEffect(() => {
    if (isPaused || posts.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % posts.length);
      setProgress(0);
    }, 5000);

    return () => clearInterval(interval);
  }, [posts.length, isPaused]);

  // Progress bar animation
  React.useEffect(() => {
    if (isPaused || posts.length <= 1) return;

    setProgress(0);
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(progressInterval);
  }, [currentIndex, isPaused, posts.length]);

  const currentPost = posts[currentIndex];

  if (!currentPost || posts.length === 0) return null;

  // Function to get post URL
  const getPostUrl = (post: Post) => {
    if (post.link) return post.link;
    if (post.uri) {
      const cleanUri = post.uri.startsWith('/') ? post.uri.substring(1) : post.uri;
      return `https://news.nepalvoices.com/${cleanUri}`;
    }
    return `https://news.nepalvoices.com/${post.slug}`;
  };

  return (
    <div 
      className="mb-6 bg-gradient-to-r from-red-600 via-orange-500 to-red-700 text-white p-3 sm:p-4 rounded-lg shadow-xl backdrop-blur-sm border-l-4 border-yellow-400 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
      
      {/* Nepal flag inspired decorative elements */}
      <div className="absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-br-full opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-tl-full opacity-20"></div>
      
      {/* Main Content - Stack on mobile, flex on larger screens */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 relative z-10">
        {/* Breaking News Label and Title */}
        <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
          <span className="bg-yellow-400 text-red-800 px-3 py-1.5 sm:py-1 rounded-full text-sm font-bold shadow-lg border-2 border-yellow-300 flex-shrink-0 whitespace-nowrap text-xs sm:text-sm">
            🇳🇵 BREAKING
          </span>
          <div className="breaking-news-container min-w-0 flex-1">
            <a
              href={getPostUrl(currentPost)}
              className="text-sm sm:text-base font-semibold hover:text-yellow-200 transition-colors duration-300 cursor-pointer block leading-tight line-clamp-2 sm:line-clamp-1"
              title={currentPost.title || currentPost.slug}
            >
              {currentPost.title || currentPost.slug}
            </a>
          </div>
        </div>

        {/* Live and Time Indicators */}
        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
          <span className="text-yellow-300 text-xs font-medium bg-black/40 px-2 py-1 rounded border border-yellow-400/50 animate-pulse whitespace-nowrap">
            LIVE
          </span>
          <span className="text-blue-200 text-xs bg-black/30 px-2 py-1 rounded border border-blue-300/30 whitespace-nowrap hidden xs:inline-block">
            {new Date().toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            })}
          </span>
        </div>
      </div>
      
      {/* Progress bar for rotation */}
      {posts.length > 1 && (
        <div className="mt-3 w-full bg-white/20 rounded-full h-1.5">
          <div 
            className="bg-yellow-400 h-1.5 rounded-full transition-all duration-100 ease-linear shadow-lg"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Navigation and controls - Only show if multiple posts */}
      {posts.length > 1 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 mt-3">
          {/* Navigation dots */}
          <div className="flex space-x-1.5 order-2 sm:order-1">
            {posts.map((_, index) => (
              <button
                key={index}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-yellow-400 scale-125 shadow-lg' 
                    : 'bg-white/40 hover:bg-yellow-300 hover:scale-110'
                }`}
                onClick={() => {
                  setCurrentIndex(index);
                  setProgress(0);
                }}
                aria-label={`Go to news item ${index + 1}`}
              />
            ))}
          </div>

          {/* Manual controls and counter */}
          <div className="flex items-center justify-between w-full sm:w-auto order-1 sm:order-2">
            {/* Counter - Show on mobile */}
            <div className="text-center sm:hidden">
              <span className="text-white/70 text-xs">
                {currentIndex + 1} / {posts.length}
              </span>
            </div>

            {/* Manual controls */}
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setCurrentIndex((prev) => (prev - 1 + posts.length) % posts.length);
                  setProgress(0);
                }}
                className="text-white/80 hover:text-yellow-300 transition-colors p-1"
                aria-label="Previous news"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => {
                  setCurrentIndex((prev) => (prev + 1) % posts.length);
                  setProgress(0);
                }}
                className="text-white/80 hover:text-yellow-300 transition-colors p-1"
                aria-label="Next news"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Counter - Show on desktop */}
          <div className="text-center hidden sm:block order-3">
            <span className="text-white/70 text-xs">
              {currentIndex + 1} / {posts.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
=======
// app/components/BreakingNewsBanner.tsx
'use client';

import React from "react";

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

export default function BreakingNewsBanner({ posts }: { posts: Post[] }) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  // Auto-rotation effect
  React.useEffect(() => {
    if (isPaused || posts.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % posts.length);
      setProgress(0);
    }, 5000);

    return () => clearInterval(interval);
  }, [posts.length, isPaused]);

  // Progress bar animation
  React.useEffect(() => {
    if (isPaused || posts.length <= 1) return;

    setProgress(0);
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(progressInterval);
  }, [currentIndex, isPaused, posts.length]);

  const currentPost = posts[currentIndex];

  if (!currentPost || posts.length === 0) return null;

  // Function to get post URL
  const getPostUrl = (post: Post) => {
    if (post.link) return post.link;
    if (post.uri) {
      const cleanUri = post.uri.startsWith('/') ? post.uri.substring(1) : post.uri;
      return `https://news.nepalvoices.com/${cleanUri}`;
    }
    return `https://news.nepalvoices.com/${post.slug}`;
  };

  return (
    <div 
      className="mb-6 bg-gradient-to-r from-red-600 via-orange-500 to-red-700 text-white p-3 sm:p-4 rounded-lg shadow-xl backdrop-blur-sm border-l-4 border-yellow-400 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
      
      {/* Nepal flag inspired decorative elements */}
      <div className="absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-br-full opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-tl-full opacity-20"></div>
      
      {/* Main Content - Stack on mobile, flex on larger screens */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 relative z-10">
        {/* Breaking News Label and Title */}
        <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
          <span className="bg-yellow-400 text-red-800 px-3 py-1.5 sm:py-1 rounded-full text-sm font-bold shadow-lg border-2 border-yellow-300 flex-shrink-0 whitespace-nowrap text-xs sm:text-sm">
            🇳🇵 BREAKING
          </span>
          <div className="breaking-news-container min-w-0 flex-1">
            <a
              href={getPostUrl(currentPost)}
              className="text-sm sm:text-base font-semibold hover:text-yellow-200 transition-colors duration-300 cursor-pointer block leading-tight line-clamp-2 sm:line-clamp-1"
              title={currentPost.title || currentPost.slug}
            >
              {currentPost.title || currentPost.slug}
            </a>
          </div>
        </div>

        {/* Live and Time Indicators */}
        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
          <span className="text-yellow-300 text-xs font-medium bg-black/40 px-2 py-1 rounded border border-yellow-400/50 animate-pulse whitespace-nowrap">
            LIVE
          </span>
          <span className="text-blue-200 text-xs bg-black/30 px-2 py-1 rounded border border-blue-300/30 whitespace-nowrap hidden xs:inline-block">
            {new Date().toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            })}
          </span>
        </div>
      </div>
      
      {/* Progress bar for rotation */}
      {posts.length > 1 && (
        <div className="mt-3 w-full bg-white/20 rounded-full h-1.5">
          <div 
            className="bg-yellow-400 h-1.5 rounded-full transition-all duration-100 ease-linear shadow-lg"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Navigation and controls - Only show if multiple posts */}
      {posts.length > 1 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 mt-3">
          {/* Navigation dots */}
          <div className="flex space-x-1.5 order-2 sm:order-1">
            {posts.map((_, index) => (
              <button
                key={index}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-yellow-400 scale-125 shadow-lg' 
                    : 'bg-white/40 hover:bg-yellow-300 hover:scale-110'
                }`}
                onClick={() => {
                  setCurrentIndex(index);
                  setProgress(0);
                }}
                aria-label={`Go to news item ${index + 1}`}
              />
            ))}
          </div>

          {/* Manual controls and counter */}
          <div className="flex items-center justify-between w-full sm:w-auto order-1 sm:order-2">
            {/* Counter - Show on mobile */}
            <div className="text-center sm:hidden">
              <span className="text-white/70 text-xs">
                {currentIndex + 1} / {posts.length}
              </span>
            </div>

            {/* Manual controls */}
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setCurrentIndex((prev) => (prev - 1 + posts.length) % posts.length);
                  setProgress(0);
                }}
                className="text-white/80 hover:text-yellow-300 transition-colors p-1"
                aria-label="Previous news"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => {
                  setCurrentIndex((prev) => (prev + 1) % posts.length);
                  setProgress(0);
                }}
                className="text-white/80 hover:text-yellow-300 transition-colors p-1"
                aria-label="Next news"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Counter - Show on desktop */}
          <div className="text-center hidden sm:block order-3">
            <span className="text-white/70 text-xs">
              {currentIndex + 1} / {posts.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
>>>>>>> 949661cb666283cf1ad0b1a8f6db0584c298b751
