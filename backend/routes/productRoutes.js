import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts
} from '../controllers/productController.js';

const router = express.Router();

/**
 * Product Routes
 * 
 * GET    /api/products           - Get all products (with optional query params)
 * GET    /api/products/featured  - Get featured products
 * GET    /api/products/:id       - Get single product by ID
 * POST   /api/products           - Create new product
 * PUT    /api/products/:id       - Update product
 * DELETE /api/products/:id       - Delete product
 */

// Get all products (with filtering, sorting, pagination)
router.get('/', getAllProducts);

// Get featured products
router.get('/featured', getFeaturedProducts);

// Get single product by ID
router.get('/:id', getProductById);

// Create new product
router.post('/', createProduct);

// Update product
router.put('/:id', updateProduct);

// Delete product
router.delete('/:id', deleteProduct);

export default router;

