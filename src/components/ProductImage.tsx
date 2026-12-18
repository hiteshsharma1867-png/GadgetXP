import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ProductImage({ src, alt, className = 'w-full h-full object-cover' }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#F3F0EF] via-[#FFEDE6]/60 to-[#E5E2E1] flex flex-col items-center justify-center p-3 text-center select-none"
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 text-[#C95200] mb-1.5" aria-hidden="true" />
        <span className="text-[11px] font-semibold text-[#474646] line-clamp-2 leading-tight">
          {alt}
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
