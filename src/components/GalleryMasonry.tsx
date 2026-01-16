'use client';

import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { GalleryProps } from '../types';
import { GalleryLightbox } from './GalleryLightbox';

interface GalleryMasonryProps extends GalleryProps {
  /** Tailwind column count at different breakpoints */
  columns?: {
    base?: number;
    sm?: number;
    md?: number;
    lg?: number;
  };
  gapClassName?: string;
}

export function GalleryMasonry({
  images,
  className = '',
  onImageClick,
  columns = { base: 1, sm: 2, md: 3, lg: 4 },
  gapClassName = 'gap-4'
}: GalleryMasonryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const colsClass = [
    columns.base ? `columns-${columns.base}` : 'columns-1',
    columns.sm ? `sm:columns-${columns.sm}` : '',
    columns.md ? `md:columns-${columns.md}` : '',
    columns.lg ? `lg:columns-${columns.lg}` : '',
  ].filter(Boolean).join(' ');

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
      <div className={`${colsClass} ${gapClassName} ${className}`}>
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => handleImageClick(index)}
            className="group relative mb-4 w-full break-inside-avoid overflow-hidden rounded-lg bg-gray-100 text-left"
          >
            <img
              src={image.thumbnailSrc || image.src}
              alt={image.alt}
              loading="lazy"
              className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />

            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
              <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-7 h-7" />
            </div>

            {image.title && (
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-white font-medium text-sm truncate">{image.title}</div>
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
