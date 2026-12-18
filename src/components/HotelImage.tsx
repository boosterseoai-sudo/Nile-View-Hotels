import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface HotelImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function HotelImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}: HotelImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#102A43] via-[#1E3E5C] to-[#0B1E30] text-[#F8F6F1]/80 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-8 w-8 text-[#C5A46D]/80 mb-2" strokeWidth={1.25} />
        <span className="text-xs tracking-wide px-4 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
