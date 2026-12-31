import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface CinematicVideoBackgroundProps {
  videoSrc: string;
  mobileVideoSrc?: string;
  posterSrc: string;
  posterWebp?: string;
  overlayOpacity?: number;
  objectPosition?: string;
  isHero?: boolean;
  overlayTheme?: 'mocha' | 'dark' | 'subtle';
  className?: string;
  children?: React.ReactNode;
}

export const CinematicVideoBackground: React.FC<CinematicVideoBackgroundProps> = ({
  videoSrc,
  mobileVideoSrc,
  posterSrc,
  posterWebp,
  overlayOpacity = 0.52,
  objectPosition,
  isHero = true,
  overlayTheme = 'mocha',
  className = '',
  children
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Select mobile video source synchronously before first render so mobile browsers
  // do not initiate an unnecessary download of the desktop video.
  const [activeSrc, setActiveSrc] = useState(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768 && mobileVideoSrc) {
      return mobileVideoSrc;
    }
    return videoSrc;
  });

  const prefersReducedMotion = useReducedMotion();

  // Keep source aligned if props change or viewport crosses breakpoint
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isMobile = window.innerWidth < 768;
    const desired = isMobile && mobileVideoSrc ? mobileVideoSrc : videoSrc;
    setActiveSrc((prev) => (prev === desired ? prev : desired));
  }, [videoSrc, mobileVideoSrc]);

  const attemptPlay = useCallback((video: HTMLVideoElement | null) => {
    if (!video || prefersReducedMotion || hasError) return;
    // Imperatively enforce mute & inline attributes for strict autoplay policies
    // (React does not always reflect defaultMuted/muted cleanly on initial mount).
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (video.readyState >= 2) {
            setVideoReady(true);
          }
        })
        .catch((err) => {
          console.debug('[CinematicVideoBackground] Autoplay deferred:', err?.name || err);
        });
    }
  }, [prefersReducedMotion, hasError]);

  // Start playback immediately on mount, resume on tab focus, pause only when off-screen
  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion || hasError) return;

    attemptPlay(video);

    if (video.readyState >= 2) {
      setVideoReady(true);
    }

    const handleVisibility = () => {
      if (!document.hidden && video.paused) {
        attemptPlay(video);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Retry autoplay once on first user interaction if a browser deferred initial autoplay
    const handleFirstInteraction = () => {
      if (video.paused) {
        attemptPlay(video);
      }
    };
    window.addEventListener('pointerdown', handleFirstInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true, passive: true });

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window && containerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (video.paused) attemptPlay(video);
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.01 }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      if (observer) observer.disconnect();
    };
  }, [prefersReducedMotion, hasError, activeSrc, attemptPlay]);

  const markReadyIfFramesAvailable = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.readyState >= 2 && !video.paused && video.currentTime > 0) {
      setVideoReady(true);
    }
  };

  const handleVideoLoadedData = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.paused) {
      attemptPlay(video);
    } else if (video.readyState >= 2 && video.currentTime > 0) {
      setVideoReady(true);
    }
  };

  const handleVideoError = () => {
    console.warn('[CinematicVideoBackground] Video source error, falling back to static poster.');
    setHasError(true);
    setVideoReady(false);
  };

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
    <div
      ref={containerRef}
      className={`cinematic-video-container ${className}`.trim()}
    >
      {/* LAYER 1: Solid background fallback color */}
      <div className="cinematic-video__layer-bg" aria-hidden="true" />

      {/* LAYER 2: Temporary Poster Image fallback (fades out once video frames play) */}
      <picture aria-hidden="true">
        {posterWebp && <source srcSet={posterWebp} type="image/webp" />}
        <img
          src={posterSrc}
          alt=""
          width={1920}
          height={1080}
          loading={isHero ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={isHero ? 'high' : 'auto'}
          className={`cinematic-video__poster ${videoReady ? 'cinematic-video__poster--hidden' : ''}`}
          style={objectPosition ? { objectPosition } : undefined}
        />
      </picture>

      {/* LAYER 3: Hardware-accelerated Looping Video Element */}
      {!prefersReducedMotion && !hasError && (
        <video
          key={activeSrc}
          ref={videoRef}
          src={activeSrc}
          autoPlay
          muted
          loop
          playsInline
          preload={isHero ? 'auto' : 'metadata'}
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={handleVideoLoadedData}
          onCanPlay={handleVideoLoadedData}
          onCanPlayThrough={handleVideoLoadedData}
          onPlaying={() => setVideoReady(true)}
          onTimeUpdate={markReadyIfFramesAvailable}
          onError={handleVideoError}
          className={`cinematic-video__element ${videoReady ? 'cinematic-video__element--ready' : ''}`}
          style={objectPosition ? { objectPosition } : undefined}
        />
      )}

      {/* LAYER 4: Dark Mocha Gradient Overlay & Vignette */}
      <div
        className="cinematic-video__overlay"
        style={overlayStyle}
        aria-hidden="true"
      />
      <div className="cinematic-video__vignette" aria-hidden="true" />

      {/* LAYER 5: Main Content (interactive buttons, links, typography) */}
      <div className="cinematic-video__content">
        {children}
      </div>
    </div>
  );
};
