import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'SILVA Botanicals',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2C2C2A] to-[#141413] text-[#F7F7F5] p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[28px] text-[#B8FF2E] mb-2" aria-hidden="true">
          eco
        </span>
        <span className="font-display text-sm tracking-wider uppercase">{fallbackLabel}</span>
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
