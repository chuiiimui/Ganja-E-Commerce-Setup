import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

/**
 * Global Layout
 *
 * Wraps all pages with:
 * - Header (navigation + search + dark mode)
 * - Footer
 * - Consistent background and spacing
 */
const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-luxury-white dark:bg-dark-deep-charcoal transition-colors duration-300">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;


