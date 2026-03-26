import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import * as favoritesService from '../services/favoritesService';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  /* ── Fetch favorites on auth change ── */
  useEffect(() => {
    if (!isAuthenticated) {
      setFavoriteIds(new Set());
      return;
    }

    let cancelled = false;

    const fetchFavorites = async () => {
      setLoading(true);
      try {
        const { data } = await favoritesService.getFavorites();
        if (!cancelled) {
          setFavoriteIds(new Set(data.favorites.map((f) => f.id)));
        }
      } catch {
        // Favorites fetch failed — keep empty
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchFavorites();
    return () => { cancelled = true; };
  }, [isAuthenticated]);

  /* ── Optimistic toggle ── */
  const toggleFavorite = useCallback(
    async (itemId) => {
      const wasFavorite = favoriteIds.has(itemId);
      const next = new Set(favoriteIds);

      if (wasFavorite) {
        next.delete(itemId);
        setFavoriteIds(next);
        try {
          await favoritesService.removeFavorite(itemId);
        } catch {
          // Revert
          setFavoriteIds((prev) => new Set([...prev, itemId]));
          throw new Error('Failed to remove favorite');
        }
      } else {
        next.add(itemId);
        setFavoriteIds(next);
        try {
          await favoritesService.addFavorite(itemId);
        } catch {
          // Revert
          setFavoriteIds((prev) => {
            const reverted = new Set(prev);
            reverted.delete(itemId);
            return reverted;
          });
          throw new Error('Failed to add favorite');
        }
      }
    },
    [favoriteIds]
  );

  const isFavorite = useCallback(
    (itemId) => favoriteIds.has(itemId),
    [favoriteIds]
  );

  const value = {
    favoriteIds,
    loading,
    toggleFavorite,
    isFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
