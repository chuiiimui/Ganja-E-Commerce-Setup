import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDarkMode } from '../context/DarkModeContext';
import Input from './Input';

/**
 * Global Search Bar Component
 *
 * Features:
 * - Floating label search input (reuses Input component)
 * - Subtle Framer Motion animations on focus/submit
 * - Navigates to /products?search=... on submit
 * - Reads current query from URL so state is in sync
 */
const SearchBar = ({ className = '' }) => {
  const { darkMode } = useDarkMode();
  const navigate = useNavigate();
  const location = useLocation();

  // Read current search from URL query params
  const params = new URLSearchParams(location.search);
  const initialQuery = params.get('search') || '';

  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();

    const nextParams = new URLSearchParams(location.search);
    if (trimmed) {
      nextParams.set('search', trimmed);
    } else {
      nextParams.delete('search');
    }

    navigate(`/products?${nextParams.toString()}`);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className={`flex items-center gap-3 max-w-md w-full ${className}`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex-1">
        <Input
          type="search"
          label="Search products, brands, categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full"
        />
      </div>
      <motion.button
        type="submit"
        className={`
          hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium uppercase tracking-wider
          ${
            darkMode
              ? 'bg-dark-neon-cyan text-dark-deep-charcoal hover:bg-dark-neon-blue'
              : 'bg-gradient-to-r from-accent-red to-accent-purple text-luxury-white hover:from-accent-purple hover:to-accent-red'
          }
          transition-colors duration-300
        `}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Search products"
      >
        Search
      </motion.button>
    </motion.form>
  );
};

export default SearchBar;


