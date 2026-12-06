import { useState } from 'react';
import type { CSSProperties, ImgHTMLAttributes } from 'react';

const FALLBACK_IMAGE =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 9%22%3E%3Crect width=%2216%22 height=%229%22 fill=%22%23e2e8f0%22/%3E%3Cpath d=%22M3 6l3-3 2 2 2-1 3 2%22 fill=%22none%22 stroke=%22%2394a3b8%22 stroke-width=%22.5%22/%3E%3C/svg%3E';

export interface SafeImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'onError'> {
  src: string;
  alt: string;
  aspectRatio?: CSSProperties['aspectRatio'];
  fallbackSrc?: string;
  wrapperClassName?: string;
}

export function SafeImage({
  src,
  alt,
  aspectRatio = '16 / 9',
  fallbackSrc = FALLBACK_IMAGE,
  wrapperClassName = '',
  className = '',
  loading = 'lazy',
  decoding = 'async',
  style,
  ...imageProps
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showingFallback = failedSrc === src;

  return (
    <div
      className={`relative block w-full overflow-hidden bg-slate-100 dark:bg-slate-800 ${wrapperClassName}`}
      style={{ aspectRatio }}
    >
      <img
        {...imageProps}
        src={showingFallback ? fallbackSrc : src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        style={style}
        onError={() => setFailedSrc(src)}
      />
    </div>
  );
}
