import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useDarkMode } from '../context/DarkModeContext';

/**
 * Animated Product Card Component
 * 
 * Animation Features:
 * - Magnetic hover effect using mouse position
 * - Lift and scale on hover (z-index change, 1.05x scale)
 * - Heavy shadow on hover
 * - Quick Add buttons slide up from bottom on hover
 * - Smooth spring physics for premium feel
 */
const ProductCard = ({ product }) => {
  const { darkMode } = useDarkMode();
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position tracking for magnetic effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring configuration for smooth, natural movement
  const springConfig = { damping: 25, stiffness: 200 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7.5, -7.5]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7.5, 7.5]), springConfig);

  // Handle mouse movement for magnetic effect
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset position smoothly
    x.set(0);
    y.set(0);
  };

  // Animation variants
  const cardVariants = {
    initial: { scale: 1, y: 0 },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20
      }
    }
  };

  const imageVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20
      }
    }
  };

  const buttonVariants = {
    initial: { y: 20, opacity: 0 },
    hover: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 25,
        delay: 0.1
      }
    }
  };

  const discountBadgeVariants = {
    initial: { scale: 0, rotate: -180 },
    hover: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 500,
        damping: 25
      }
    }
  };

  return (
    <motion.div
      className="relative group"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial="initial"
      whileHover="hover"
    >
      <motion.div
        className="relative overflow-hidden rounded-lg bg-luxury-white dark:bg-dark-charcoal border border-luxury-grey dark:border-dark-medium-charcoal cursor-pointer"
        variants={cardVariants}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          zIndex: isHovered ? 50 : 1,
        }}
      >
        {/* Discount Badge */}
        {product.originalPrice && product.originalPrice > product.price && (
          <motion.div
            className="absolute top-4 right-4 z-10 bg-accent-red dark:bg-dark-neon-cyan text-luxury-white dark:text-dark-deep-charcoal px-3 py-1 rounded-full text-xs font-semibold"
            variants={discountBadgeVariants}
          >
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </motion.div>
        )}

        {/* Product Image Container */}
        <div className="relative overflow-hidden aspect-square bg-luxury-light-grey dark:bg-dark-medium-charcoal">
          <motion.img
            src={product.images[0] || '/placeholder.jpg'}
            alt={product.name}
            className="w-full h-full object-cover"
            variants={imageVariants}
          />
          
          {/* Overlay gradient on hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />
        </div>

        {/* Product Info */}
        <div className="p-6 space-y-3">
          {/* Category / Brand */}
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs uppercase tracking-wider text-luxury-charcoal dark:text-white font-medium">
              {product.category}
            </p>
            {product.brand && (
              <p className="text-xs tracking-wide text-luxury-dark-grey dark:text-white/80">
                {product.brand}
              </p>
            )}
          </div>

          {/* Product Name */}
          <h3 className="text-lg font-serif font-semibold text-luxury-black dark:text-white line-clamp-2">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-luxury-black dark:text-white">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-luxury-charcoal dark:text-white/60 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Rating */}
          {product.rating > 0 && (
            <div className="flex items-center gap-1">
              <span className="text-sm text-luxury-charcoal dark:text-white/80">
                ⭐ {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-luxury-medium-grey dark:text-white/60">
                ({product.reviewCount} reviews)
              </span>
            </div>
          )}
        </div>

        {/* Quick Action Buttons - Slide up on hover */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-4 bg-luxury-white dark:bg-dark-charcoal border-t border-luxury-grey dark:border-dark-medium-charcoal"
          variants={buttonVariants}
          style={{ transform: 'translateZ(20px)' }}
        >
          <div className="flex gap-2">
            {/* Primary CTA: view on external marketplace if available */}
            <motion.a
              href={product.externalUrl || '#'}
              target={product.externalUrl ? '_blank' : undefined}
              rel={product.externalUrl ? 'noopener noreferrer' : undefined}
              className="flex-1 inline-flex items-center justify-center bg-gradient-to-r from-accent-red to-accent-purple dark:bg-dark-neon-cyan text-luxury-white dark:text-dark-deep-charcoal py-3 px-4 rounded-md font-medium text-sm uppercase tracking-wider hover:from-accent-purple hover:to-accent-red dark:hover:bg-dark-neon-blue transition-colors"
              whileHover={{ scale: 0.98 }}
              whileTap={{ scale: 0.95 }}
            >
              {product.source === 'amazon'
                ? 'View on Amazon'
                : product.source === 'flipkart'
                ? 'View on Flipkart'
                : 'View Product'}
            </motion.a>

            {/* Secondary CTA: wishlist / like */}
            <motion.button
              type="button"
              className="p-3 border border-luxury-grey dark:border-dark-medium-charcoal rounded-md hover:bg-luxury-light-grey dark:hover:bg-dark-medium-charcoal transition-colors"
              whileHover={{ scale: 0.98, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open product in new tab"
              onClick={() => {
                if (product.externalUrl) {
                  window.open(product.externalUrl, '_blank', 'noopener,noreferrer');
                }
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </motion.button>
          </div>
        </motion.div>

        {/* Heavy shadow on hover */}
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{
            opacity: 1,
            boxShadow: darkMode
              ? '0 25px 50px -12px rgba(0, 255, 255, 0.25)'
              : '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default ProductCard;

