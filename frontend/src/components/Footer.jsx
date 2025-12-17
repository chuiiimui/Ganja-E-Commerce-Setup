import { motion } from 'framer-motion';
import { useDarkMode } from '../context/DarkModeContext';

/**
 * Global Footer
 *
 * Features:
 * - Minimalist luxury styling
 * - Quick links and social placeholders
 * - Subtle fade/slide-in animation
 */
const Footer = () => {
  const { darkMode } = useDarkMode();

  return (
    <footer className="border-t border-luxury-grey dark:border-dark-navy-light bg-luxury-off-white dark:bg-dark-navy mt-12">
      <div className="container-luxury">
        <motion.div
          className="py-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h3 className="text-xl font-serif font-semibold text-luxury-black dark:text-white">
              Ganja E-Commerce
            </h3>
            <p className="mt-3 text-sm text-luxury-charcoal dark:text-white/70 max-w-sm">
              Curated minimalist luxury pieces from leading marketplaces, brought together in a single, animated
              experience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 text-sm">
            <div>
              <h4 className="font-semibold text-luxury-black dark:text-white mb-3">Explore</h4>
              <ul className="space-y-2 text-luxury-charcoal dark:text-white/70">
                <li>New Arrivals</li>
                <li>Best Sellers</li>
                <li>Editor&apos;s Picks</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-luxury-black dark:text-white mb-3">Support</h4>
              <ul className="space-y-2 text-luxury-charcoal dark:text-white/70">
                <li>Help Center</li>
                <li>Shipping &amp; Returns</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-luxury-black dark:text-white mb-3">Connect</h4>
              <ul className="space-y-2 text-luxury-charcoal dark:text-white/70">
                <li>Instagram</li>
                <li>Twitter</li>
                <li>LinkedIn</li>
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="py-4 border-t border-luxury-grey/60 dark:border-dark-navy-light/60 flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs text-luxury-charcoal dark:text-white/60">
          <span>© {new Date().getFullYear()} Ganja E-Commerce. All rights reserved.</span>
          <span>Designed with minimalism &amp; motion.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


