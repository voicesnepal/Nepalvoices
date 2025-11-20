"use client";

import React, { useState, useEffect } from 'react';

interface NewsImageProps {
  post: {
    featuredImage?: string | null;
    images?: string[];
  };
  images?: string[];
  className?: string;
  fallbackGradient?: string;
  isFeatured?: boolean;
}

export default function NewsImage({ post, images = [], className = "", fallbackGradient = "bg-gradient-to-br from-gray-200 to-gray-300", isFeatured = false }: NewsImageProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Get all available images: featured image + extracted images from content
  const allImages = React.useMemo(() => {
    const imageSet = new Set<string>();
    
    // Add featured image if available and not null
    if (post.featuredImage && post.featuredImage.startsWith('http')) {
      imageSet.add(post.featuredImage);
    }
    
    // Add images extracted from content
    if (images && images.length > 0) {
      images.forEach(img => {
        if (img && img.startsWith('http')) {
          imageSet.add(img);
        }
      });
    }
    
    const imageArray = Array.from(imageSet);
    console.log(`NewsImage - Available images: ${imageArray.length}`, imageArray);
    return imageArray;
  }, [post.featuredImage, images]);

  const hasMultipleImages = allImages.length > 1;
  const currentImage = allImages[currentImageIndex];

  // Auto-rotate images every 4 seconds for all posts with multiple images
  useEffect(() => {
    if (hasMultipleImages) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
      }, 4000); // Change image every 4 seconds
      
      return () => clearInterval(interval);
    }
  }, [hasMultipleImages, allImages.length]);

  const handleImageError = () => {
    console.log(`Image failed to load: ${currentImage}`);
    setImageError(true);
  };

  const handleImageLoad = () => {
    console.log(`Image loaded successfully: ${currentImage}`);
    setLoaded(true);
  };

  // If no images available, show gradient fallback
  if (allImages.length === 0 || imageError || !currentImage) {
    return (
      <div className={`${className} ${fallbackGradient} flex items-center justify-center`}>
        <div className="text-gray-500 text-sm font-medium">No Image Available</div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <img
        src={currentImage}
        alt="News"
        className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onError={handleImageError}
        onLoad={handleImageLoad}
      />
      
      {/* Multiple image indicators - only show subtle dot indicators */}
      {hasMultipleImages && (
        <>
          {/* Navigation arrows - show on hover for manual control */}
          <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
              }}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200"
              aria-label="Previous image"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200"
              aria-label="Next image"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          {/* Subtle dot indicators */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {allImages.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentImageIndex(index);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/30'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}