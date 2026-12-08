import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Ilustração Saúde Única',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#EAF8EE] via-[#E6F4FC] to-[#FEF9E7] text-[#14532D]"
      >
        <div className="w-12 h-12 rounded-2xl bg-white/80 flex items-center justify-center text-[#15803D] border border-[#15803D]/15">
          <Leaf className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-semibold text-sm">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
