// src/features/movies/components/MovieCard.tsx
import React from "react";
import { useNavigate } from "react-router-dom";

type Movie = {
  id: number;
  title: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
};

type Props = {
  movie: Movie;
  onRemove?: (id: number) => void;
  showRemove?: boolean;
};

const IMG_BASE = "https://image.tmdb.org/t/p/w500";

const MovieCard: React.FC<Props> = ({ movie, onRemove, showRemove = false }) => {
  const navigate = useNavigate();

  return (
    <div
      className="relative group cursor-pointer"
      onClick={() => navigate(`/movie/${movie.id}`)}
      aria-label={`Open ${movie.title} details`}
    >
      {/* Poster */}
      <div className="overflow-hidden rounded-md">
        <img
          src={movie.poster_path ? `${IMG_BASE}${movie.poster_path}` : "/placeholder.png"}
          alt={movie.title}
          className="w-full h-[320px] object-cover transition-transform duration-300 transform group-hover:scale-105 rounded-md"
        />
      </div>

      {/* Overlay on hover */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute inset-0 bg-black/30 rounded-md" />
      </div>

      {/* Title */}
      <div className="mt-2 text-sm text-gray-200 truncate">{movie.title}</div>

      {/* Remove button (positioned top-right) */}
      {showRemove && onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(movie.id);
          }}
          className="absolute top-2 right-2 z-10 bg-black/60 text-white px-2 py-1 text-xs rounded hover:bg-black/80"
          aria-label={`Remove ${movie.title} from favorites`}
        >
          Remove
        </button>
      )}
    </div>
  );
};

export default MovieCard;
