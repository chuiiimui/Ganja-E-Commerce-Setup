import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDarkMode } from '../context/DarkModeContext';
import SearchBar from './SearchBar';

/**
 * Global Header + Navigation Bar
 *
 * Features:
 * - Brand logo/title
 * - Navigation links (Home, Products)
 * - Global search bar
 * - Dark mode toggle
 */
const Header = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-luxury-white/80 dark:bg-dark-navy/80 backdrop-blur-md border-b border-luxury-grey dark:border-dark-navy-light">
      <div className="container-luxury py-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 focus:outline-none"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="h-8 w-8 rounded-full bg-luxury-black dark:bg-white flex items-center justify-center text-luxury-white dark:text-dark-navy font-semibold text-lg">
                G
              </span>
              <span className="text-xl font-serif font-bold text-luxury-black dark:text-white">
                Ganja E-Commerce
              </span>
            </motion.button>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-6 text-sm font-medium">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative pb-1 transition-colors ${
                  isActive
                    ? 'text-accent-red dark:text-dark-neon-cyan'
                    : 'text-luxury-charcoal dark:text-dark-light-charcoal hover:text-accent-purple dark:hover:text-dark-neon-cyan'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full transition-all ${
                      isActive
                        ? 'w-full bg-accent-red dark:bg-dark-neon-cyan'
                        : 'w-0 bg-accent-red dark:bg-dark-neon-cyan group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `relative pb-1 transition-colors ${
                  isActive
                    ? 'text-accent-red dark:text-dark-neon-cyan'
                    : 'text-luxury-charcoal dark:text-dark-light-charcoal hover:text-accent-purple dark:hover:text-dark-neon-cyan'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Products</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full transition-all ${
                      isActive
                        ? 'w-full bg-accent-red dark:bg-dark-neon-cyan'
                        : 'w-0 bg-accent-red dark:bg-dark-neon-cyan group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `relative pb-1 transition-colors ${
                  isActive
                    ? 'text-accent-red dark:text-dark-neon-cyan'
                    : 'text-luxury-charcoal dark:text-dark-light-charcoal hover:text-accent-purple dark:hover:text-dark-neon-cyan'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Login</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full transition-all ${
                      isActive
                        ? 'w-full bg-accent-red dark:bg-dark-neon-cyan'
                        : 'w-0 bg-accent-red dark:bg-dark-neon-cyan group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
          </nav>

          {/* Search + Dark Mode Toggle */}
          <div className="flex items-center justify-end gap-3 md:min-w-[280px]">
            <SearchBar className="hidden md:flex" />

            <motion.button
              onClick={toggleDarkMode}
              className="p-2 rounded-md hover:bg-luxury-light-grey dark:hover:bg-dark-medium-charcoal transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <svg className="w-6 h-6 text-dark-neon-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-luxury-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </motion.button>
          </div>

          {/* Mobile search bar (full width) */}
          <div className="md:hidden">
            <SearchBar className="w-full" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


