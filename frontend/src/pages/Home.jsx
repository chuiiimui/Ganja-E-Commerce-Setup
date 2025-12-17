import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

/**
 * Home Page Component
 * 
 * Features:
 * - Hero section with featured products
 * - Dark mode toggle button
 * - Smooth page transitions
 */
const Home = () => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/products', {
          params: { featured: 'true', limit: 12 },
        });

        const data = response.data.data || [];
        setFeaturedProducts(data);

        // Build unique category list from featured products
        const cats = Array.from(new Set(data.map((p) => p.category))).sort();
        setCategories(cats);
        setError(null);
      } catch (err) {
        console.error('Error loading featured products:', err);
        setError('Failed to load featured products.');
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  // Update filtered list when activeCategory or featuredProducts change
  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredProducts(featuredProducts);
    } else {
      setFilteredProducts(
        featuredProducts.filter((p) => p.category === activeCategory),
      );
    }
  }, [activeCategory, featuredProducts]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero featuredProducts={filteredProducts} />

      {/* Category filter + curated grid */}
      <section className="section-spacing">
        <div className="container-luxury">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h2 className="text-2xl font-serif font-semibold text-luxury-black dark:text-dark-neon-cyan">
                Featured Categories
              </h2>
              <p className="mt-1 text-sm text-luxury-charcoal dark:text-dark-medium-charcoal">
                Explore minimalist luxury pieces curated across categories.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant={activeCategory === 'all' ? 'primary' : 'ghost'}
                onClick={() => setActiveCategory('all')}
                className="text-xs md:text-sm"
              >
                All
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? 'primary' : 'ghost'}
                  onClick={() => setActiveCategory(cat)}
                  className="capitalize text-xs md:text-sm"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <motion.div
                className="inline-block w-10 h-10 border-4 border-luxury-grey dark:border-dark-medium-charcoal border-t-luxury-black dark:border-t-dark-neon-cyan rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
              <p className="mt-3 text-sm text-luxury-charcoal dark:text-dark-medium-charcoal">
                Loading featured collections...
              </p>
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <p className="text-red-500 dark:text-red-400 mb-4">{error}</p>
              <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-luxury-charcoal dark:text-dark-medium-charcoal text-lg">
                No featured products found in this category.
              </p>
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product._id || index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section-spacing bg-luxury-light-grey dark:bg-dark-charcoal">
        <div className="container-luxury text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-luxury-black dark:text-dark-neon-cyan">
              Experience Luxury Redefined
            </h2>
            <p className="text-lg text-luxury-charcoal dark:text-dark-medium-charcoal mb-8 max-w-2xl mx-auto">
              Discover our curated collection of premium products sourced from leading marketplaces, each piece carefully selected to elevate your lifestyle.
            </p>
            <Button
              variant="primary"
              magnetic
              onClick={() => navigate('/products')}
            >
              Explore Collection
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

