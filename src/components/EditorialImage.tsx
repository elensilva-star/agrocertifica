import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden rounded-xl border border-[#1F2937]/10 bg-[#EDE9E1] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1B4332]/10 via-[#F9F8F6] to-[#6F3E2C]/10">
            <Sprout className="w-10 h-10 text-[#1B4332] mb-2" aria-hidden="true" />
            <p className="font-serif text-sm font-semibold text-[#1B4332]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-[#1F2937]/70 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
