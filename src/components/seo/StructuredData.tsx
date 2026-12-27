import React, { useEffect } from 'react';

interface StructuredDataProps {
  id: string;
  data: Record<string, unknown>;
}

/**
 * Injects a single validated JSON-LD script tag into document.head for the current route
 * and cleanly removes it on unmount to prevent duplicate or stale structured data.
 */
export const StructuredData: React.FC<StructuredDataProps> = ({ id, data }) => {
  const serialized = JSON.stringify(data);

  useEffect(() => {
    const scriptId = `ld-json-${id}`;
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = serialized;

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [id, serialized]);

  return null;
};
