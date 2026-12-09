import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-900 text-slate-200 p-8 text-center ${className}`}
      >
        <Building2 className="w-10 h-10 text-amber-500 mb-3" aria-hidden="true" />
        <span className="font-display text-lg font-semibold text-white">
          {fallbackTitle}
        </span>
        <span className="text-sm text-slate-400 mt-1">Kety-Anđo · Novi Sad i Inđija</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
