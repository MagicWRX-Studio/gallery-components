'use client';

import React from 'react';
import { ArtworkGallery } from './ArtworkGallery';
import type { GalleryImage } from '../types';

const sampleImages: GalleryImage[] = [
  {
    src: 'https://images.unsplash.com/photo-1541963463532-d68292c34d19?w=800&h=600&fit=crop',
    alt: 'Mountain landscape',
    title: 'Mountain Vista',
    description: 'A breathtaking view of the mountains at sunset',
    thumbnailSrc: 'https://images.unsplash.com/photo-1541963463532-d68292c34d19?w=200&h=150&fit=crop'
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    alt: 'Forest path',
    title: 'Forest Path',
    description: 'A serene path through the autumn forest',
    thumbnailSrc: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop'
  },
  {
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
    alt: 'Ocean waves',
    title: 'Ocean Waves',
    description: 'Powerful waves crashing on the shore',
    thumbnailSrc: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=150&fit=crop'
  },
  {
    src: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=800&h=600&fit=crop',
    alt: 'City skyline',
    title: 'City Skyline',
    description: 'Modern cityscape at night',
    thumbnailSrc: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=200&h=150&fit=crop'
  }
];

export default function GalleryDemo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-4">Artwork Gallery</h2>
        <p className="text-sm text-gray-600 mb-6">
          An interactive gallery component with hero carousel, thumbnails, and lightbox.
        </p>
        <ArtworkGallery images={sampleImages} />
      </div>
    </div>
  );
}