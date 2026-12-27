import React from 'react';

export interface HeroImageBackgroundProps {
  imageSrc: string;
  imageWebp?: string;
  alt?: string;
  width?: number;
  height?: number;
  overlayOpacity?: number;
  overlayTheme?: 'mocha' | 'dark' | 'subtle';
  objectPosition?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Lightweight static hero image background preserving Vision Cloud's exact
 * Deep Mocha gradient overlay, vignette, and layering without any video requests.
 */
export const HeroImageBackground: React.FC<HeroImageBackgroundProps> = ({
  imageSrc,
  imageWebp,
  alt = '',
  width = 1920,
  height = 1080,
  overlayOpacity = 0.52,
  overlayTheme = 'mocha',
  objectPosition,
  className = '',
  children
}) => {
  const overlayStyle: React.CSSProperties = {
    opacity: overlayOpacity,
    background:
      overlayTheme === 'mocha'
        ? 'linear-gradient(180deg, rgba(26, 20, 18, 0.4) 0%, rgba(34, 26, 22, 0.58) 60%, rgba(26, 20, 18, 0.9) 100%)'
        : overlayTheme === 'subtle'
        ? 'linear-gradient(180deg, rgba(26, 20, 18, 0.25) 0%, rgba(34, 26, 22, 0.45) 100%)'
        : 'linear-gradient(180deg, rgba(15, 12, 10, 0.55) 0%, rgba(26, 20, 18, 0.8) 100%)'
  };

  return (
    <div className={`cinematic-video-container ${className}`.trim()}>
      {/* Layer 1: Solid mocha fallback background */}
      <div className="cinematic-video__layer-bg" aria-hidden="true" />

      {/* Layer 2: Permanent static architectural image (WebP primary, JPEG fallback) */}
      <picture aria-hidden={alt === '' ? true : undefined}>
        {imageWebp && <source srcSet={imageWebp} type="image/webp" />}
        <img
          src={imageSrc}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="cinematic-video__poster"
          style={objectPosition ? { objectPosition } : undefined}
        />
      </picture>

      {/* Layer 3: Deep Mocha Gradient Overlay & Vignette */}
      <div
        className="cinematic-video__overlay"
        style={overlayStyle}
        aria-hidden="true"
      />
      <div className="cinematic-video__vignette" aria-hidden="true" />

      {/* Layer 4: Hero Typography & CTAs */}
      <div className="cinematic-video__content">
        {children}
      </div>
    </div>
  );
};
