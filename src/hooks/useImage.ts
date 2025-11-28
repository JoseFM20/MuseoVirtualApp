/**
 * Hook for lazy loading images with caching and optimization
 */

import { useState, useEffect } from 'react';
import { imageCacheManager } from '../services/imageCache';
import { imageOptimization } from '../services/imageOptimization';

interface UseImageResult {
  imageUri: string | null;
  loading: boolean;
  error: string | null;
}

export const useImage = (url: string): UseImageResult => {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let controller: AbortController | null = null;

    const loadImage = async () => {
      if (!url) return;

      setLoading(true);

      try {
        // Check if URL is already cached in memory
        const cached = await imageCacheManager.getCachedImage(url);
        if (cached && mounted) {
          setImageUri(cached);
          setError(null);
          setLoading(false);
          return;
        }

        // If not cached, just track it and use URL directly
        // expo-image handles native caching automatically
        try {
          controller = new AbortController();
          const timeoutId = setTimeout(() => controller?.abort(), 10000);

          const response = await fetch(url, {
            signal: controller.signal,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
          });

          clearTimeout(timeoutId);

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          // Cache URL in memory for quick access
          await imageCacheManager.cacheImage(url, url);
          console.log('Image URL tracked:', url);
          
          if (mounted) {
            setImageUri(url);
            setError(null);
            setLoading(false);
          }
        } catch (fetchError) {
          console.log('Fetch error:', fetchError);
          // Still use URL, expo-image will handle it
          if (mounted) {
            setImageUri(url);
            setError(null);
            setLoading(false);
          }
        }
      } catch (err) {
        if (mounted) {
          console.error('Image load error:', err);
          setImageUri(url);
          setLoading(false);
        }
      }
    };

    loadImage();

    return () => {
      mounted = false;
      controller?.abort();
    };
  }, [url]);

  return { imageUri, loading, error };
};
