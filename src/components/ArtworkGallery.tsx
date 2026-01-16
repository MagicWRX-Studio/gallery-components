'use client';

import React, { useState, useEffect } from 'react';
import type { GalleryProps } from '../types';
import { GalleryLightbox } from './GalleryLightbox';

export function ArtworkGallery({ images, className = '' }: GalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHeroFading, setIsHeroFading] = useState(false);

  // Auto-rotation for hero image
  useEffect(() => {
    if (!isPaused && !lightboxOpen) {
      const timer = setInterval(() => {
        setIsHeroFading(true);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % images.length);
          setIsHeroFading(false);
        }, 200);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isPaused, lightboxOpen, images.length]);

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {/* Hero Section */}
      <div 
        className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-900 cursor-pointer group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onClick={() => setLightboxOpen(true)}
      >
        <img
          key={currentIndex}
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${isHeroFading ? 'opacity-0' : 'opacity-100'}`}
        />
        
        {/* Hero Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="text-white">
            <h2 className="text-2xl font-bold mb-1">{images[currentIndex].title}</h2>
            <p className="text-gray-200">{images[currentIndex].description}</p>
          </div>
        </div>
      </div>

      {/* Thumbnails Strip */}
      <div 
        className="flex gap-4 overflow-x-auto pb-4 snap-x"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`relative flex-shrink-0 w-32 aspect-square rounded-lg overflow-hidden border-2 transition-all snap-start ${
              index === currentIndex 
                ? 'border-blue-500 ring-2 ring-blue-500/30' 
                : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <img
              src={image.thumbnailSrc || image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      <GalleryLightbox
        images={images}
        isOpen={lightboxOpen}
        initialIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
