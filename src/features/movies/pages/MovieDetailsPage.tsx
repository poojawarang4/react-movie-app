// src/features/movies/pages/MovieDetailsPage.tsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useMovieDetails from "../hooks/useMovieDetails";
import useIsMobile from "../../../hooks/useIsMobile";

import {
  addToWatchlist,
  isInWatchlist,
  removeFromWatchlist,
} from "../services/watchlistService";

import {
  addToFavorites,
  removeFromFavorites,
  isFavorite,
} from "../services/favoriteService";

const IMG_BASE = "https://image.tmdb.org/t/p/original"; // large background
const POSTER_BASE = "https://image.tmdb.org/t/p/w500";

const MovieDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { movie, loading } = useMovieDetails(id || "");

  const [added, setAdded] = useState(false);
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    if (!id) return;
    setAdded(isInWatchlist(Number(id)));
    setFavorited(isFavorite(Number(id)));
  }, [id]);

  if (loading || !movie) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 bg-[#0b0b0b]">
        Loading movie...
      </div>
    );
  }

  // ---------------- WATCHLIST HANDLER ----------------
  const handleAddToWatchlist = () => {
    if (!id) return;
    const movieId = Number(id);

    if (isInWatchlist(movieId)) {
      removeFromWatchlist(movieId);
      setAdded(false);
    } else {
      addToWatchlist(movieId);
      setAdded(true);
    }
  };

  // ---------------- FAVORITE HANDLER ----------------
  const handleToggleFavorite = () => {
    if (!id) return;
    const movieId = Number(id);

    if (isFavorite(movieId)) {
      removeFromFavorites(movieId);
      setFavorited(false);
    } else {
      addToFavorites(movieId);
      setFavorited(true);
    }
  };

  // ---------------- DESKTOP VIEW ----------------
  const DesktopModal: React.FC = () => (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center p-6 overflow-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${movie.title} details`}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => navigate(-1)}
      />

      <div className="relative z-10 max-w-6xl w-full rounded-lg overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row bg-gradient-to-r from-black/80 via-transparent to-transparent">
          <div className="md:w-1/3 w-full p-6 flex items-center justify-center">
            <img
              src={`${POSTER_BASE}${movie.poster_path}`}
              alt={movie.title}
              className="rounded-lg shadow-xl max-h-[70vh] object-contain"
            />
          </div>

          <div className="md:w-2/3 w-full p-6 text-white">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-2">
              {movie.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
              <span>{movie.release_date}</span>
              <span>•</span>
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
              <span>•</span>
              <span>{movie.runtime ? `${movie.runtime}m` : "—"}</span>
            </div>

            <p className="text-gray-200 leading-relaxed mb-6 max-w-prose">
              {movie.overview || "No overview available."}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {/* WATCHLIST BUTTON */}
              <button
                onClick={handleAddToWatchlist}
                className={`px-5 py-3 rounded-md text-black font-semibold transition ${
                  added
                    ? "bg-gray-300"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {added ? "Remove from Watchlist" : "Add to Watchlist"}
              </button>

              {/* FAVORITE BUTTON */}
              <button
                onClick={handleToggleFavorite}
                className="px-5 py-3 rounded-md border border-yellow-400 text-yellow-300 hover:bg-yellow-500/10 transition"
              >
                {favorited ? "★ Favorited" : "☆ Add to Favorites"}
              </button>

              <a
                href={`https://www.themoviedb.org/movie/${movie.id}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3 rounded-md border border-gray-600 text-sm text-gray-200 hover:bg-white/5"
              >
                Play Trailer
              </a>

              <button
                onClick={() => navigate(-1)}
                className="ml-auto text-sm text-gray-400 hover:text-white"
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ---------------- MOBILE VIEW ----------------
  const MobilePage: React.FC = () => (
    <div className="min-h-screen bg-black text-white">
      <div
        className="relative w-full h-[55vh] overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.9)), url(${IMG_BASE}${
            movie.backdrop_path || movie.poster_path
          })`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          className="absolute left-4 top-6 text-white bg-black/40 px-3 py-1 rounded"
        >
          ← Back
        </button>
      </div>

      <div className="p-6 -mt-16">
        <div className="flex gap-4 items-start">
          <img
            src={`${POSTER_BASE}${movie.poster_path}`}
            alt={movie.title}
            className="w-28 rounded-md shadow-lg"
          />

          <div className="flex-1">
            <h2 className="text-2xl font-bold">{movie.title}</h2>
            <div className="text-sm text-gray-300 mt-1">
              {movie.release_date} • ⭐ {movie.vote_average?.toFixed(1)}
            </div>

            <div className="mt-4 flex gap-3 flex-wrap">
              <button
                onClick={handleAddToWatchlist}
                className={`px-4 py-2 rounded-md text-black font-semibold ${
                  added
                    ? "bg-gray-300"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {added ? "Remove" : "Watchlist"}
              </button>

              <button
                onClick={handleToggleFavorite}
                className="px-4 py-2 rounded-md border border-yellow-400 text-yellow-300"
              >
                {favorited ? "★ Favorited" : "☆ Favorite"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return isMobile ? <MobilePage /> : <DesktopModal />;
};

export default MovieDetailsPage;
