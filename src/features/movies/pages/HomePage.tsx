import useMovies from "../hooks/useMovies";
import { Link } from "react-router-dom";

const IMG_BASE = "https://image.tmdb.org/t/p/w500";

const HomePage = () => {
  const { movies, loading } = useMovies();

  if (loading) return <div className="p-6">Loading movies...</div>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
      {movies.map((movie) => (
        <Link key={movie.id} to={`/movie/${movie.id}`} className="group">
          <img
            src={`${IMG_BASE}${movie.poster_path}`}
            alt={movie.title}
            className="rounded-md transition-transform duration-300 group-hover:scale-110"
          />
        </Link>
      ))}
    </div>
  );
};

export default HomePage;
