import { motion } from 'framer-motion';
import { useDarkMode } from '../context/DarkModeContext';

/**
 * Animated Button Component
 * 
 * Features:
 * - Magnetic hover effect (optional)
 * - Scale-down animation on click
 * - Smooth transitions
 * - Supports multiple variants
 */
const Button = ({ 
  children, 
  variant = 'primary', 
  magnetic = false,
  className = '',
  ...props 
}) => {
  const { darkMode } = useDarkMode();

  const baseClasses = 'px-6 py-3 rounded-md font-medium uppercase tracking-wider transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variants = {
    primary: darkMode
      ? 'bg-dark-neon-cyan text-dark-deep-charcoal hover:bg-dark-neon-blue focus:ring-dark-neon-cyan'
      : 'bg-gradient-to-r from-accent-red to-accent-purple text-luxury-white hover:from-accent-purple hover:to-accent-red focus:ring-accent-red',
    secondary: darkMode
      ? 'bg-transparent border-2 border-dark-neon-cyan text-dark-neon-cyan hover:bg-dark-neon-cyan hover:text-dark-deep-charcoal focus:ring-dark-neon-cyan'
      : 'bg-transparent border-2 border-luxury-black text-luxury-black hover:bg-luxury-black hover:text-luxury-white focus:ring-luxury-black',
    ghost: darkMode
      ? 'bg-transparent text-dark-neon-cyan hover:bg-dark-medium-charcoal focus:ring-dark-neon-cyan'
      : 'bg-transparent text-luxury-black hover:bg-luxury-light-grey focus:ring-luxury-black',
  };

  // Magnetic effect configuration
  const magneticConfig = magnetic ? {
    whileHover: { 
      scale: 1.05,
      transition: { type: 'spring', stiffness: 400, damping: 10 }
    }
  } : {};

  return (
    <motion.button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      whileHover={magnetic ? { scale: 1.05 } : { scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      {...magneticConfig}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;

