# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install MongoDB

Make sure MongoDB is installed and running on your system:
- **Windows**: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- **macOS**: `brew install mongodb-community`
- **Linux**: Follow [MongoDB installation guide](https://docs.mongodb.com/manual/installation/)

Start MongoDB:
```bash
mongod
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example or create manually)
# Add: MONGODB_URI=mongodb://localhost:27017/ganja_ecommerce

# Seed the database with sample products
npm run seed

# Start the development server
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 3: Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will run on `http://localhost:3000`

### Step 4: Explore the Application

1. Open `http://localhost:3000` in your browser
2. Toggle dark mode using the button in the header
3. Hover over product cards to see the animations
4. Navigate to `/products` to see all products

## 🎨 Testing the Animations

### Product Card Hover Effects
1. Hover over any product card
2. Notice the card lifting and scaling
3. See the Quick Add buttons slide up
4. Move your mouse around to see the 3D tilt effect

### Dark Mode
1. Click the sun/moon icon in the header
2. Watch the entire UI transition smoothly
3. Notice the neon accents in dark mode

### Interactive Elements
- **Buttons**: Hover and click to see scale animations
- **Links**: Hover to see underline slide animation
- **Inputs**: Click to see floating label animation

## 📝 API Testing

### Using cURL

```bash
# Get all products
curl http://localhost:5000/api/products

# Get featured products
curl http://localhost:5000/api/products/featured

# Get single product (replace :id with actual ID)
curl http://localhost:5000/api/products/:id

# Create a product
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "description": "A test product",
    "price": 99.99,
    "images": ["https://via.placeholder.com/400"],
    "category": "test",
    "stock": 10
  }'
```

### Using Browser
Simply navigate to:
- `http://localhost:5000/api/products`
- `http://localhost:5000/api/products/featured`

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env` file
- Verify MongoDB is accessible on port 27017

### Port Already in Use
- Backend: Change `PORT` in `.env` file
- Frontend: Modify `vite.config.js` server port

### CORS Errors
- Ensure backend is running before frontend
- Check that backend CORS is enabled (already configured)

### Products Not Loading
- Verify backend is running on port 5000
- Check browser console for errors
- Ensure database is seeded: `npm run seed` in backend

## 📚 Next Steps

1. **Add Cart Functionality**
   - Create Cart Context
   - Implement LocalStorage persistence
   - Build Cart Drawer component

2. **Add Checkout**
   - Create checkout form
   - Add form validation
   - Implement order processing

3. **Enhance Product Features**
   - Add product detail page
   - Implement image gallery
   - Add reviews and ratings UI

4. **Add Authentication**
   - User registration
   - Login/logout
   - Protected routes

## 💡 Tips

- Use React DevTools to inspect component state
- Check Network tab to see API calls
- Use MongoDB Compass to view database data
- Enable "Preserve log" in browser console for better debugging

## 🎯 Key Files to Customize

- **Colors**: `frontend/tailwind.config.js`
- **Animations**: `frontend/src/components/ProductCard.jsx`
- **Product Schema**: `backend/models/Product.js`
- **API Routes**: `backend/routes/productRoutes.js`

Happy coding! 🚀

