import mongoose from 'mongoose';

/**
 * Product Schema
 * Defines the structure for product documents in MongoDB
 * 
 * Features:
 * - Comprehensive product information
 * - Image URLs array for multiple product images
 * - Stock management
 * - Category and tags for filtering
 * - Timestamps for creation/update tracking
 */
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [200, 'Product name cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative']
  },
  originalPrice: {
    type: Number,
    min: [0, 'Original price cannot be negative'],
    validate: {
      validator: function(value) {
        // Original price should be greater than or equal to current price
        return !value || value >= this.price;
      },
      message: 'Original price must be greater than or equal to current price'
    }
  },
  images: {
    type: [String],
    required: [true, 'At least one product image is required'],
    validate: {
      validator: function(images) {
        return images.length > 0;
      },
      message: 'At least one product image is required'
    }
  },
  category: {
    type: String,
    required: [true, 'Product category is required'],
    trim: true,
    lowercase: true
  },
  // Brand name (e.g. Apple, Samsung, Titan)
  brand: {
    type: String,
    trim: true
  },
  // Source marketplace (used to show \"View on Amazon\" / \"View on Flipkart\")
  source: {
    type: String,
    enum: ['amazon', 'flipkart', 'other'],
    default: 'other'
  },
  // External product URL on Amazon / Flipkart / other ecommerce sites
  externalUrl: {
    type: String,
    trim: true
  },
  tags: {
    type: [String],
    default: [],
    trim: true
  },
  stock: {
    type: Number,
    required: [true, 'Stock quantity is required'],
    min: [0, 'Stock cannot be negative'],
    default: 0
  },
  inStock: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    min: [0, 'Rating cannot be less than 0'],
    max: [5, 'Rating cannot exceed 5'],
    default: 0
  },
  reviewCount: {
    type: Number,
    min: 0,
    default: 0
  },
  sku: {
    type: String,
    unique: true,
    sparse: true, // Allows multiple documents with null/undefined SKU
    trim: true,
    uppercase: true
  }
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt fields
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
productSchema.index({ name: 'text', description: 'text' }); // Text search
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ featured: 1 });
productSchema.index({ createdAt: -1 });

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

// Pre-save middleware to update inStock based on stock quantity
productSchema.pre('save', function(next) {
  this.inStock = this.stock > 0;
  next();
});

// Static method to find featured products
productSchema.statics.findFeatured = function() {
  return this.find({ featured: true, inStock: true }).sort({ createdAt: -1 });
};

// Instance method to check if product is on sale
productSchema.methods.isOnSale = function() {
  return this.originalPrice && this.originalPrice > this.price;
};

const Product = mongoose.model('Product', productSchema);

export default Product;

