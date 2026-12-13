import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1b1b1f] via-[#121214] to-[#0a0a0a] border border-white/10 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Dumbbell className="h-8 w-8 text-[#ff003c] mb-3 opacity-80" aria-hidden="true" />
        <span className="font-display text-sm tracking-wide text-zinc-300 uppercase">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
