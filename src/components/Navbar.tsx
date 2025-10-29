// src/components/Navbar.tsx
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-[#141414] bg-opacity-95 backdrop-blur-sm z-50">
      <nav className="flex items-center gap-6 px-8 h-16">
        <Link to="/" className="text-2xl font-bold text-red-500">
          MovieX
        </Link>

        <ul className="flex gap-6 text-sm text-gray-300">
          <li>
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/watchlist" className="hover:text-white transition">
              Watchlist
            </Link>
          </li>
          <li>
            <Link to="/favorites" className="hover:text-white transition">
              Favorites
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
