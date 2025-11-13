'use client';

import React from 'react';

interface NewsImageProps {
  post: {
    id: string;
    title: string | null;
    featuredImage?: string | null;
    content: string | null;
  };
  className: string;
  fallbackGradient: string;
  isFeatured?: boolean;
}

// Function to extract first image from post content
function getFirstImageFromContent(content: string | null): string | null {
  if (!content) return null;
  
  // Match img tags with src attribute
  const imgTagMatch = content.match(/<img[^>]+src="([^">]+)"/);
  if (imgTagMatch && imgTagMatch[1]) {
    return imgTagMatch[1];
  }
  
  // Match WordPress image blocks
  const wpImageBlockMatch = content.match(/<!-- wp:image[^>]*>[\s\S]*?<img[^>]+src="([^">]+)"/);
  if (wpImageBlockMatch && wpImageBlockMatch[1]) {
    return wpImageBlockMatch[1];
  }
  
  return null;
}

// Function to get the best available image for a post
function getPostImage(post: NewsImageProps['post']): string | null {
  // Priority 1: Featured image
  if (post.featuredImage) {
    return post.featuredImage;
  }
  
  // Priority 2: First image from content
  const firstImage = getFirstImageFromContent(post.content);
  if (firstImage) {
    return firstImage;
  }
  
  return null;
}

export default function NewsImage({ post, className, fallbackGradient, isFeatured = false }: NewsImageProps) {
  const [imageError, setImageError] = React.useState(false);
  const imageUrl = getPostImage(post);
  const alt = post.title || "News Image";

  // Handle no image case or image error
  if (!imageUrl || imageError) {
    return (
      <div className={`${className} ${fallbackGradient} flex items-center justify-center text-white font-bold text-2xl`}>
        {alt.substring(0, 2)}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <img 
        src={imageUrl} 
        alt={alt}
        className={`${className} transition-transform duration-700 ease-out group-hover:scale-110`}
        loading="lazy"
        onError={() => setImageError(true)}
      />
      {/* Enhanced gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300"></div>
    </div>
  );
}