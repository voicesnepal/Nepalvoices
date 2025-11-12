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

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % posts.length);
      setProgress(0);
    }, 3000);

    return () => clearInterval(interval);
  }, [posts.length]);

  React.useEffect(() => {
    setProgress(0);
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 3.33;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [currentIndex]);

  const currentPost = posts[currentIndex];

  if (!currentPost) return null;

  return (
    <div className="mb-8 bg-gradient-to-r from-red-600 via-orange-500 to-red-700 text-white p-4 rounded-lg shadow-xl backdrop-blur-sm border-l-4 border-yellow-400 relative overflow-hidden">
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
      
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-3">
          <span className="bg-yellow-400 text-red-800 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            🇳🇵 BREAKING
          </span>
          <div className="breaking-news-container relative h-6 overflow-hidden min-w-0 flex-1">
            <a
              href={`https://news.nepalvoices.com/news${currentPost.uri}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold hover:text-yellow-200 transition-colors duration-300 cursor-pointer block truncate"
            >
              {currentPost.title || currentPost.slug}
            </a>
          </div>
        </div>
        <div className="flex items-center space-x-2 shrink-0">
          <span className="text-yellow-300 text-xs font-medium bg-black/40 px-2 py-1 rounded border border-yellow-400/50">
            LIVE
          </span>
          <span className="text-blue-200 text-xs">
            {new Date().toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            })}
          </span>
        </div>
      </div>
      
      {/* Progress bar for rotation */}
      <div className="mt-2 w-full bg-white/20 rounded-full h-1">
        <div 
          className="bg-yellow-400 h-1 rounded-full transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Navigation dots */}
      <div className="flex justify-center space-x-1 mt-2">
        {posts.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex ? 'bg-yellow-400' : 'bg-white/30 hover:bg-yellow-400'
            }`}
            onClick={() => {
              setCurrentIndex(index);
              setProgress(0);
            }}
          />
        ))}
      </div>
    </div>
  );
}