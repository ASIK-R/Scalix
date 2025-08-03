import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  onLoad?: () => void;
  onError?: () => void;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  lazy?: boolean;
  webpSrc?: string;
  avifSrc?: string;
  // Responsive breakpoints
  breakpoints?: {
    sm?: string;
    md?: string;
    lg?: string;
    xl?: string;
    '2xl'?: string;
  };
}

const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  className,
  width,
  height,
  sizes = '100vw',
  priority = false,
  placeholder = 'empty',
  blurDataURL,
  onLoad,
  onError,
  objectFit = 'cover',
  lazy = true,
  webpSrc,
  avifSrc,
  breakpoints,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(!lazy || priority);
  const imgRef = useRef<HTMLImageElement>(null);

  // Generate srcSet for different resolutions
  const generateSrcSet = (baseSrc: string) => {
    const srcSets = [];
    
    if (breakpoints) {
      Object.entries(breakpoints).forEach(([breakpoint, srcValue]) => {
        const widthMap = {
          sm: '640',
          md: '768',
          lg: '1024',
          xl: '1280',
          '2xl': '1536'
        };
        srcSets.push(`${srcValue} ${widthMap[breakpoint as keyof typeof widthMap]}w`);
      });
    } else {
      // Default responsive sizes
      srcSets.push(`${baseSrc} 400w`);
      srcSets.push(`${baseSrc.replace(/\.(jpg|jpeg|png)$/i, '@2x.$1')} 800w`);
      srcSets.push(`${baseSrc.replace(/\.(jpg|jpeg|png)$/i, '@3x.$1')} 1200w`);
    }
    
    return srcSets.join(', ');
  };

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!lazy || priority || isInView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px 0px',
        threshold: 0.1,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [lazy, priority, isInView]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const objectFitClass = {
    contain: 'object-contain',
    cover: 'object-cover',
    fill: 'object-fill',
    none: 'object-none',
    'scale-down': 'object-scale-down',
  };

  // Placeholder while loading
  const renderPlaceholder = () => {
    if (placeholder === 'blur' && blurDataURL) {
      return (
        <img
          src={blurDataURL}
          alt=""
          className={cn(
            'absolute inset-0 w-full h-full',
            objectFitClass[objectFit],
            'blur-sm scale-110 transition-opacity duration-300',
            isLoaded ? 'opacity-0' : 'opacity-100'
          )}
        />
      );
    }
    
    return (
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-br from-neutral-100 to-neutral-200 animate-pulse',
          'transition-opacity duration-300',
          isLoaded ? 'opacity-0' : 'opacity-100'
        )}
      />
    );
  };

  // Error fallback
  if (hasError) {
    return (
      <div className={cn('flex items-center justify-center bg-neutral-100 text-neutral-400', className)}>
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden', className)} ref={imgRef}>
      {/* Placeholder */}
      {placeholder !== 'empty' && renderPlaceholder()}
      
      {/* Main image with modern format support */}
      {isInView && (
        <picture>
          {avifSrc && <source srcSet={avifSrc} type="image/avif" />}
          {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
          <motion.img
            src={src}
            srcSet={generateSrcSet(src)}
            sizes={sizes}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={cn(
              'w-full h-full transition-opacity duration-300',
              objectFitClass[objectFit],
              isLoaded ? 'opacity-100' : 'opacity-0'
            )}
            onLoad={handleLoad}
            onError={handleError}
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoaded ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </picture>
      )}
      
      {/* Loading indicator */}
      {!isLoaded && isInView && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
};

// Pre-built responsive image variants
export const HeroImage: React.FC<Omit<ResponsiveImageProps, 'sizes' | 'priority'>> = (props) => (
  <ResponsiveImage
    sizes="100vw"
    priority={true}
    placeholder="blur"
    {...props}
  />
);

export const CardImage: React.FC<Omit<ResponsiveImageProps, 'sizes' | 'objectFit'>> = (props) => (
  <ResponsiveImage
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    objectFit="cover"
    {...props}
  />
);

export const ThumbnailImage: React.FC<Omit<ResponsiveImageProps, 'sizes' | 'objectFit'>> = (props) => (
  <ResponsiveImage
    sizes="(max-width: 768px) 25vw, 15vw"
    objectFit="cover"
    {...props}
  />
);

export const AvatarImage: React.FC<Omit<ResponsiveImageProps, 'sizes' | 'objectFit'>> = (props) => (
  <ResponsiveImage
    sizes="(max-width: 768px) 10vw, 5vw"
    objectFit="cover"
    {...props}
  />
);

export default ResponsiveImage;
