import { motion } from 'framer-motion';
import { useDarkMode } from '../context/DarkModeContext';
import ProductCard from './ProductCard';

/**
 * Hero Component
 * 
 * Features:
 * - Animated hero section with title and description
 * - Showcase of featured products using ProductCard components
 * - Smooth fade-in and slide-up animations
 * - Responsive grid layout
 */
const Hero = ({ featuredProducts = [] }) => {
  const { darkMode } = useDarkMode();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  // Sample products if none provided (for demo purposes)
  const sampleProducts = featuredProducts.length > 0 ? featuredProducts : [
    {
      _id: '1',
      name: 'Premium Product One',
      description: 'Luxury crafted with attention to detail',
      price: 299.99,
      originalPrice: 399.99,
      images: ['https://via.placeholder.com/400'],
      category: 'premium',
      rating: 4.5,
      reviewCount: 120,
      inStock: true
    },
    {
      _id: '2',
      name: 'Elegant Collection Item',
      description: 'Sophisticated design meets functionality',
      price: 199.99,
      images: ['https://via.placeholder.com/400'],
      category: 'collection',
      rating: 4.8,
      reviewCount: 89,
      inStock: true
    },
    {
      _id: '3',
      name: 'Minimalist Essential',
      description: 'Clean lines, timeless appeal',
      price: 149.99,
      originalPrice: 199.99,
      images: ['https://via.placeholder.com/400'],
      category: 'essentials',
      rating: 4.7,
      reviewCount: 156,
      inStock: true
    },
    {
      _id: '4',
      name: 'Luxury Classic',
      description: 'Where tradition meets innovation',
      price: 449.99,
      images: ['https://via.placeholder.com/400'],
      category: 'classic',
      rating: 5.0,
      reviewCount: 203,
      inStock: true
    }
  ];

  return (
    <section className="section-spacing">
      <div className="container-luxury">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-16"
        >
          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 text-luxury-black dark:text-dark-neon-cyan"
          >
            Minimalist Luxury
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-luxury-charcoal dark:text-dark-medium-charcoal max-w-3xl mx-auto mb-4"
          >
            Where elegance meets innovation
          </motion.p>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-luxury-medium-grey dark:text-dark-light-charcoal max-w-2xl mx-auto"
          >
            Discover our curated collection of premium products, designed with meticulous attention to detail and crafted for those who appreciate the finer things in life.
          </motion.p>
        </motion.div>

        {/* Featured Products Grid - highlights a curated set of items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {sampleProducts.map((product, index) => (
            <motion.div
              key={product._id || index}
              variants={itemVariants}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

