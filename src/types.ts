export interface GalleryImage {
  src: string;
  alt: string;
  title?: string;
  description?: string;
  width?: number;
  height?: number;
  thumbnailSrc?: string; // Optional separate thumbnail
}

export interface GalleryProps {
  images: GalleryImage[];
  className?: string;
  onImageClick?: (index: number) => void;
}

export interface CarouselProps extends GalleryProps {
  autoPlay?: boolean;
  interval?: number;
  showIndicators?: boolean;
  showControls?: boolean;
  effect?: 'slide' | 'fade';
}

export interface LightboxProps {
  images: GalleryImage[];
  isOpen: boolean;
  initialIndex?: number;
  onClose: () => void;
}
