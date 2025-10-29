// src/features/movies/services/watchlistService.ts

const WATCHLIST_KEY = "movie_watchlist_v1";

export const getWatchlist = (): number[] => {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as number[];
  } catch {
    return [];
  }
};

export const isInWatchlist = (id: number): boolean => {
  const list = getWatchlist();
  return list.includes(id);
};

export const addToWatchlist = (id: number): void => {
  const list = getWatchlist();
  if (!list.includes(id)) {
    list.push(id);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
  }
};

export const removeFromWatchlist = (id: number): void => {
  const list = getWatchlist().filter((i) => i !== id);
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
};
