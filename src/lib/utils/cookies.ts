/**
 * Cookie utility functions for client-side cookie management
 */

export const cookies = {
  /**
   * Set a cookie
   * @param name Cookie name
   * @param value Cookie value
   * @param days Days until expiration (default: 7)
   */
  set: (name: string, value: string, days: number = 7): void => {
    const maxAge = days * 24 * 60 * 60; // Convert days to seconds
    document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  },

  /**
   * Get a cookie value
   * @param name Cookie name
   * @returns Cookie value or null if not found
   */
  get: (name: string): string | null => {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  },

  /**
   * Delete a cookie
   * @param name Cookie name
   */
  delete: (name: string): void => {
    document.cookie = `${name}=; path=/; max-age=0`;
  },

  /**
   * Check if a cookie exists
   * @param name Cookie name
   * @returns true if cookie exists
   */
  exists: (name: string): boolean => {
    return cookies.get(name) !== null;
  }
};
