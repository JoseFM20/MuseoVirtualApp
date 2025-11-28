/**
 * Museum Data Service
 * Uses curated static data of famous masterpieces
 * No API calls - completely offline friendly
 */

import { museumData, type Artwork as ArtworkData } from '../data/museumData';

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

class ArtworkService {
  private requestCache: Map<string, Artwork[]> = new Map();

  async searchArtworks(
    query: string,
    limit: number = 10
  ): Promise<Artwork[]> {
    // Check memory cache first
    if (this.requestCache.has(query)) {
      return this.requestCache.get(query)!;
    }

    try {
      console.log(`Searching local museum data for: ${query}`);
      
      const queryLower = query.toLowerCase();
      
      // Filter museum data by title or artist only
      const filtered = museumData.filter(artwork => 
        artwork.title.toLowerCase().includes(queryLower) ||
        artwork.artist.toLowerCase().includes(queryLower)
      );

      console.log(`Found ${filtered.length} matching artworks`);
      
      // Convert to app format and limit results
      const artworks: Artwork[] = filtered.slice(0, limit).map(art => ({
        id: art.id.toString(),
        title: art.title,
        description: art.description,
        imageUrl: art.imageUrl,
        pageUrl: art.pageUrl,
        artist: art.artist,
        year: art.year,
        medium: art.medium,
        dimensions: art.dimensions,
      }));

      console.log(`Returning ${artworks.length} artworks`);

      // Cache results
      if (artworks.length > 0) {
        this.requestCache.set(query, artworks);
      }

      return artworks;
    } catch (error) {
      console.error('Museum search error:', error);
      return [];
    }
  }

  clearCache(): void {
    this.requestCache.clear();
  }
}

export const artworkService = new ArtworkService();
