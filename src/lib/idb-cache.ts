import { get, set, del } from 'idb-keyval';

/**
 * Robust wrapper around idb-keyval for offline caching.
 */
export const CacheDB = {
  /**
   * Set a value in IndexedDB
   */
  async setItem<T>(key: string, value: T): Promise<void> {
    try {
      await set(key, value);
    } catch (error) {
      console.warn(`Failed to set item in IndexedDB for key: ${key}`, error);
    }
  },

  /**
   * Get a value from IndexedDB
   */
  async getItem<T>(key: string): Promise<T | null> {
    try {
      const val = await get<T>(key);
      return val ?? null;
    } catch (error) {
      console.warn(`Failed to get item in IndexedDB for key: ${key}`, error);
      return null;
    }
  },

  /**
   * Delete a value from IndexedDB
   */
  async removeItem(key: string): Promise<void> {
    try {
      await del(key);
    } catch (error) {
      console.warn(`Failed to remove item from IndexedDB for key: ${key}`, error);
    }
  },

  /**
   * Cache wrapper that tries network first, then falls back to cache
   */
  async networkFirst<T>(
    key: string,
    fetchFn: () => Promise<T>,
    timeoutMs = 8000
  ): Promise<T> {
    const fetchPromise = new Promise<T>(async (resolve, reject) => {
      try {
        const result = await fetchFn();
        // Fire and forget cache update
        this.setItem(key, result).catch(console.error);
        resolve(result);
      } catch (err) {
        reject(err);
      }
    });

    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error('Network request timed out')), timeoutMs);
    });

    try {
      // Race between fetch and timeout
      return await Promise.race([fetchPromise, timeoutPromise]);
    } catch (error) {
      console.warn(`Network failure for ${key}, attempting cache fallback.`, error);
      const cachedResult = await this.getItem<T>(key);
      if (cachedResult) {
        return cachedResult;
      }
      throw error;
    }
  },
};
