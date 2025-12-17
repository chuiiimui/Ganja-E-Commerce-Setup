import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import axios from 'axios';

/**
 * Products Page Component
 * 
 * Features:
 * - Fetches products from API
 * - Displays products in grid layout
 * - Loading and error states
 */
const Products = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [availableCategories, setAvailableCategories] = useState([]);

  // Read query params for search (and potential future filters)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams(location.search);
        const search = params.get('search') || '';
        const category = params.get('category') || '';

        const apiParams = {};
        if (search) apiParams.search = search;
        if (category) apiParams.category = category;

        const response = await axios.get('/api/products', { params: apiParams });

        setProducts(response.data.data || []);

        // Derive available categories from results (for filter buttons)
        const categories = Array.from(
          new Set((response.data.data || []).map((p) => p.category)),
        ).sort();
        setAvailableCategories(categories);
        setError(null);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [location.search]);

  const handleCategoryChange = (nextCategory) => {
    const params = new URLSearchParams(location.search);

    if (!nextCategory || nextCategory === 'all') {
      params.delete('category');
    } else {
      params.set('category', nextCategory);
    }

    navigate(`/products?${params.toString()}`);
  };

  const params = new URLSearchParams(location.search);
  const activeCategory = params.get('category') || 'all';

  return (
    <div className="min-h-screen">
      {/* Products Section */}
      <section className="section-spacing">
        <div className="container-luxury">
          {/* Category filter */}
          <div className="mb-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <h2 className="text-xl font-serif font-semibold text-luxury-black dark:text-dark-neon-cyan">
                Browse by Category
              </h2>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={activeCategory === 'all' ? 'primary' : 'ghost'}
                  onClick={() => handleCategoryChange('all')}
                  className="text-xs md:text-sm"
                >
                  All
                </Button>
                {availableCategories.map((cat) => (
                  <Button
                    key={cat}
                    variant={activeCategory === cat ? 'primary' : 'ghost'}
                    onClick={() => handleCategoryChange(cat)}
                    className="capitalize text-xs md:text-sm"
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <motion.div
                className="inline-block w-12 h-12 border-4 border-luxury-grey dark:border-dark-medium-charcoal border-t-luxury-black dark:border-t-dark-neon-cyan rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
              <p className="mt-4 text-luxury-charcoal dark:text-dark-medium-charcoal">Loading products...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-red-500 dark:text-red-400 mb-4">{error}</p>
              <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-luxury-charcoal dark:text-dark-medium-charcoal text-lg">No products found.</p>
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
            >
              {products.map((product, index) => (
                <motion.div
                  key={product._id || index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;

