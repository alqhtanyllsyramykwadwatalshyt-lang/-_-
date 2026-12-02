import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  id?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  id,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low to-light-surface-container text-light-primary p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-headline-lg text-light-primary/70" aria-hidden="true">
          precision_manufacturing
        </span>
        <span className="font-body text-label-md text-light-on-surface-variant max-w-[220px] line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      id={id}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
