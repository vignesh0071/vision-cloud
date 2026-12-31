import { useEffect } from 'react';
import {
  SITE_NAME_TITLE,
  SITE_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_WIDTH,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_ALT,
  buildCanonicalUrl
} from '../config/site';

export interface SEOOptions {
  title: string;
  description?: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Updates document title, meta description, canonical URL, Open Graph,
 * Twitter/X Card metadata, and robots directive per route.
 */
export function useSEO({
  title,
  description = SITE_DESCRIPTION,
  canonicalPath,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  noindex = false
}: SEOOptions): void {
  useEffect(() => {
    const fullTitle = title
      ? title.includes('Vision Cloud')
        ? title
        : `${title} | ${SITE_NAME_TITLE}`
      : `${SITE_NAME_TITLE} | Engineering Digital Experiences That Move Business Forward`;

    document.title = fullTitle;

    const canonicalUrl = buildCanonicalUrl(canonicalPath ?? window.location.pathname);

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    upsertCanonicalLink(canonicalUrl);

    // Open Graph
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:site_name', SITE_NAME_TITLE);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImage);
    upsertMetaTag('property', 'og:image:width', DEFAULT_OG_IMAGE_WIDTH);
    upsertMetaTag('property', 'og:image:height', DEFAULT_OG_IMAGE_HEIGHT);
    upsertMetaTag('property', 'og:image:alt', ogImageAlt);

    // Twitter / X Card
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', fullTitle);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', ogImage);
    upsertMetaTag('name', 'twitter:image:alt', ogImageAlt);
  }, [title, description, canonicalPath, ogType, ogImage, ogImageAlt, noindex]);
}
