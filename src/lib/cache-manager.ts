/**
 * Edge caching logic to wrap fetch calls and DB calls 
 * with Next.js specific revalidate/cache tags.
 */
export const CacheManager = {
  /**
   * Fetches data with specific cache tags for Next.js 13+ App Router
   */
  async fetchWithCache<T>(url: string, tags: string[], revalidate = 3600): Promise<T> {
    const res = await fetch(url, {
      next: {
        tags,
        revalidate
      }
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch from cache manager: ${res.statusText}`);
    }
    
    return res.json();
  },

  /**
   * Generates a stable cache key
   */
  generateKey(prefix: string, identifier: string) {
    return `${prefix}:${identifier}`;
  }
};
