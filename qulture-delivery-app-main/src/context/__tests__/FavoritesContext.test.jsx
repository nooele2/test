import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { FavoritesProvider, useFavorites } from '../FavoritesContext';
import { AuthProvider } from '../AuthContext';

// Mock services
vi.mock('../../services/favoritesService', () => ({
  getFavorites: vi.fn().mockResolvedValue({ data: { favorites: [] } }),
  addFavorite: vi.fn().mockResolvedValue({}),
  removeFavorite: vi.fn().mockResolvedValue({}),
}));

vi.mock('../../services/authService', () => ({
  isAuthenticated: vi.fn().mockReturnValue(false),
  clearTokens: vi.fn(),
  storeTokens: vi.fn(),
}));

import * as favoritesService from '../../services/favoritesService';

function wrapper({ children }) {
  return (
    <AuthProvider>
      <FavoritesProvider>{children}</FavoritesProvider>
    </AuthProvider>
  );
}

describe('FavoritesContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('starts with empty favoriteIds', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    expect(result.current.favoriteIds.size).toBe(0);
  });

  it('toggleFavorite adds an item id', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    await act(async () => {
      await result.current.toggleFavorite('item-1');
    });

    expect(result.current.favoriteIds.has('item-1')).toBe(true);
    expect(favoritesService.addFavorite).toHaveBeenCalledWith('item-1');
  });

  it('toggleFavorite removes a previously-added item', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // Add
    await act(async () => {
      await result.current.toggleFavorite('item-1');
    });
    expect(result.current.favoriteIds.has('item-1')).toBe(true);

    // Remove
    await act(async () => {
      await result.current.toggleFavorite('item-1');
    });
    expect(result.current.favoriteIds.has('item-1')).toBe(false);
    expect(favoritesService.removeFavorite).toHaveBeenCalledWith('item-1');
  });

  it('isFavorite returns correct boolean', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    expect(result.current.isFavorite('item-1')).toBe(false);

    await act(async () => {
      await result.current.toggleFavorite('item-1');
    });

    expect(result.current.isFavorite('item-1')).toBe(true);
  });

  it('reverts on API failure when adding', async () => {
    favoritesService.addFavorite.mockRejectedValueOnce(new Error('Network'));

    const { result } = renderHook(() => useFavorites(), { wrapper });

    await expect(
      act(async () => {
        await result.current.toggleFavorite('item-1');
      })
    ).rejects.toThrow('Failed to add favorite');

    // Should have reverted
    expect(result.current.favoriteIds.has('item-1')).toBe(false);
  });

  it('reverts on API failure when removing', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // Add first
    await act(async () => {
      await result.current.toggleFavorite('item-1');
    });
    expect(result.current.favoriteIds.has('item-1')).toBe(true);

    // Fail on remove
    favoritesService.removeFavorite.mockRejectedValueOnce(new Error('Network'));

    await expect(
      act(async () => {
        await result.current.toggleFavorite('item-1');
      })
    ).rejects.toThrow('Failed to remove favorite');

    // Should have reverted — item still in favorites
    expect(result.current.favoriteIds.has('item-1')).toBe(true);
  });

  it('throws when used outside FavoritesProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useFavorites());
    }).toThrow('useFavorites must be used within a FavoritesProvider');

    spy.mockRestore();
  });
});
