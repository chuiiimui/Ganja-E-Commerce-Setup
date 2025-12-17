import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import connectDB from './config/database.js';

dotenv.config();

/**
 * Database Seeder
 * Populates the database with sample products for testing.
 *
 * NOTE: Product names and categories are inspired by common patterns on
 * Amazon / Flipkart, but these are not exact copies of any specific listing.
 * External links point to search results or generic product pages.
 */
const sampleProducts = [
  {
    name: 'Titan Minimalist Analog Watch',
    description:
      'A sleek Titan analog watch with a clean dial and stainless-steel strap. Perfect for everyday office wear with a minimalist, premium look.',
    price: 2999,
    originalPrice: 4499,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800',
    ],
    category: 'accessories',
    brand: 'Titan',
    source: 'amazon',
    externalUrl: 'https://www.amazon.in/s?k=titan+minimalist+analog+watch',
    tags: ['watch', 'analog', 'minimalist', 'titan'],
    stock: 25,
    featured: true,
    rating: 4.6,
    reviewCount: 142,
    sku: 'WATCH-TITAN-001',
  },
  {
    name: 'Fossil Chronograph Brown Leather Watch',
    description:
      'Premium Fossil chronograph watch with brown leather strap, multi-function dial and water resistance. A statement piece for formal occasions.',
    price: 7499,
    originalPrice: 9999,
    images: [
      'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?w=800',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
    ],
    category: 'accessories',
    brand: 'Fossil',
    source: 'flipkart',
    externalUrl: 'https://www.flipkart.com/search?q=fossil+chronograph+watch',
    tags: ['watch', 'chronograph', 'leather', 'fossil'],
    stock: 18,
    featured: true,
    rating: 4.7,
    reviewCount: 96,
    sku: 'WATCH-FOSSIL-001',
  },
  {
    name: 'Premium Italian Leather Handbag',
    description:
      'Handcrafted Italian leather handbag with gold-tone hardware and magnetic closure. Spacious interior with organized compartments.',
    price: 8999,
    originalPrice: 11999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800',
    ],
    category: 'accessories',
    brand: 'Lavie',
    source: 'amazon',
    externalUrl: 'https://www.amazon.in/s?k=premium+leather+handbag+women',
    tags: ['handbag', 'leather', 'premium', 'italian'],
    stock: 12,
    featured: true,
    rating: 4.8,
    reviewCount: 89,
    sku: 'BAG-LEATHER-001',
  },
  {
    name: 'Minimalist White Oxford Shirt',
    description:
      'Premium cotton Oxford shirt in classic white, tailored for a sharp, modern fit. Ideal for office, events, and everyday elegance.',
    price: 1999,
    originalPrice: 2799,
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800',
    ],
    category: 'clothing',
    brand: 'Allen Solly',
    source: 'flipkart',
    externalUrl: 'https://www.flipkart.com/search?q=white+oxford+shirt+men',
    tags: ['shirt', 'white', 'oxford', 'formal'],
    stock: 40,
    featured: true,
    rating: 4.5,
    reviewCount: 203,
    sku: 'SHIRT-OXFORD-001',
  },
  {
    name: 'Ray-Ban Round Metal Sunglasses',
    description:
      'Iconic round metal sunglasses inspired by classic Ray-Ban styling. Features UV-protected lenses and a lightweight metal frame.',
    price: 6499,
    originalPrice: 7999,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800',
    ],
    category: 'accessories',
    brand: 'Ray-Ban',
    source: 'amazon',
    externalUrl: 'https://www.amazon.in/s?k=ray+ban+round+metal+sunglasses',
    tags: ['sunglasses', 'rayban', 'uv-protection'],
    stock: 30,
    featured: false,
    rating: 4.8,
    reviewCount: 167,
    sku: 'SUNGLASSES-RB-001',
  },
  {
    name: 'Philips Minimalist LED Desk Lamp',
    description:
      'Modern LED desk lamp with touch controls, adjustable brightness and warm/cool light modes. Designed for minimal glare and eye comfort.',
    price: 3499,
    originalPrice: 4299,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
    ],
    category: 'home',
    brand: 'Philips',
    source: 'flipkart',
    externalUrl: 'https://www.flipkart.com/search?q=philips+led+desk+lamp',
    tags: ['lamp', 'desk', 'led', 'philips'],
    stock: 35,
    featured: true,
    rating: 4.4,
    reviewCount: 118,
    sku: 'LAMP-PHILIPS-001',
  },
  {
    name: 'Ceramic Pour-Over Coffee Set',
    description:
      'Handcrafted ceramic pour-over set including dripper, carafe and two cups. Ideal for slow coffee rituals and a minimal home setup.',
    price: 2599,
    originalPrice: 3199,
    images: [
      'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
    ],
    category: 'home',
    brand: 'Hario',
    source: 'amazon',
    externalUrl: 'https://www.amazon.in/s?k=ceramic+pour+over+coffee+set',
    tags: ['coffee', 'ceramic', 'pour-over'],
    stock: 20,
    featured: false,
    rating: 4.7,
    reviewCount: 75,
    sku: 'COFFEE-SET-001',
  },
  {
    name: 'Luxury Unisex Perfume, Oud & Amber',
    description:
      'A luxurious unisex perfume with deep oud and warm amber notes. Long-lasting Eau de Parfum ideal for evening wear.',
    price: 5599,
    originalPrice: 6999,
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800',
      'https://images.unsplash.com/photo-1595425970377-c970029bf94e?w=800',
    ],
    category: 'beauty',
    brand: 'Ajmal',
    source: 'flipkart',
    externalUrl: 'https://www.flipkart.com/search?q=oud+amber+perfume',
    tags: ['perfume', 'oud', 'amber', 'luxury'],
    stock: 28,
    featured: true,
    rating: 4.9,
    reviewCount: 156,
    sku: 'PERFUME-OUD-001',
  },
  {
    name: 'RFID Blocking Leather Wallet',
    description:
      'Slim profile RFID-blocking wallet with multiple card slots and a dedicated cash compartment. Crafted from genuine leather.',
    price: 1599,
    originalPrice: 1999,
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
    ],
    category: 'accessories',
    brand: 'Wildhorn',
    source: 'amazon',
    externalUrl: 'https://www.amazon.in/s?k=rfid+blocking+leather+wallet',
    tags: ['wallet', 'leather', 'rfid'],
    stock: 60,
    featured: false,
    rating: 4.6,
    reviewCount: 112,
    sku: 'WALLET-RFID-001',
  },
  {
    name: 'Noise ColorFit Smartwatch',
    description:
      'Compact smartwatch with AMOLED display, heart-rate tracking and multiple sport modes. Minimalist design with silicone strap.',
    price: 3999,
    originalPrice: 4999,
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=800',
    ],
    category: 'electronics',
    brand: 'Noise',
    source: 'flipkart',
    externalUrl: 'https://www.flipkart.com/search?q=noise+colorfit+smartwatch',
    tags: ['smartwatch', 'fitness', 'noise'],
    stock: 45,
    featured: true,
    rating: 4.3,
    reviewCount: 321,
    sku: 'SMARTWATCH-NOISE-001',
  },
  {
    name: 'Apple AirPods Pro (2nd Gen) Inspired Earbuds',
    description:
      'Premium TWS earbuds inspired by AirPods Pro styling, with active noise cancellation and wireless charging case.',
    price: 18999,
    originalPrice: 20999,
    images: [
      'https://images.unsplash.com/photo-1583225272834-4bb79b85a5b0?w=800',
      'https://images.unsplash.com/photo-1585386959984-a4155223f3f8?w=800',
    ],
    category: 'electronics',
    brand: 'Apple',
    source: 'amazon',
    externalUrl: 'https://www.amazon.in/s?k=airpods+pro+2nd+generation',
    tags: ['earbuds', 'tws', 'anc'],
    stock: 22,
    featured: true,
    rating: 4.9,
    reviewCount: 512,
    sku: 'EARBUDS-APPLE-001',
  },
];

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Seeded ${products.length} products successfully`);

    // Close connection
    await mongoose.connection.close();
    console.log('📦 Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();

