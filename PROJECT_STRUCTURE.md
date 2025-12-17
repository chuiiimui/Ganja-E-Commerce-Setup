# E-Commerce Application - Project Structure

```
Ganja E Commerce/
│
├── backend/
│   ├── server.js                 # Express server setup
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── models/
│   │   └── Product.js            # Product Mongoose Schema
│   ├── routes/
│   │   └── productRoutes.js      # Product API routes
│   ├── controllers/
│   │   └── productController.js  # Product controller functions
│   ├── middleware/
│   │   └── errorHandler.js       # Error handling middleware
│   └── package.json              # Backend dependencies
│
├── frontend/
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── App.jsx               # Main App component with Dark Mode provider
│   │   ├── main.jsx              # Entry point
│   │   ├── index.css             # Global styles with Tailwind imports
│   │   │
│   │   ├── components/
│   │   │   ├── Hero.jsx          # Hero section component
│   │   │   ├── ProductCard.jsx   # Animated Product Card component
│   │   │   ├── Button.jsx        # Magnetic/Animated Button component
│   │   │   ├── Input.jsx         # Floating label Input component
│   │   │   └── Link.jsx          # Animated Link component
│   │   │
│   │   ├── context/
│   │   │   └── DarkModeContext.jsx  # Dark Mode Context Provider
│   │   │
│   │   └── pages/
│   │       ├── Home.jsx          # Home page
│   │       └── Products.jsx     # Products listing page
│   │
│   ├── tailwind.config.js        # Tailwind configuration with custom colors
│   ├── vite.config.js            # Vite configuration
│   └── package.json              # Frontend dependencies
│
├── .gitignore
└── README.md                     # Project documentation
```

