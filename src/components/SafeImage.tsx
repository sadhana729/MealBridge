import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  containerClassName?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackSrc,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fallback = fallbackSrc || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80';

  return (
    <div className={`relative overflow-hidden bg-sand/30 ${containerClassName}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-sand/20 animate-pulse flex items-center justify-center text-charcoal/30">
          <UtensilsCrossed className="w-6 h-6 animate-spin" />
        </div>
      )}
      <img
        src={hasError ? fallback : src}
        alt={alt || 'MealBridge Community Food Resource'}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        } ${className}`}
        loading="lazy"
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setHasError(true);
          setIsLoading(false);
        }}
        {...props}
      />
    </div>
  );
};
