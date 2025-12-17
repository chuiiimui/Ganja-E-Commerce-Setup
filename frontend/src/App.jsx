import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DarkModeProvider } from './context/DarkModeContext';
import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import Layout from './components/Layout';

/**
 * Main App Component
 * 
 * Sets up:
 * - React Router for navigation
 * - Dark Mode Context Provider
 * - Global layout structure
 */
function App() {
  return (
    <DarkModeProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/login" element={<Login />} />
          </Route>
        </Routes>
      </Router>
    </DarkModeProvider>
  );
}

export default App;

