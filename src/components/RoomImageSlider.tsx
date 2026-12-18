import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HotelImage } from './HotelImage.tsx';

interface RoomImageSliderProps {
  images: string[];
  alt: string;
  className?: string;
}

export function RoomImageSlider({ images, alt, className = '' }: RoomImageSliderProps) {
  const slides = images.length > 0 ? images : [''];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const hasMultiple = slides.length > 1;
  const slidesKey = slides.join('|');

  useEffect(() => {
    setIndex(0);
  }, [slidesKey]);

  useEffect(() => {
    if (!hasMultiple || paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [hasMultiple, paused, slides.length]);

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  if (!hasMultiple) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        <HotelImage src={slides[0]} alt={alt} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden group ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={`${alt} gallery`}
    >
      {slides.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-500 ease-out ${
            i === index ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
          }`}
          aria-hidden={i !== index}
        >
          <HotelImage
            src={src}
            alt={`${alt} — view ${i + 1}`}
            loading={i === 0 ? 'eager' : 'lazy'}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        aria-label="Previous room photo"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center bg-[#102A43]/65 text-white border border-white/25 hover:bg-[#102A43] hover:border-[#C5A46D] transition-colors cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        aria-label="Next room photo"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center bg-[#102A43]/65 text-white border border-white/25 hover:bg-[#102A43] hover:border-[#C5A46D] transition-colors cursor-pointer"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="absolute bottom-3 inset-x-3 z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] text-white bg-[#102A43]/70 px-2 py-0.5 tabular-nums">
          {index + 1} / {slides.length}
        </span>
        <div className="flex items-center gap-1.5">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
              className={`h-1.5 transition-all cursor-pointer ${
                i === index ? 'w-5 bg-[#C5A46D]' : 'w-1.5 bg-white/65 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
