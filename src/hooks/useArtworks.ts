/**
 * Hook for fetching artworks with memory optimization
 */

import { useState, useEffect, useCallback } from 'react';
import { artworkService } from '../services/artworkAPI';

interface Artwork {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  pageUrl: string;
  artist?: string;
  year?: string;
  medium?: string;
  dimensions?: string;
}

interface UseArtworksResult {
  artworks: Artwork[];
  loading: boolean;
  error: string | null;
  searchArtworks: (query: string) => Promise<void>;
  clearResults: () => void;
}

export const useArtworks = (): UseArtworksResult => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchArtworks = useCallback(async (query: string) => {
    if (!query.trim()) {
      setArtworks([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await artworkService.searchArtworks(query, 12);
      setArtworks(results);
    } catch (err) {
      setError('Failed to fetch artworks. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setArtworks([]);
    setError(null);
  }, []);

  return {
    artworks,
    loading,
    error,
    searchArtworks,
    clearResults,
  };
};
