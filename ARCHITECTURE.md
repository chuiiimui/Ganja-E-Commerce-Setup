# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Pages      │  │  Components  │  │   Context    │     │
│  │              │  │              │  │              │     │
│  │  - Home      │  │ - ProductCard│  │ - DarkMode   │     │
│  │  - Products  │  │ - Hero       │  │              │     │
│  │              │  │ - Button     │  │              │     │
│  │              │  │ - Input      │  │              │     │
│  │              │  │ - Link       │  │              │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                             │
│  Tech: React, Vite, Tailwind CSS, Framer Motion            │
└───────────────────────┬─────────────────────────────────────┘
                        │ HTTP/REST API
┌───────────────────────┴─────────────────────────────────────┐
│                  Backend (Express.js)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Routes     │  │ Controllers  │  │   Models     │     │
│  │              │  │              │  │              │     │
│  │ productRoutes│  │productCtrl   │  │   Product    │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                  │                 │              │
│         └──────────────────┴─────────────────┘              │
│                            │                                │
│                    Express Middleware                       │
│                  (CORS, JSON Parser,                        │
│                   Error Handler)                            │
└────────────────────────────┬────────────────────────────────┘
                             │ Mongoose ODM
┌────────────────────────────┴────────────────────────────────┐
│                    MongoDB Database                         │
│                                                             │
│  Collections:                                               │
│    - products                                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App.jsx
├── DarkModeProvider (Context)
│   └── Router
│       ├── Home Page
│       │   ├── Header (with Dark Mode Toggle)
│       │   ├── Hero Component
│       │   │   └── ProductCard (x4)
│       │   └── CTA Section
│       │
│       └── Products Page
│           ├── Header (with Dark Mode Toggle)
│           └── ProductCard Grid
│               └── ProductCard (multiple)
```

## Data Flow

### Product Fetching Flow
```
User Action (Products Page)
    ↓
useEffect Hook
    ↓
Axios GET Request → /api/products
    ↓
Express Router → productRoutes
    ↓
Controller → productController.getAllProducts()
    ↓
Mongoose Query → Product.find()
    ↓
MongoDB Database
    ↓
Response → JSON
    ↓
React State Update
    ↓
Component Re-render
    ↓
ProductCard Components Display
```

### Dark Mode Flow
```
User Toggle / System Change
    ↓
DarkModeContext.toggleDarkMode()
    ↓
State Update (darkMode: true/false)
    ↓
useEffect Hook
    ↓
Update document.body.classList
    ↓
Update localStorage
    ↓
Tailwind CSS Dark Mode Classes Applied
    ↓
All Components Re-render with Dark Theme
```

## Animation Architecture

### ProductCard Animations

1. **Hover Detection**
   - Mouse enter/leave events
   - State: `isHovered`

2. **3D Tilt Effect**
   - `useMotionValue` for x, y mouse position
   - `useTransform` to convert to rotation
   - `useSpring` for smooth physics

3. **Card Lift Animation**
   - Scale: 1 → 1.05
   - Y position: 0 → -10px
   - Z-index: 1 → 50
   - Spring physics: stiffness: 300, damping: 20

4. **Quick Add Buttons**
   - Initial: y: 20px, opacity: 0
   - Hover: y: 0, opacity: 1
   - Delay: 0.1s for staggered effect

5. **Shadow Effect**
   - Dynamic shadow based on dark mode
   - Light: rgba(0, 0, 0, 0.25)
   - Dark: rgba(0, 255, 255, 0.25)

## State Management

### Context API Usage
- **DarkModeContext**: Global dark mode state
  - Persists to localStorage
  - Listens to system preferences
  - Provides toggle function

### Local State
- Component-level state for:
  - Hover states
  - Form inputs
  - Loading/error states
  - Product data fetching

## Styling Strategy

### Tailwind CSS Configuration
- Custom color palette (luxury, dark, accent)
- Custom spacing and typography
- Dark mode class-based switching
- Custom shadows and animations

### Component Styling
- Utility-first approach
- Conditional classes based on dark mode
- Framer Motion for complex animations
- CSS transitions for simple effects

## API Design

### RESTful Endpoints
- `GET /api/products` - List with filtering
- `GET /api/products/featured` - Featured products
- `GET /api/products/:id` - Single product
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Query Parameters
- Filtering: category, featured, inStock, price range
- Searching: text search
- Sorting: field and direction
- Pagination: page, limit

## Security Considerations

### Current Implementation
- CORS enabled for frontend
- Input validation via Mongoose schemas
- Error handling middleware
- Environment variables for sensitive data

### Future Enhancements
- Authentication & Authorization
- Rate limiting
- Input sanitization
- HTTPS enforcement
- API key management

## Performance Optimizations

### Frontend
- Code splitting (React Router)
- Image lazy loading (can be added)
- Memoization for expensive components
- Optimized re-renders with Context

### Backend
- Database indexes on frequently queried fields
- Pagination for large datasets
- Lean queries for better performance
- Connection pooling (Mongoose default)

## Scalability Considerations

### Current Architecture
- Monolithic backend
- Single database instance
- Client-side routing

### Future Scalability Options
- Microservices architecture
- Database sharding/replication
- CDN for static assets
- Caching layer (Redis)
- Load balancing

