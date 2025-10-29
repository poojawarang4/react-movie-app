import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../features/movies/pages/HomePage";
import MovieDetailsPage from "../features/movies/pages/MovieDetailsPage";
import Layout from "../components/Layout";
import WatchlistPage from "../features/movies/pages/WatchlistPage";
import FavoritesPage from "../features/movies/pages/FavoritesPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default AppRoutes;
