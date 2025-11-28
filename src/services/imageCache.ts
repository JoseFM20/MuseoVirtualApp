/**
 * Image Cache Service - Simplified Version
 * Uses memory cache only to avoid storage bloat
 * Actual image caching handled by expo-image
 */

interface CacheEntry {
  url: string;
  timestamp: number;
}

const MAX_ENTRIES = 100;

class ImageCacheManager {
  private cache: Map<string, CacheEntry> = new Map();

  async initialize() {
    // Simplified initialization - no persistent storage
    console.log('Image cache initialized (memory only)');
  }

  async getCachedImage(url: string): Promise<string | null> {
    if (this.cache.has(url)) {
      const entry = this.cache.get(url)!;
      // Update timestamp for LRU
      entry.timestamp = Date.now();
      return url; // Return URL for expo-image to load
    }
    return null;
  }

  async setCachedImage(url: string, imageData: string): Promise<void> {
    // Simplified - just track URLs in memory
    if (this.cache.size >= MAX_ENTRIES) {
      this.removeLRUEntry();
    }

    const entry: CacheEntry = {
      url,
      timestamp: Date.now(),
    };

    this.cache.set(url, entry);
  }

  // Alias for setCachedImage
  async cacheImage(url: string, imageData: string): Promise<void> {
    return this.setCachedImage(url, imageData);
  }

  private removeLRUEntry(): void {
    let oldestKey: string | null = null;
    let oldestTime = Date.now();

    for (const [key, entry] of this.cache.entries()) {
      if (entry.timestamp < oldestTime) {
        oldestTime = entry.timestamp;
        oldestKey = key;
      }
    }

    if (oldestKey) {
      this.cache.delete(oldestKey);
    }
  }

  async clearCache(): Promise<void> {
    this.cache.clear();
  }

  getCacheStats() {
    return {
      size: this.cache.size * 1000, // Approximate size
      entries: this.cache.size,
      maxSize: 50 * 1024 * 1024,
      maxEntries: MAX_ENTRIES,
    };
  }
}

export const imageCacheManager = new ImageCacheManager();
