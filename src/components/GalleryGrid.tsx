'use client';

import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { GalleryProps } from '../types';
import { GalleryLightbox } from './GalleryLightbox';

export function GalleryGrid({ images, className = '', onImageClick }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleImageClick = (index: number) => {
    if (onImageClick) {
      onImageClick(index);
    } else {
      setLightboxIndex(index);
      setLightboxOpen(true);
    }
  };

  return (
    <>
      <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ${className}`}>
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => handleImageClick(index)}
            type="button"
            className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100 cursor-pointer text-left"
          >
            <img
              src={image.thumbnailSrc || image.src}
              alt={image.alt}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
              <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300 w-8 h-8" />
            </div>

            {/* Caption */}
            {(image.title || image.description) && (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {image.title && <h3 className="text-white font-medium text-sm truncate">{image.title}</h3>}
              </div>
            )}
          </button>
        ))}
      </div>

      <GalleryLightbox
        images={images}
        isOpen={lightboxOpen}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
