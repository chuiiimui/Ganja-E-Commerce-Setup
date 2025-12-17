# Ganja E-Commerce - Minimalist Luxury

A high-end, fully functional E-commerce application built with modern web technologies, featuring a minimalist luxury aesthetic with premium animations and interactions.

## 🎨 Design Philosophy

**Minimalist Luxury**: Clean whites/greys with bold typography, spacious layouts, and classic elegance. Every element feels "alive" with sophisticated animations powered by Framer Motion.

### Dark Mode
- System-level and toggle-based dark mode
- Deep, rich charcoal background (not pure black)
- Neon accent colors for a premium feel

## 🚀 Tech Stack

### Frontend
- **React.js** (Vite) - Modern React with fast HMR
- **Context API** - State management
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Advanced animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

## 📁 Project Structure

```
Ganja E Commerce/
├── backend/          # Express.js API server
├── frontend/         # React.js application
└── PROJECT_STRUCTURE.md  # Detailed structure documentation
```

## 🎯 Key Features

### Interactive Elements
- **Buttons**: Magnetic effect with scale-down on click
- **Links**: Underline slide animations on hover
- **Inputs**: Floating labels with smooth border transitions
- **Product Cards**: 
  - Lift and scale on hover (1.05x)
  - Z-index elevation
  - Heavy shadow effects
  - Quick Add buttons slide up from bottom
  - 3D tilt effect based on mouse position

### Product Management
- Comprehensive Product schema with validation
- Featured products support
- Stock management
- Category and tag filtering
- Price and discount tracking
- Rating and review system

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```env
MONGODB_URI=mongodb://localhost:27017/ganja_ecommerce
PORT=5000
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 📡 API Endpoints

### Products
- `GET /api/products` - Get all products (with query params for filtering)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Query Parameters (GET /api/products)
- `category` - Filter by category
- `featured` - Filter featured products (true/false)
- `minPrice` / `maxPrice` - Price range filter
- `inStock` - Filter in-stock items (true/false)
- `search` - Text search
- `sort` - Sort field (default: -createdAt)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)

## 🎨 Customization

### Colors
Edit `frontend/tailwind.config.js` to customize the color palette:
- `luxury.*` - Light mode colors
- `dark.*` - Dark mode colors
- `accent.*` - Accent colors

### Animations
All animations are configured in component files using Framer Motion. Adjust spring physics and timing in individual components.

## 📝 Next Steps

After setting up the foundation, you can continue with:

1. **Cart Functionality**: Create a Global Cart Context with LocalStorage persistence
2. **Checkout**: Build a responsive checkout form with validation
3. **User Authentication**: Add user registration and login
4. **Payment Integration**: Integrate payment gateway
5. **Admin Panel**: Create admin interface for product management

## 🤝 Contributing

This is a foundational structure. Feel free to extend and customize according to your needs.

## 📄 License

ISC

