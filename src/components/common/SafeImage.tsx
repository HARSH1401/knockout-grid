import React, { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  variant?: 'logo' | 'avatar' | 'banner';
}

const getInitials = (text: string): string => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
};

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-10 h-10 rounded-lg object-contain',
  fallbackText,
  variant = 'logo',
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = !src || failedSrc === src;

  if (failed) {
    const label = fallbackText || getInitials(alt);
    if (variant === 'banner') {
      return (
        <div
          className={`flex items-center justify-center bg-arena-950 border border-white/[0.07] text-arena-500 font-display font-bold tracking-wider uppercase ${className}`}
          aria-label={alt}
        >
          <span className="text-xs opacity-80">{label}</span>
        </div>
      );
    }

    return (
      <div
        className={`flex items-center justify-center bg-arena-950 border border-white/[0.08] text-arena-300 font-display font-bold tracking-wide select-none ${className}`}
        aria-label={alt}
      >
        <span className="text-[11px] leading-none">{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src || '')}
      className={className}
    />
  );
};
