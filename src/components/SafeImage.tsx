import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#ECE9E1] text-[#524E48] p-6 text-center ${className}`}
      >
        <Layers className="w-7 h-7 mb-2 text-[#645F57]" aria-hidden="true" />
        <span className="font-serif text-base text-[#171614]">{fallbackLabel || 'Archival Plate'}</span>
        <span className="text-xs text-[#645F57] mt-1 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
