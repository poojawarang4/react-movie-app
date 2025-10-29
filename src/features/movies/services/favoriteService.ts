// src/features/movies/services/favoriteService.ts
const FAVORITES_KEY = "movie_favorites_v1";

export const getFavorites = (): number[] => {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as number[];
  } catch {
    return [];
  }
};

export const isFavorite = (id: number): boolean => {
  const list = getFavorites();
  return list.includes(id);
};

export const addToFavorites = (id: number): void => {
  const list = getFavorites();
  if (!list.includes(id)) {
    list.push(id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  }
};

export const removeFromFavorites = (id: number): void => {
  const list = getFavorites().filter((i) => i !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
};
