'use client';

import { useState } from 'react';
import Image from 'next/image';

interface GalleryCarouselProps {
  images: string[];
}

export default function GalleryCarousel({ images }: GalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full bg-gray-200 aspect-video rounded-lg overflow-hidden">
      <Image
        src={images[currentIndex]}
        alt="Galería de fotos"
        fill
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 flex items-center justify-between p-4">
        <button
          onClick={handlePrev}
          className="bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
          aria-label="Imagen anterior"
        >
          ←
        </button>
        <button
          onClick={handleNext}
          className="bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
          aria-label="Imagen siguiente"
        >
          →
        </button>
      </div>

      <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
        {currentIndex + 1} / {images.length}
      </div>

      <div className="absolute bottom-4 left-4 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 w-2 rounded-full transition-colors ${
              idx === currentIndex ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Ver imagen ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
