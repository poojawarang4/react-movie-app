// src/features/movies/pages/WatchlistPage.tsx
import React, { useEffect, useState } from "react";
import { getWatchlist, removeFromWatchlist } from "../services/watchlistService";
import { getMovieDetails } from "../services/movieService";
import MovieCard from "../components/MovieCard";
import { useLocation } from "react-router-dom";

type Movie = {
  id: number;
  title: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
};

const WatchlistPage: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const location = useLocation();

useEffect(() => {
  const load = async () => {
    setLoading(true);
    try {
      const ids = getWatchlist();
      if (ids.length === 0) {
        setMovies([]);
        return;
      }

      const promises = ids.map((id) => getMovieDetails(String(id)));
      const results = await Promise.all(promises);

      const mapped = results.map((r) => ({
        id: r.id,
        title: r.title,
        poster_path: r.poster_path,
        backdrop_path: r.backdrop_path,
        release_date: r.release_date,
      }));

      setMovies(mapped);
    } finally {
      setLoading(false);
    }
  };

  load();
}, [location.pathname]);


  const handleRemove = (id: number) => {
    removeFromWatchlist(id);
    setMovies((prev) => prev.filter((m) => m.id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0b0b] text-gray-400">
        Loading watchlist...
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="min-h-screen p-8 bg-[#0b0b0b] text-gray-300">
        <h2 className="text-2xl font-bold mb-4">Your Watchlist</h2>
        <p className="text-gray-400">You have no movies in your watchlist.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-[#0b0b0b] text-white">
      <h2 className="text-2xl font-bold mb-6">Watchlist</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} onRemove={handleRemove} showRemove />
        ))}
      </div>
    </div>
  );
};

export default WatchlistPage;
