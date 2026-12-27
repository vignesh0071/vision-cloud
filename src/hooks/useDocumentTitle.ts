import { useSEO } from './useSEO';

/**
 * Backward-compatible wrapper around useSEO so existing pages automatically
 * receive canonical URLs, Open Graph, Twitter/X Card, and robots metadata.
 */
export function useDocumentTitle(title: string, description?: string): void {
  useSEO({
    title,
    description
  });
}
