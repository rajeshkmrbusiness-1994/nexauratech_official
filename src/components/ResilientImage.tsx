import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  darkSurface?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  darkSurface = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-8 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300'
            : 'bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 text-slate-600'
        } ${className}`}
      >
        <Layers className="w-8 h-8 mb-3 opacity-60" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight">
          {fallbackTitle}
        </span>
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
