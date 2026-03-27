import React from 'react';

// Skeleton for Product Card
export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
      {/* Image Skeleton */}
      <div className="relative h-64 bg-gradient-to-br from-gray-200 to-gray-300">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
      </div>

      {/* Content Skeleton */}
      <div className="p-5 space-y-4">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="h-4 w-24 bg-gray-200 rounded"></div>
          <div className="h-4 w-12 bg-gray-200 rounded"></div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <div className="h-5 w-3/4 bg-gray-200 rounded"></div>
          <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
        </div>

        {/* Tags */}
        <div className="flex gap-2">
          <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
          <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
          <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-3">
          <div className="space-y-1">
            <div className="h-6 w-24 bg-gray-200 rounded"></div>
            <div className="h-4 w-16 bg-gray-200 rounded"></div>
          </div>
          <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

// Skeleton for Product Grid
export const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};

// Skeleton for Hero Slider
export const HeroSliderSkeleton = () => {
  return (
    <div className="relative w-full h-[400px] sm:h-[450px] md:h-[550px] lg:h-[735px] bg-gradient-to-br from-gray-800 to-gray-900 animate-pulse">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
      
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-16">
          <div className="space-y-6">
            {/* Badge */}
            <div className="h-10 w-48 bg-white/10 rounded-full"></div>
            
            {/* Title */}
            <div className="space-y-3">
              <div className="h-12 w-3/4 bg-white/10 rounded"></div>
              <div className="h-12 w-2/3 bg-white/10 rounded"></div>
            </div>
            
            {/* Description */}
            <div className="space-y-2">
              <div className="h-4 w-full max-w-2xl bg-white/10 rounded"></div>
              <div className="h-4 w-3/4 max-w-xl bg-white/10 rounded"></div>
            </div>
            
            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <div className="h-12 w-40 bg-white/10 rounded-lg"></div>
              <div className="h-12 w-32 bg-white/10 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Image with Loading State
export const ImageWithLoader = ({ src, alt, className, onLoad }) => {
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  const handleLoad = () => {
    setIsLoading(false);
    if (onLoad) onLoad();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <div className="relative w-full h-full">
      {/* Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
        </div>
      )}

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-center text-gray-400">
            <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm">Image not available</p>
          </div>
        </div>
      )}

      {/* Actual Image */}
      <img
        src={src}
        alt={alt}
        className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}
        onLoad={handleLoad}
        onError={handleError}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

export default {
  ProductCardSkeleton,
  ProductGridSkeleton,
  HeroSliderSkeleton,
  ImageWithLoader
};
